import React from 'react'
import FormInput  from '../../components/FormInput'
import { useFieldArray, useFormContext } from 'react-hook-form'

function EducationSection() {
  const {control} = useFormContext()
  const {fields,append,remove} = useFieldArray({control,name:"education"})
  return (
    <div className='bg-white p-6 rounded-xl shadow-sm'>
     <div className='flex justify-between items-center mb-4'> 
      <h1 className="text-lg text-bold mb-4">3. Skills</h1>
      <button type='button' onClick={()=>append({degree:"",university:"",passingYear:""})} className="bg-blue-600 text-white px-4 py-2 rounded-xl">
        + Add Education
      </button>
      </div>
     {
      fields.map((field,index)=>(
         <div key={field.id} className="border rounded-lg p-4 mb-4">
            <div className="flex justify-between mb-3">
              <h3 className="font-medium">Education {index+1}</h3>
              <button type='button' onClick={()=>remove(index)} className="text-red-600 text-sm">Remove</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <FormInput name={`education.${index}.degree`}
              label={"Degree"} placeholder={"B tech, Mtech, MBA"}
              rules={{
                required:"Degree is required"
              }}/>
              <FormInput name={`education.${index}.university`}
              label={"University"} placeholder={"University Name"}
              rules={{
                required:"University is required"
              }}/>
              <FormInput name={`education.${index}.passingYear`}
              label={"Passing Year"} placeholder={"2023"}
              rules={{
                required:"Passing Year is required"
              }}/>
            </div>
          </div>
      ))
     }
    </div>
  )
}

export default EducationSection