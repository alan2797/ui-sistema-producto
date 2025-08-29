import { ProductModel } from '../../../../core/models/product.model';
import { TableColumns } from '../../../../shared/components/data-table/data-table.interface';

export const productColumns: TableColumns<ProductModel> = [
  {
    headerName: 'Acciones',
    field: 'actions',
    type: 'text',
  },
  {
    headerName: 'Nombre',
    field: 'name',
    type: 'text',
  },
  {
    headerName: 'Precio',
    field: 'price',
    type: 'text',
  },
  {
    headerName: 'Stock',
    field: 'stock',
    type: 'text',
  },
  {
    headerName: 'Categoria',
    field: 'category',
    type: 'text',
  },
  {
    headerName: 'Tipo',
    field: 'type',
    type: 'text',
  },
  {
    headerName: 'Descripción',
    field: 'description',
    type: 'text',
  },
];
