import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MessageModule } from 'primeng/message';
import { TableModule } from 'primeng/table';

import { FloatLabelModule } from 'primeng/floatlabel';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { RippleModule } from 'primeng/ripple';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { PasswordModule } from 'primeng/password';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ColorPickerModule } from 'primeng/colorpicker';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { DataViewModule } from 'primeng/dataview';
import { TooltipModule } from 'primeng/tooltip';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ConfirmationService } from 'primeng/api';
import { MultiSelectModule } from 'primeng/multiselect';
import { InputMaskModule } from 'primeng/inputmask';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { PopoverModule } from 'primeng/popover';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { InplaceModule } from 'primeng/inplace';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { RadioButtonModule } from 'primeng/radiobutton';
import { ToolbarModule } from 'primeng/toolbar';
import { AccordionModule } from 'primeng/accordion';
import { DrawerModule } from 'primeng/drawer';
import { TextareaModule } from 'primeng/textarea';
import { TabsModule } from 'primeng/tabs';
import { MenuModule } from 'primeng/menu';
import { ChipModule } from 'primeng/chip';
import { PanelModule } from 'primeng/panel';

@NgModule({
  declarations: [],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,

    ConfirmPopupModule,
    ButtonModule,
    DialogModule,
    MessageModule,

    TableModule,
    MessageModule,
    FloatLabelModule,
    CardModule,
    DividerModule,
    InputTextModule,
    RippleModule,
    InputGroupModule,
    InputGroupAddonModule,
    TabsModule,
    CheckboxModule,
    InputNumberModule,
    PasswordModule,
    ColorPickerModule,
    IconFieldModule,
    InputIconModule,
    SelectButtonModule,
    RadioButtonModule,
    DynamicDialogModule,
    DataViewModule,
    TooltipModule,

    AutoCompleteModule,
    MultiSelectModule,

    InputMaskModule,
    PopoverModule,
    SelectModule,
    DatePickerModule,
    InplaceModule,
    PanelModule,
    ScrollPanelModule,
    ToolbarModule,
    AccordionModule,
    DrawerModule,
    TextareaModule,
    TabsModule,
    MenuModule,
    ChipModule,
    PasswordModule,
    ButtonModule,
    CardModule,
  ],
  imports: [CommonModule],
})
export class PrimengModule {}
