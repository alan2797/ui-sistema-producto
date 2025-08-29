import { environment } from '../../../environments/environments';

const BASE_URL = environment.apiUrl;

export const API = {
  AUTH: {
    LOGIN: `${BASE_URL}/auth/login`,
  },
  PRODUCT: {
    GET_ALL: `${BASE_URL}/product`,
    GET_ALL_PAGINATE: `${BASE_URL}/product/paginate`,
    CREATE: `${BASE_URL}/product/create`,
    EDIT: `${BASE_URL}/product`,
    REMOVE: `${BASE_URL}/product`,
  },
};
