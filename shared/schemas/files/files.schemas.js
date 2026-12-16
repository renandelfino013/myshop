import { validateSchema } from 'shared/schemas/validator/validationschema'
import { z } from 'zod'
import {
  filesizeschema,
  mimetypeschema,
  namefileschema,
} from 'variables/files/file.variables'
export const fileschema = z.object({
  namefile: namefileschema,
  filesize: filesizeschema,
  mimetype: mimetypeschema,
  file: z.instanceof(File).optional(),
})
export const validatefileSchema = (data) => validateSchema(fileschema, data)
