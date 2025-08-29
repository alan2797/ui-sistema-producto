import { Validators } from '@angular/forms';
import { TextFieldSchema } from '../../../shared/components/text-field/text-field.interface';

export const createLoginSchema: TextFieldSchema = [
  {
    name: 'user',
    label: 'Usuario',
    icon: 'person',
    validators: [
      {
        name: 'required',
        validatorFn: Validators.required,
        message: 'Campo requerido',
      },
      {
        name: 'minlength',
        validatorFn: Validators.minLength(3),
        message: 'minimo 3 caracteres',
      },
    ],
    df: '100%',
    xs: '100%',
    sm: '100%',
  },
  {
    name: 'password',
    label: 'Contraseña',
    icon: 'lock',
    type: 'password',
    validators: [
      {
        name: 'required',
        validatorFn: Validators.required,
        message: 'Campo requerido',
      },
      {
        name: 'minlength',
        validatorFn: Validators.minLength(6),
        message: 'minimo 6 caracteres',
      },
    ],
    df: '100%',
    xs: '100%',
    sm: '100%',
  },
];
