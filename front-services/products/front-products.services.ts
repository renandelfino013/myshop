import { ProductFormOutput } from 'components/products/admin/add/addForm/addForm.component'
import type { Product } from 'shared/types/api/Products/Products.type'
import type { ApiResponse } from 'shared/types/api/response/ApiResponse.type'
import { handleApiResponse } from 'utils/errors/front/handleApiResponse'

export async function getproducts(): Promise<Product[]> {
  const res = await fetch('/api/v1/produtos', {
    credentials: 'include',
  })
  if (!res.ok) throw new Error('Error on list products')
  return handleApiResponse<Product[]>(res)
}
export async function addProduct(
  data: ProductFormOutput
): Promise<ApiResponse<undefined>> {
  const formData = new FormData()

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return

    if (key === 'file') {
      formData.append(key, value as File)
      return
    }

    formData.append(key, String(value))
  })
  const res = await fetch('/api/v1/produtos', {
    method: 'POST',
    body: formData,
    credentials: 'include',
  })

  return handleApiResponse(res)
}
export async function PutProduct(
  data: ProductFormOutput
): Promise<ApiResponse<undefined>> {
  const formData = new FormData()

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return

    if (key === 'file') {
      formData.append(key, value as File)
      return
    }

    formData.append(key, String(value))
  })
  const res = await fetch('/api/v1/produtos', {
    method: 'PUT',
    body: formData,
    credentials: 'include',
  })

  return handleApiResponse(res)
}

export async function DeleteProduct(
  data: number | string
): Promise<ApiResponse<undefined>> {
  console.log('chegando aq no delete: ', data)
  const res = await fetch(`/api/v1/produtos?id=${data}`, {
    method: 'DELETE',
    credentials: 'include',
  })

  return handleApiResponse(res)
}
