import React from 'react'
import { useForm,useFieldArray } from 'react-hook-form'

function EmpRegister() {
    const {register,control,handleSubmit,formState:{errors}} = useForm({
        defaultValues:{
            name:"",
            skills:[{skill:""}]
        }
    })

   const {fields,remove,append} = useFieldArray({control,name:"skills"})
    const handleFormSubmit = (data)=>{
        console.log(data);
        
    }
  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className=" mt-5 w-full  rounded-xl bg-white  p-8 shadow-lg">
                <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">Name</label>
                    <input {...register("name",{
                        required:"Name is Required",
                        minLength:{
                            value:3,
                            message:"Minimum 3 characters"
                        }
                    })} placeholder='ENter Name' className='w-full rounded-lg border px-4 py-3 text-sm outline-none transition border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100' type="text" />
                    <p className='text-red-500 font-bold text-sm'>{errors.name?.message}</p>
                </div>
                
                <h3 className='text-lg my-3'>Skills</h3>
                {
                    fields.map((field,index)=>(
                        <div key={field.id} className='flex'>
                            <input {...register(`skills.${index}.skill`,{required:true})} className='w-full rounded-lg border px-4 py-3 text-sm outline-none transition border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100' type="text" placeholder='Enter Skill' />
                            <button onClick={()=>remove(index)} type='button' className="bg-red-500 text-white px-4 py-2 rounded-lg ms-1">Remove</button>
                        </div>
                    ))
                }
                

                <div className='mt-5'>
                    <button onClick={()=>append({skill:""})}  type='button' className='bg-indigo-600 rounded-lg text-white px-4 py-2 focus:bg-indigo-800'>Add Skill</button>
                   
                </div>
                <div className='mt-5'>
                    <button  type='submit' className='bg-green-600 rounded-lg text-white px-4 py-2 focus:bg-indigo-800'>Submit</button>
                   
                </div>
            </form>
  )
}

export default EmpRegister