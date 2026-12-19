import { Product } from 'shared/types/api/Products/Products.type'
import Image from 'next/image'

interface ProductslistProps {
  products: Product[]
}

export function Productslist({ products }: ProductslistProps) {
  return (
    <>
      {products.length > 0 && (
        <div
          className="   grid
  grid-cols-2
  sm:grid-cols-2
  md:grid-cols-4
  lg:grid-cols-5
  2xl:grid-cols-6
  gap-3  h-full w-full p-2 "
        >
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-lg  md:max-w-50  shadow-lg border border-gray-300"
            >
              <div className="h-[150px] w-full overflow-hidden  mb-1  rounded-t-lg ">
                <Image
                  alt="imagem do produto"
                  src={p.image}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover bg-gray-400  "
                />
              </div>
              <div className=" p-2">
                <div className=" font-medium mb-1 text-gray-800 ">{p.nome}</div>
                <div className="line-clamp-2 text-justify font-medium  text-gray-500 ">
                  {p.marca.nome}
                </div>
                <div className="text-blue-500 font-bold text-2xl">
                  R$ {p.preco}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
