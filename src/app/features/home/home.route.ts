import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      {
        path: 'product',
        loadChildren: () =>
          import('../product/product.route').then((m) => m.routes),
      },
      {
        path: '**',
        pathMatch: 'full',
        redirectTo: 'product',
      },
    ],
  },
];
