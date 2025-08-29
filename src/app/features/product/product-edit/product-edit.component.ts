import { Component, Inject } from '@angular/core';
import { editProductSchema } from './config/form-schema';
import { buildform } from '../../../shared/components/text-field/text-field.util';
import { ProductService } from '../../../core/services/product.service';
import { HandlerHttpService } from '../../../shared/utils/http-handle';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ProductModel, TypeModal } from '../../../core/models/product.model';
import { MatButtonModule } from '@angular/material/button';
import { TextFieldComponent } from '../../../shared/components/text-field/text-field.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MarkAllSubmitDirective } from '../../../shared/directives/mark-all-submit.directive';
import { FlexLayoutModule } from '../../../shared/directives/flex-layout/flex-layout.module';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    TextFieldComponent,
    ReactiveFormsModule,
    MarkAllSubmitDirective,
    FlexLayoutModule,
  ],
  templateUrl: './product-edit.component.html',
  styleUrl: './product-edit.component.scss',
})
export class ProductEditComponent {
  form = buildform(editProductSchema);
  editProductSchema = editProductSchema;

  constructor(
    private _productService: ProductService,
    private _handlerHttpService: HandlerHttpService,
    private dialogRef: MatDialogRef<ProductEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: TypeModal<ProductModel>
  ) {}

  ngOnInit(): void {
    this.form.patchValue({
      ...this.data.data,
    });

    if (!this.data.edit) {
      this.form.disable();
    }
  }

  async onClickEdit() {
    const response = await this._handlerHttpService.handleRequest(
      () => this._productService.edit(this.data.data.id, this.form.value),
      true,
      true
    );

    if (response?.data) this.dialogRef.close(true);
  }
}
