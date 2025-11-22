import { Spinner } from 'phosphor-react'
import React from 'react'

export const LoadingPayment = () => {
  return (
    <section className='bg-gray-300 z-50 fixed w-full h-full inset-0 opacity-50 flex flex-col items-center justify-center'>
        <div className="flex items-center gap-3">
        <strong>Processando</strong>
        <Spinner className='animate-spin' size={32} weight="light" />
        </div>
    
    </section>
  )
}
