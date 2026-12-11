import React from 'react'
import PersonalDetails from './sections/PersonalDetails'
import AddressSection from './sections/AddressSection'
import SkillSection from './sections/SkillSection'
import EducationSection from './sections/EducationSection'
import ExperienceSection from './sections/ExperienceSection'
import { FormProvider, useForm } from 'react-hook-form'

function EmployeeForm() {
    const methods = useForm({
        defaultValues:{
        employeeName:"",
        email:"",
        phone:"",
        address:{
            house:"",
            street:"",
            city:"",
            state:"",
            pinCode:""
        },
        skills:[
            {
                skillName:"",
                experience:""
            }
        ],
        education:[
            {
                degree:"",
                university:"",
                passingYear:""
            }
        ],
        experience:[
            {
                company:"",
                desgnation:"",
                years:""
            }
        ]
    },
    mode:"onTouched"
    }
)

    const onSubmit = (data)=>{
        console.log("Employee Data: ",data);
        
    }

  return (
   <FormProvider {...methods}>
        <div className='max-w-5xl mx-auto py-10 px-4 '>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Employee Registration
                </h1>
                <p className="text-gray-500 mt-2">
                    Enter employee information below.
                </p>
            </div>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
                <PersonalDetails/>
                <AddressSection/>
                <SkillSection/>
                <EducationSection/>
                <ExperienceSection/>
                <div className="flex gap-3">
                    <button type='submit' className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium">Submit Employee</button>
                    <button onClick={()=>methods.reset()} type='button' className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-medium">Reset</button>
                </div>
            </form>
        </div>
   </FormProvider>
  )
}

export default EmployeeForm