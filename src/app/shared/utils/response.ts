export interface ResponseDto<T> {
  status: number;
  message: string;
  data: T;
}

export interface ResponsePaginateDto<T> {
  limit: number;
  page: number;
  total: number;
  totalPages: number;
  data: T;
}
