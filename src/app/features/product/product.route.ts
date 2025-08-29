import { Routes } from '@angular/router';
import { PAGE_ROUTE } from '../../shared/constants/page-routes.constant';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductCreateComponent } from './product-create/product-create.component';
import { ProductEditComponent } from './product-edit/product-edit.component';
import { roleGuard } from '../../core/guards/rol.guard';

export const routes: Routes = [
  {
    path: PAGE_ROUTE.PRODUCT.LIST_ROOT,
    component: ProductListComponent,
    canActivate: [roleGuard(['USER', 'ADMIN'])],
  },
  {
    path: PAGE_ROUTE.PRODUCT.CREATE_ROOT,
    component: ProductCreateComponent,
    canActivate: [roleGuard(['ADMIN'])],
  },
  {
    path: PAGE_ROUTE.PRODUCT.EDIT_ROOT,
    component: ProductEditComponent,
    canActivate: [roleGuard(['ADMIN'])],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
