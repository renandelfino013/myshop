import { useState } from 'react'
import { AddForm } from './addForm/addForm.component'
interface addproductsinterface {
  productsNumber: number
}
export function AddProduct({ productsNumber }: addproductsinterface) {
  const [open, setOpen] = useState(false)

  function openMenu() {
    setOpen(true)
  }

  function closeMenu() {
    setOpen(false)
  }
  return (
    <>
      <div
        className="flex flex-row justify-between  items-center w-full  h-14  mt-5 p-2"
        onClick={openMenu}
      >
        <h1 className="font-semibold text-2xl text-shadow-2xs">
          Produtos ({productsNumber}){' '}
        </h1>
        <button
          className=" bg-blue-500 p-2 rounded-2xl text-white font-medium shadow-2xl hover:bg-blue-400 "
          onClick={openMenu}
        >
          adicionar produto +
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/50" onClick={closeMenu} />
      )}
      {open && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full h-full    overflow-auto">
          <AddForm choose="add" />
        </div>
      )}
    </>
  )
}
