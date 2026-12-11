import React from 'react'
import FormInput from '../../components/FormInput'
import { useFormContext,useFieldArray } from 'react-hook-form'
function ExperienceSection() {
  const {control} = useFormContext()
    const {fields,append,remove} = useFieldArray({control,name:"experience"})
  
  return (
    <div className='bg-white p-6 rounded-xl shadow-sm'>
     <div className='flex justify-between items-center mb-4'> 
      <h1 className="text-lg text-bold mb-4">3. Experience</h1>
      <button type='button' onClick={()=>append({company:"",designation:"",years:""})} className="bg-blue-600 text-white px-4 py-2 rounded-xl">
        + Add Experience
      </button>
      </div>
      {
        fields.map((field,index)=>(
          <div key={field.id} className="border rounded-lg p-4 mb-4">
        <div className="flex justify-between mb-3">
          <h3 className="font-medium">Experience {index+1}</h3>
          <button type='button' onClick={()=>remove(index)} className="text-red-600 text-sm">Remove</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <FormInput name={`experience.${index}.company`}
              label={"Company"} placeholder={"Company Name"}
              rules={{
                required:"Company is required"
              }}/>
          <FormInput name={`experience.${index}.designation`}
              label={"Designation"} placeholder={"Software Developer"}
              rules={{
                required:"Designation is required"
              }}/>
          <FormInput name={`experience.${index}.years`}
              label={"Years of Experience"} type='number' placeholder={"2"}
              rules={{
                required:"Years are required",
                min:{
                  value:0,
                  message:"Years cannot be negative"
                }
              }}/>
        </div>
      </div>
        ))
      }
    </div>
  )
}

export default ExperienceSection