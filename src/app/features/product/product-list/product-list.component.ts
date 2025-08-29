import { Component, ViewChild } from '@angular/core';
import { Breadcrumbs } from '../../../shared/components/breadcrumbs/breadcrumbs.interface';
import { PAGE_ROUTE } from '../../../shared/constants/page-routes.constant';
import { productColumns } from './config/table-columns';
import { ProductModel, TypeModal } from '../../../core/models/product.model';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../../../core/services/product.service';
import { HandlerHttpService } from '../../../shared/utils/http-handle';
import {
  DIALOG_CONFIG_SM,
  DIALOG_CONFIG_XS,
} from '../../../shared/constants/dialog.constant';
import { ProductEditComponent } from '../product-edit/product-edit.component';
import { ConfirmComponent } from '../../../shared/components/confirm/confirm.component';
import { BreadcrumbsComponent } from '../../../shared/components/breadcrumbs/breadcrumbs.component';
import { TitleBarComponent } from '../../../shared/components/title-bar/title-bar.component';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { CustomColumnDirective } from '../../../shared/directives/custom-column.directive';
import { MatChipsModule } from '@angular/material/chips';
import { HasRoleDirective } from '../../../core/directives/has-role.directive';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    BreadcrumbsComponent,
    TitleBarComponent,
    DataTableComponent,
    MatIconModule,
    MatButtonModule,
    RouterLink,
    CustomColumnDirective,
    MatChipsModule,
    HasRoleDirective,
    MatTooltipModule,
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent {
  title = 'Productos';
  breadcrumbs: Breadcrumbs = [{ path: '', title: 'Productos' }];
  pageRoute = PAGE_ROUTE;
  productsColumns = productColumns;
  products?: ProductModel[];

  // Paginación
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  page = 1;
  limit = 5;
  total = 0;

  constructor(
    private dialog: MatDialog,
    private _productService: ProductService,
    private _handlerHttpService: HandlerHttpService
  ) {}

  ngOnInit(): void {
    this.getProduct();
  }

  async getProduct() {
    const response = await this._handlerHttpService.handleRequest(() =>
      this._productService.getAllPaginate(this.page, this.limit)
    );

    if (response) {
      this.products = response.data.data;
      this.total = response.data.total;
      this.page = response.data.page;
      this.limit = response.data.limit;

      if (this.paginator) {
        console.log('entro a paginator');
        this.paginator.length = this.total;
        this.paginator.pageIndex = this.page - 1;
      }
    }
  }

  // Cuando se cambia la página en el paginator
  onPageChange(event: PageEvent) {
    console.log('cambio pagina');
    console.log(event);
    this.products = undefined;
    this.page = event.pageIndex + 1;
    this.limit = event.pageSize;
    this.getProduct();
  }

  goEdit(value: ProductModel) {
    let data: TypeModal<ProductModel> = {
      data: value,
      edit: true,
    };
    const dialogRef = this.dialog.open(ProductEditComponent, {
      ...DIALOG_CONFIG_SM,
      data: data,
    });
    dialogRef.afterClosed().subscribe((isOk: boolean) => {
      if (isOk) {
        this.products = undefined;
        this.getProduct();
      }
    });
  }

  goView(value: ProductModel) {
    let data: TypeModal<ProductModel> = {
      data: value,
      edit: false,
    };
    const dialogRef = this.dialog.open(ProductEditComponent, {
      ...DIALOG_CONFIG_SM,
      data: data,
    });
    dialogRef.afterClosed().subscribe((isOk: boolean) => {
      if (isOk) {
        this.products = undefined;
        this.getProduct();
      }
    });
  }

  showDialogConfirm(value: ProductModel) {
    const dialogRef = this.dialog.open(ConfirmComponent, {
      ...DIALOG_CONFIG_XS,
      data: { message: '¿Esta seguro de realizar esta acción?' },
    });
    dialogRef.afterClosed().subscribe((isOk) => isOk && this.remove(value));
  }

  async remove(value: ProductModel) {
    const response = await this._handlerHttpService.handleRequest(
      () => this._productService.remove(value.id),
      true,
      true
    );

    if (response && response.data) {
      this.products = undefined;
      this.getProduct();
    }
  }

  refresh() {
    this.products = undefined;
    setTimeout(() => {
      this.getProduct();
    }, 1000);
  }
}
