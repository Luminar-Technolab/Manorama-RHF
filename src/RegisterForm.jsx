import React from 'react'
import { useForm } from 'react-hook-form'
import FormInput from './FormInput'

function RegisterForm() {
    const {register,handleSubmit,reset,formState:{errors,isSubmitted,isValid,isDirty}} = useForm()
    const handleFormSubmit = (data)=>{
        console.log(data);
        
    }
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-6'>
       <div className='w-1/2'>
            <h2 className='text-xl font-black'>Register Form</h2>
            <form onSubmit={handleSubmit(handleFormSubmit)} className=" mt-5 w-full  rounded-xl bg-white  p-8 shadow-lg">
                <FormInput label={"Name"} name={"name"} register={register} error={errors.name} rules={{required:"Name is Required",
                        minLength:{
                            value:3,
                            message:"Minimum 3 characters"
                        }
                        }} />

                <FormInput label={"Email"} name={"email"} type='email' register={register} error={errors.email} rules={{
                        required:"Email is Required",
                        pattern:{
                            value:/^\S+@\S+\.\S+$/,
                            message:"Invalid Email"
                        }
                    }}/>
                
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">Password</label>
                    <input {...register("password",{
                        required:"Password is required",
                        minLength:{
                            value:6,
                            message:"Minimum 6 Characters"
                        }
                    })} className='w-full rounded-lg border px-4 py-3 text-sm outline-none transition border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100' type="text" />
                 <p className='text-red-500 font-bold text-sm'>{errors.password?.message}</p>
                </div>
                <div className='mt-5'>
                    <button disabled={isSubmitted} type='submit' className='bg-indigo-600 rounded-lg text-white px-4 py-2 focus:bg-indigo-800'>{isSubmitted?"Submitting": "Register"}</button>
                    <button type='button' onClick={()=>reset()} className='bg-gray-500 rounded-lg text-white px-4 py-2 ms-5 focus:bg-gray-600'>Reset</button>
                </div>
            </form>
       </div>
    </div>
  )
}

export default RegisterForm