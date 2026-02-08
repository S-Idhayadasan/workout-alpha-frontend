# Fix CORS Preflight Error (Spring Boot Backend)

## What’s happening

Your frontend is correct: the request has the `Authorization: Bearer <token>` header. The error:

**"Response to preflight request doesn't pass access control check"**

means the **browser is sending an OPTIONS request first** (the “preflight”) because you’re using a custom header (`Authorization`). The backend must:

1. **Respond to OPTIONS** with status 200 (or 204).
2. **Include CORS headers** on that OPTIONS response: `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`, etc.

If the backend doesn’t do this (e.g. Spring Security blocks OPTIONS or doesn’t add CORS on it), the browser never sends the real GET and you see the CORS error.

Your `CorsConfig` (WebMvcConfigurer) only runs for requests that reach the MVC layer. **Spring Security runs first** and can block OPTIONS or return 401/403 **without** CORS headers. So CORS must be enabled **inside** the security config.

---

## Fix in the backend

Do this in your **Spring Boot** project (wherever you define `SecurityFilterChain`).

### 1. Enable CORS in the security filter chain

Use a `CorsConfigurationSource` and enable CORS in `HttpSecurity`:

```java
http.cors(cors -> cors.configurationSource(corsConfigurationSource()))
```

### 2. Allow OPTIONS (preflight) without authentication

So the browser’s OPTIONS request is not blocked by security:

```java
.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()
```

### 3. Full example

Example `SecurityConfig` (adjust your existing one to match this pattern):

```java
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()  // preflight must succeed without auth
                .requestMatchers("/login").permitAll()
                .anyRequest().authenticated()
            );
        // Add your JWT filter, sessionManagement, etc. here
        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of("http://localhost:4200"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

Important:

- **`.cors(cors -> cors.configurationSource(corsConfigurationSource()))`** – so Spring Security adds CORS headers to **every** response (including OPTIONS and error responses).
- **`.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()`** – so preflight OPTIONS requests are not blocked by authentication.
- **`setAllowedHeaders(List.of("*"))`** – allows the `Authorization` header (and others) in cross-origin requests.
- **`setAllowedMethods`** – must include **OPTIONS** (and GET, POST, etc. as needed).

### 4. If you use credentials (cookies)

If you send cookies:

- Use a single origin: `setAllowedOrigins(List.of("http://localhost:4200"))`.
- Use `setAllowCredentials(true)`.

With JWT only in the `Authorization` header, `setAllowCredentials(false)` is fine.

---

## Summary

| What | Where |
|------|--------|
| Enable CORS in security | `http.cors(cors -> cors.configurationSource(corsConfigurationSource()))` |
| Allow OPTIONS without auth | `requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()` |
| Allow Authorization header | `setAllowedHeaders(List.of("*"))` (or list `"Authorization"`) |
| Allow frontend origin | `setAllowedOrigins(List.of("http://localhost:4200"))` |

After applying this in your backend and restarting it, the preflight should succeed and the GET to `/currentWorkoutPlan/user` should go through with the Bearer token.
