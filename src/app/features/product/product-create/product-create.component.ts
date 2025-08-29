import { Component } from '@angular/core';
import { Breadcrumbs } from '../../../shared/components/breadcrumbs/breadcrumbs.interface';
import { buildform } from '../../../shared/components/text-field/text-field.util';
import { createProductSchema } from './config/form-schema';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../../../core/services/product.service';
import { HandlerHttpService } from '../../../shared/utils/http-handle';
import { Location } from '@angular/common';
import { DIALOG_CONFIG_XS } from '../../../shared/constants/dialog.constant';
import { ConfirmComponent } from '../../../shared/components/confirm/confirm.component';
import { BreadcrumbsComponent } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { TitleBarComponent } from '../../../shared/components/title-bar/title-bar.component';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SimpleCardComponent } from '../../../shared/components/simple-card/simple-card.component';
import { TextFieldComponent } from '../../../shared/components/text-field/text-field.component';
import { FlexLayoutModule } from '../../../shared/directives/flex-layout/flex-layout.module';
import { MarkAllSubmitDirective } from '../../../shared/directives/mark-all-submit.directive';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [
    BreadcrumbsComponent,
    TitleBarComponent,
    MatButtonModule,
    ReactiveFormsModule,
    SimpleCardComponent,
    FormsModule,
    TextFieldComponent,
    FlexLayoutModule,
    MarkAllSubmitDirective,
  ],
  templateUrl: './product-create.component.html',
  styleUrl: './product-create.component.scss',
})
export class ProductCreateComponent {
  title = 'Registrar Nuevo Producto';
  breadcrumbs: Breadcrumbs = [
    { path: '', title: 'Producto' },
    { path: '', title: 'Nuevo' },
  ];
  form = buildform(createProductSchema);
  createProductSchema = createProductSchema;

  constructor(
    private location: Location,
    private dialog: MatDialog,
    private _productService: ProductService,
    private _handlerHttpService: HandlerHttpService
  ) {}

  goBack() {
    this.location.back();
  }

  onClickSave() {
    this.showDialogConfirm();
  }

  showDialogConfirm() {
    const dialogRef = this.dialog.open(ConfirmComponent, {
      ...DIALOG_CONFIG_XS,
      data: { message: '¿Esta seguro de realizar esta acción?' },
    });
    dialogRef.afterClosed().subscribe((isOk: boolean) => isOk && this.save());
  }

  async save() {
    const response = await this._handlerHttpService.handleRequest(
      () => this._productService.create(this.form.value),
      true,
      true
    );

    if (response?.data) this.location.back();
  }
}
