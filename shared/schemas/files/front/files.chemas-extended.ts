import { fileschema } from 'shared/schemas/files/files.schemas.js'
import { productSchema } from 'schemas/products/products.schema'
import { optionalFile } from 'schemas/products/front/edit/editProduct.schema'
export const formProductsSchema = productSchema.extend({
  ...fileschema.partial().shape,
  file: optionalFile,
})
