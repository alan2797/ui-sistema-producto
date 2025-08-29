import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseDto } from '../../shared/utils/response';
import { API } from '../../shared/constants/api.constant';
import { LoginModel, ResponseLoginModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) {}

  login(login: LoginModel): Observable<ResponseDto<ResponseLoginModel>> {
    return this.http.post<ResponseDto<ResponseLoginModel>>(
      `${API.AUTH.LOGIN}`,
      login
    );
  }
}
