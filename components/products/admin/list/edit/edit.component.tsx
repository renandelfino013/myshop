import { AddForm } from 'components/products/admin/add/addForm/addForm.component'
import { ChangehookProduct } from 'hooks/products/products.hooks'
import { Product } from 'shared/types/api/Products/Products.type'

export function EditProduct({ product }: { product: Product }) {
  const { mutateAsync: editproduct } = ChangehookProduct()
  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-19/20 h-10/11  bg-white   overflow-auto rounded-lg">
      <AddForm product={product} SubmitFn={editproduct} choose="edit" />
    </div>
  )
}
