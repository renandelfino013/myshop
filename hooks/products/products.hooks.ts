import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ProductFormOutput } from 'components/products/admin/add/addForm/addForm.component'
import {
  addProduct,
  DeleteProduct,
  getproducts,
  PutProduct,
} from 'front-services/products/front-products.services'
import { Product } from 'shared/types/api/Products/Products.type'
import { ApiResponse } from 'shared/types/api/response/ApiResponse.type'

export function ListAllproducts() {
  return useQuery<Product[]>({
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
export function RemovehookProduct() {
  const queryClient = useQueryClient()
  return useMutation<ApiResponse<undefined>, Error, number | string>({
    mutationKey: ['products'],
    mutationFn: DeleteProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  })
}
