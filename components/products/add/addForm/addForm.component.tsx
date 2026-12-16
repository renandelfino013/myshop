import { useRouter } from 'next/router'
import Image from 'next/image'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, Controller, FieldPath } from 'react-hook-form'
import { AddhookProduct } from 'hooks/products/products.hooks'
import z from 'zod'
import { FieldError } from 'components/errors/form-errors/field-error'
import { ListAllBrands, NewBrand } from 'hooks/brands/brands.hooks'
import { Myselect } from 'components/shared/select/select.component'
import React, { useEffect, useRef, useState } from 'react'
import type { Brand } from 'shared/types/api/brand/Brand.type'
import { ListAllCategorys, NewCategory } from 'hooks/categorys/categorys.hooks'
import type { Category } from 'shared/types/api/Category/Category.type'
import { schemaPostBrand } from 'shared/schemas/brands/brand.schema'
import { makeCheck } from 'schemas/validator/front-validation/front-validation'
import { schemaPostCategory } from 'schemas/categorys/category.schema'
import { formProductsSchema } from 'schemas/files/front/files.chemas-extended'
import { verifyFile } from 'front-services/files/front-files.services'

import { ApiError } from 'utils/errors/front/front-error'
import { Product } from 'shared/types/api/Products/Products.type'

type ProductFormInput = z.input<typeof formProductsSchema>
export type ProductFormOutput = z.output<typeof formProductsSchema>
interface forminterface {
  product?: Product
  choose: 'add' | 'edit'
  SubmitFn?: (data: ProductFormOutput) => Promise<unknown>
}
type Prop = 'mark' | 'category'

export function AddForm({ product, choose, SubmitFn }: forminterface) {
  const router = useRouter()

  const [openbrands, setOpenbrands] = useState(false)
  const [opencategorys, setOpencategorys] = useState(false)

  const [selectedbrand, setSelectedbrand] = useState<Brand | null>(null)
  const [selectedcategory, setSelectedcategory] = useState<Category | null>(
    null
  )

  const [isvalidFile, setIsvalidFile] = useState(true)
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const previewUrl = useRef<string | null>(null)

  const { data: brands, isError } = ListAllBrands()
  const { data: categorys, isError: CategoryIsError } = ListAllCategorys()

  const { mutateAsync: createbrand } = NewBrand()
  const { mutateAsync: createcategory } = NewCategory()
  const { mutateAsync: addProduct } = AddhookProduct()
  const formresolver = formProductsSchema
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
    control,
    setValue,
    setError,
  } = useForm<ProductFormInput, undefined, ProductFormOutput>({
    resolver: zodResolver(formresolver),
    defaultValues: {
      name: product?.nome ?? '',
      price: product?.preco ?? 0,
      stock: product?.estoque ?? 0,
      desc: product?.descricao ?? '',
      categoryId: product?.categoria.id ?? '',
      markId: product?.marca.id ?? '',
      productId: product?.id ?? undefined,
    },
  })
  useEffect(() => {
    if (choose === 'edit' && product) {
      setValue('productId', product.id)
    }

    return () => {
      if (previewUrl.current) {
        URL.revokeObjectURL(previewUrl.current)
        previewUrl.current = null
      }
    }
  }, [choose, product?.id, setValue])
  useEffect(() => {}, [errors])

  function handlePreview(file: File | null) {
    if (previewUrl.current) {
      URL.revokeObjectURL(previewUrl.current)
      previewUrl.current = null
    }

    if (!file) {
      setPreview(null)
      return
    }

    const url = URL.createObjectURL(file)

    previewUrl.current = url
    setPreview(url)
  }

  function openMenu(prop: Prop) {
    if (prop === 'mark') setOpenbrands(true)
    else setOpencategorys(true)
  }

  function closeMenu(prop: Prop) {
    if (prop === 'mark') setOpenbrands(false)
    else setOpencategorys(false)
  }

  function handleSelect(item: Category | Brand, kind: Prop) {
    setValue(`${kind}Id`, item.id, {
      shouldValidate: true,
      shouldDirty: true,
    })

    closeMenu(kind)
  }

  function handleBrandSelect(item: Brand) {
    setSelectedbrand(item)
    handleSelect(item, 'mark')
  }

  function handleCategorySelect(item: Category) {
    setSelectedcategory(item)
    handleSelect(item, 'category')
  }

  async function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    setValue('file', file as File, {
      shouldValidate: true,
      shouldDirty: true,
    })

    if (!file) {
      setImage(null)
      handlePreview(null)

      setIsvalidFile(choose === 'edit')
      return
    }
    setImage(file)
    handlePreview(file)

    setValue('namefile', file.name, {
      shouldValidate: true,
      shouldDirty: true,
    })

    setValue('filesize', file.size, {
      shouldValidate: true,
      shouldDirty: true,
    })

    setValue('mimetype', file.type, {
      shouldValidate: true,
      shouldDirty: true,
    })

    const verify = await verifyFile(file)
    setIsvalidFile(verify)
  }

  async function onSubmit(data: ProductFormOutput) {
    try {
      if (choose === 'edit') {
        await SubmitFn(data)
        router.reload()
      } else if (choose === 'add' && !data.file) {
        setError('file', {
          type: 'manual',
          message: 'Selecione uma imagem',
        })
        return
      } else {
        await addProduct(data)
        router.reload()
      }
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === 'VALIDATION_ERROR' && error.details) {
          for (const detail of error.details) {
            setError(detail.field as FieldPath<ProductFormOutput>, {
              type: 'server',
              message: detail.message,
            })
          }
        }
        if (error.statusCode === 409) {
          setError('root', {
            type: error.code,
            message: 'Já existe um produto com essas informações.',
          })
        } else if (error.statusCode === 401) {
          router.push('/')
        } else if (error.statusCode === 500) {
          setError('root', {
            type: error.code,
            message: 'Erro interno do servidor. Tente novamente mais tarde.',
          })
        }
      }
    }
  }
  return (
    <>
      <div className="w-full h-full justify-center bg-white text-black p-1 z-60 overflow-auto scrollbar-none relative rounded-lg">
        {isSubmitting && (
          <div className="fixed inset-0 top-0 left-0 bg-black/50 z-10 flex justify-center items-center">
            <span className="text-white text-lg">adicionando produto...</span>
          </div>
        )}
        {openbrands && !isError && brands.success && (
          <div
            onClick={() => closeMenu('mark')}
            className="fixed inset-0 top-0 left-0 bg-black/50 z-10 flex justify-center items-center"
          >
            <Myselect
              items={brands.data}
              getKey={(b) => b.id}
              title="Marcas"
              getLabel={(b) => b.nome}
              onSelect={handleBrandSelect}
              addItem={(name) => createbrand(name)}
              checkfn={makeCheck(schemaPostBrand)}
            />
          </div>
        )}

        {opencategorys && !CategoryIsError && categorys.success && (
          <div
            onClick={() => closeMenu('category')}
            className="fixed inset-0 top-0 left-0 bg-black/50 z-10 flex justify-center items-center"
          >
            <Myselect
              items={categorys.data}
              getKey={(c) => c.id}
              title="Categorias"
              getLabel={(c) => c.nome}
              onSelect={handleCategorySelect}
              addItem={(name) => createcategory(name)}
              checkfn={makeCheck(schemaPostCategory)}
            />
          </div>
        )}

        <div
          onClick={() => router.reload()}
          className="bg-blue-500 hover:bg-blue-300 text-zinc-200 font-bold p-2 mb-5 px-4 border-b-4 rounded-2xl flex flex-row items-center w-fit gap-2"
        >
          <Image
            src="/assets/products/arrow/left-arrow-white.png"
            alt="back arrow"
            className="w-4 h-4 shadow-2xl rounded-lg"
            style={{ cursor: 'pointer' }}
            width={20}
            height={20}
            quality={90}
          />
          <button type="button">Voltar</button>
        </div>

        <section className="flex flex-col gap-2 w-full h-full justify-center items-center">
          <span className="font-bold text-3xl">
            {choose === 'add' ? 'Cadastro' : 'Edição'} de produto
          </span>

          <form
            onSubmit={handleSubmit(onSubmit)}

            className="flex flex-col gap-6 w-full h-full border border-gray-300 rounded-lg p-4 shadow-lg text-[1.2rem]"
          >
            {/* Nome */}
            <section>
              <div className="flex flex-row gap-2 w-full text-black items-center">
                <label className="font-semibold text-zinc-500" htmlFor="nome">
                  Nome:
                </label>

                <input
                  className="border border-gray-300 rounded-lg p-1 w-full focus:outline-none"
                  type="text"
                  id="nome"
                  placeholder="Digite o nome do produto"
                  {...register('name')}
                />
              </div>

              {errors.name && (
                <FieldError message="O nome deve ter no mínimo 5 caracteres e não pode conter símbolos especiais." />
              )}
            </section>

            {/* Preço e marca */}
            <section>
              <div className="flex flex-row gap-2 w-full text-black items-center">
                <label className="font-semibold text-zinc-500" htmlFor="price">
                  Preço:
                </label>

                <div className="flex flex-row items-center max-w-1/4 border border-gray-300 rounded-lg">
                  <span className="font-semibold bg-zinc-500 text-white rounded-l-lg p-1 w-fit border border-r-0 border-gray-400">
                    R$
                  </span>

                  <Controller
                    name="price"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="text"
                        inputMode="numeric"
                        className="outline-none focus:outline-none focus:ring-0 w-full p-1"
                        value={Number(field.value).toFixed(2)}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '')
                          field.onChange(Number(digits) / 100)
                        }}
                      />
                    )}
                  />
                </div>

                <div className="flex flex-row gap-2 w-full text-black items-center">
                  <label className="font-semibold text-zinc-500 w-fit">
                    Marca:
                  </label>

                  <div
                    className="text-[12px] border border-gray-300 rounded-lg w-full h-full pt-2 pb-2 pl-1 text-gray-400 truncate cursor-pointer"
                    onClick={() => openMenu('mark')}
                  >
                    {selectedbrand?.nome ?? 'selecionar marca ↓'}
                  </div>
                </div>
              </div>

              {errors.price && <FieldError message="preço minimo 1" />}
            </section>

            {/* Categoria */}
            <div className="flex flex-row gap-2 w-full text-black items-center">
              <label className="font-semibold text-zinc-500 w-fit">
                Categoria:
              </label>

              <div
                className="text-[12px] border border-gray-300 rounded-lg w-full h-full pt-2 pb-2 pl-1 text-gray-400 truncate cursor-pointer"
                onClick={() => openMenu('category')}
              >
                {selectedcategory?.nome ?? 'selecionar categoria ↓'}
              </div>
            </div>

            {/* Estoque */}
            <div className="flex flex-row gap-2 w-full text-black items-center">
              <label
                className="font-semibold text-zinc-500 w-fit"
                htmlFor="estoque"
              >
                Estoque:
              </label>

              <input
                className="border border-gray-300 rounded-lg p-1 w-full focus:outline-none placeholder:text-gray-400 placeholder:text-[12px]"
                type="number"
                id="estoque"
                placeholder="Digite a quantidade em estoque"
                {...register('stock', { valueAsNumber: true })}
              />
            </div>

            {/* Descrição */}
            <div>
              <span className="font-semibold text-zinc-500 w-fit">
                Descrição:
              </span>

              <textarea
                className="border border-gray-300 rounded-lg p-1 w-full focus:outline-none
        min-h-24 max-h-40
    resize-none
    overflow-y-auto
    "

                id="descricao"
                {...register('desc')}
                cols={30}
                rows={5}
                placeholder="Digite a descrição do produto"
              />
            </div>

            {/* Imagem */}
            <div className="h-full ">
              <label
                htmlFor="image"
                className="border-2 border-dashed border-spacing-4 border-black rounded-lg w-full h-fit flex text-center flex-col items-center justify-center hover:bg-gray-100 hover:transition-all active:bg-gray-100 active:transition-all cursor-pointer"
              >
                <Image
                  alt="Imagem do produto"
                  src={
                    preview ??
                    product?.image ??
                    '/assets/addimageICon/image.png'
                  }
                  width={100}
                  height={100}
                  unoptimized={!!preview}
                  className="w-30 h-22  object-contain  mt-2 mb-2"
                />

                <p className="font-medium overflow-auto text-ellipsis whitespace-nowrap w-full text-gray-400 scrollbar-none">
                  {image ? image.name : 'adicionar imagem do produto'}
                </p>

                <p className="font-normal text-gray-400">
                  {image ? 'trocar imagem' : 'Png ou Jpeg'}
                </p>

                <input
                  id="image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  {...register('file')}
                  onChange={handleImageChange}
                />
              </label>
            </div>

            {!isvalidFile && <FieldError message="arquivo invalido" />}
            {errors.filesize && <FieldError message="o tamanho maximo é 5mb" />}
            {errors.file && (
              <FieldError message="Selecione um arquivo válido" />
            )}

            {/* Submit */}
            {errors.root && (
              <div className=" text-red-500 text-center">
                <FieldError message={errors.root.message} />
              </div>
            )}
            <button
              type="submit"
              disabled={isSubmitting || !isvalidFile}
              className="text-white bg-gradient-to-b from-blue-500 to-blue-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 disabled:opacity-50"
            >
              enviar
            </button>
          </form>
        </section>
      </div>
    </>
  )
}
