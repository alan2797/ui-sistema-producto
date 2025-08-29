export interface ProductModel {
  id: string;
  name: string;
  description: string;
  status: string;
  type: string;
  category?: string;
  price?: number;
  stock?: number;
  createAt?: Date;
}

export interface TypeModal<T> {
  data: T;
  edit: boolean;
}
