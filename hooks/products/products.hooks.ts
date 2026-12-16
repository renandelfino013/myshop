import { useQuery, useMutation } from '@tanstack/react-query'
import { ProductFormOutput } from 'components/products/add/addForm/addForm.component'
import {
  addProduct,
  getproducts,
  PutProduct,
} from 'front-services/products/front-products.services'
import { Product } from 'shared/types/api/Products/Products.type'
import { ApiResponse } from 'shared/types/api/response/ApiResponse.type'

export function ListAllproducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: getproducts,
    refetchInterval: 0,
    retry: 0,
  })
}
export function AddhookProduct() {
  return useMutation<ApiResponse<Product>, Error, ProductFormOutput>({
    mutationKey: ['products'],
    mutationFn: addProduct,
  })
}
export function ChangehookProduct() {
  return useMutation<ApiResponse<Product>, Error, ProductFormOutput>({
    mutationKey: ['products'],
    mutationFn: PutProduct,
  })
}
