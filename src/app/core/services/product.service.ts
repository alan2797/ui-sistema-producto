import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseDto, ResponsePaginateDto } from '../../shared/utils/response';
import { API } from '../../shared/constants/api.constant';
import { ProductModel } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<ResponseDto<ProductModel[]>> {
    return this.http.get<ResponseDto<ProductModel[]>>(`${API.PRODUCT.GET_ALL}`);
  }

  getAllPaginate(
    page: number,
    limit: number
  ): Observable<ResponseDto<ResponsePaginateDto<ProductModel[]>>> {
    return this.http.get<ResponseDto<ResponsePaginateDto<ProductModel[]>>>(
      `${API.PRODUCT.GET_ALL_PAGINATE}?page=${page}&limit=${limit}`
    );
  }

  create(product: ProductModel): Observable<ResponseDto<boolean>> {
    return this.http.post<ResponseDto<boolean>>(API.PRODUCT.CREATE, product);
  }

  edit(
    id: string,
    product: Partial<ProductModel>
  ): Observable<ResponseDto<boolean>> {
    return this.http.put<ResponseDto<boolean>>(
      `${API.PRODUCT.EDIT}/${id}`,
      product
    );
  }

  remove(id: string): Observable<ResponseDto<boolean>> {
    return this.http.delete<ResponseDto<boolean>>(
      `${API.PRODUCT.REMOVE}/${id}`
    );
  }
}
