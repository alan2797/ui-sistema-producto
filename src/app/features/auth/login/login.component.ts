import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { TextFieldComponent } from '../../../shared/components/text-field/text-field.component';
import { FlexLayoutModule } from '../../../shared/directives/flex-layout/flex-layout.module';
import { createLoginSchema } from './login.form';
import { buildform } from '../../../shared/components/text-field/text-field.util';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MarkAllSubmitDirective } from '../../../shared/directives/mark-all-submit.directive';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UserService } from '../../../core/services/user.service';
import { HandlerHttpService } from '../../../shared/utils/http-handle';
import { LoginModel } from '../../../core/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatButtonModule,
    MarkAllSubmitDirective,
    NgOptimizedImage,
    TextFieldComponent,
    FlexLayoutModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
  ],
  providers: [UserService],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  form = buildform(createLoginSchema);
  createMeetingSchema = createLoginSchema;

  constructor(
    public dialog: MatDialog,
    private router: Router,
    private _handlerHttpService: HandlerHttpService,
    private _userService: UserService
  ) {}

  async login() {
    let body: LoginModel = {
      user: this.form.value.user,
      password: this.form.value.password,
    };
    const response = await this._handlerHttpService.handleRequest(
      () => this._userService.login(body),
      true,
      true
    );
    if (response?.data) {
      sessionStorage.setItem('token', String(response.data.accessToken));
      this.router.navigate(['home']);
    }
  }
}
