import { fileschema } from 'schemas/files/files.schemas'
import { productSchema } from 'schemas/products/products.schema'
import z from 'zod'
export const optionalFile = z.preprocess((value) => {
  if (value instanceof FileList) {
    return value.length > 0 ? value[0] : undefined
  }

  return value
}, z.instanceof(File).optional())

export const editProductSchema = productSchema.extend({
  ...fileschema.partial().shape,
  file: optionalFile,
})
