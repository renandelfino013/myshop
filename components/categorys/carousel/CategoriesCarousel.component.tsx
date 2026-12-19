import { useRef } from 'react'
import { Category } from 'shared/types/api/Category/Category.type'
interface carouselcategorys {
  categorys: Category[]
  onselectcategory: (id: number | null) => void
  selectedcategory: number | null
}

export function CategoriesCarousel({
  categorys,
  onselectcategory,
  selectedcategory,
}: carouselcategorys) {
  const carouselRef = useRef<HTMLDivElement>(null)

  function handleScroll(direction: 'left' | 'right') {
    carouselRef.current.scrollBy({
      left: direction === 'right' ? 250 : -250,
      behavior: 'smooth',
    })
  }
  return (
    <>
      <div className="flex flex-row gap-5 w-full h-10">
        <div className="flex items-center">
          <h1 className="p-1 font-semibold text-2xl">Categorias</h1>
        </div>
        <div
          className="
        flex justify-end
         gap-5 w-full text-2xl  "
        >
          <button
            className=" p-1  object-cover bg-no-repeat bg-cover w-8 border border-gray-300 rounded-full font-bold "
            onClick={() => handleScroll('left')}
          >
            &lt;
          </button>

          <button
            className="p-1    w-7 border  border-gray-300 rounded-full font-bold"
            onClick={() => handleScroll('right')}
          >
            &gt;
          </button>
        </div>
      </div>
      <div
        className="flex gap-3 overflow-x-auto whitespace-nowrap h-15 p-1 scrollbar-none  "
        ref={carouselRef}
      >
        <div
          className={
            selectedcategory === null
              ? 'flex justify-center self-center  bg-blue-500  cursor-default  rounded-2xl text-gray-100  p-3 '
              : 'flex justify-center self-center  bg-white  rounded-2xl text-gray-500  p-3 border border-gray-300 cursor-default '
          }
        >
          <button onClick={() => onselectcategory(null)}>Todas</button>
        </div>
        {categorys.map((p) => (
          <div
            className={
              selectedcategory === p.id
                ? 'flex justify-center self-center  bg-blue-500  rounded-2xl text-gray-100 border border-white '
                : 'flex justify-center self-center  bg-white  rounded-2xl text-gray-500 border   border-gray-300 cursor-default'
            }
            onClick={() => onselectcategory(p.id)}
            key={p.id}
          >
            <p className="p-2 font-medium">{p.nome}</p>
          </div>
        ))}
      </div>
    </>
  )
}
