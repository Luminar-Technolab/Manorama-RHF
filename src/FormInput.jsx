import React from 'react'

function FormInput({label, name, type="text",register,error,rules}) {
  return (
    <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">{label}</label>
        <input type={type} {...register(name,rules)} className='w-full rounded-lg border px-4 py-3 text-sm outline-none transition border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100' />
        {error && <p className='text-red-500 font-bold text-sm'>{error.message}</p>}
    </div>
  )
}

export default FormInput