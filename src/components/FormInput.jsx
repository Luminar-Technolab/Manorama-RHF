import React from 'react'
import { useFormContext } from 'react-hook-form'
import FormError from './FormError'

function FormInput({name,label,placeholder,type="text",rules={},...props}) {
  const {register,formState:{errors}} = useFormContext()
  const error = name.split(".").reduce((obj,key)=>obj?.[key],errors)
  
  return (
    <div className='w-full'>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input {...register(name,rules)} {...props} type={type} placeholder={placeholder}  className='w-full border border-gray-300 rounded-lg p-3  focus:outline-none focus:ring-2 focus:ring-blue-500' />
      <FormError message={error?.message}/>
    </div>
  )
}

export default FormInput