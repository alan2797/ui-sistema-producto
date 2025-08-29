import { Validators } from '@angular/forms';
import {
  TextFieldSchema,
  TextFieldType,
} from '../../../../shared/components/text-field/text-field.interface';

export const createProductSchema: TextFieldSchema = [
  {
    label: 'Nombre',
    name: 'name',
    validators: [
      {
        message: 'Es requerido',
        name: 'required',
        validatorFn: Validators.required,
      },
      {
        message: 'Minimo 6 caracteres',
        name: 'minlength',
        validatorFn: Validators.minLength(3),
      },
    ],
    df: '33%',
    xs: '100%',
    sm: '50%',
  },

  {
    label: 'Precio',
    name: 'price',
    type: 'number',
    validators: [
      {
        message: 'Es requerido',
        name: 'required',
        validatorFn: Validators.required,
      },
    ],
    df: '33%',
    xs: '100%',
    sm: '50%',
  },
  {
    label: 'Stock',
    name: 'stock',
    type: 'number',
    validators: [
      {
        message: 'Es requerido',
        name: 'required',
        validatorFn: Validators.required,
      },
    ],
    df: '33%',
    xs: '100%',
    sm: '50%',
  },

  {
    label: 'Categoria',
    name: 'category',
    fieldType: TextFieldType.Dropdown,
    options: [
      { label: 'ELECTRODOMESTICOS', value: 'ELECTRODOMESTICOS' },
      { label: 'OFICINA', value: 'OFICINA' },
      { label: 'ACCESORIOS', value: 'ACCESORIOS' },
      { label: 'ROPA', value: 'ROPA' },
      { label: 'CALZADO', value: 'CALZADO' },
      { label: 'TECNOLOGIA', value: 'TECNOLOGIA' },
      { label: 'JUGUETES', value: 'JUGUETES' },
      { label: 'DEPORTES', value: 'DEPORTES' },
      { label: 'SALUD', value: 'SALUD' },
      { label: 'LIBROS', value: 'LIBROS' },
      { label: 'AUTOMOTRIZ', value: 'AUTOMOTRIZ' },
      { label: 'MASCOTAS', value: 'MASCOTAS' },
    ],
    validators: [
      {
        message: 'Es requerido',
        name: 'required',
        validatorFn: Validators.required,
      },
    ],
    df: '33%',
    xs: '100%',
    sm: '50%',
  },
  {
    label: 'Tipo',
    name: 'type',
    fieldType: TextFieldType.Dropdown,
    options: [
      { label: 'PRODUCTO', value: 'P' },
      { label: 'SERVICIO', value: 'S' },
    ],
    validators: [
      {
        message: 'Es requerido',
        name: 'required',
        validatorFn: Validators.required,
      },
    ],
    df: '33%',
    xs: '100%',
    sm: '50%',
  },
  {
    label: 'Descripcion',
    name: 'description',
    fieldType: TextFieldType.Textarea,
    df: '99%',
    xs: '100%',
    sm: '100%',
  },
];
