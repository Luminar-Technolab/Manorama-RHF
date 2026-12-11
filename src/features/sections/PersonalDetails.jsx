import React from 'react'
import FormInput from "../../components/FormInput";

function PersonalDetails() {
  return (
    <div className='bg-white p-6 rounded-xl shadow-sm'>
      <h1 className="text-lg text-bold mb-4">1. Personal Details</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <FormInput name={"employeeName"} label={"Employee Name"} placeholder={"Enter employee name"} rules={{required:"Employee name is required"}}/>
        <FormInput name={"email"} label={"Email"} placeholder={"Enter email"} type='email' 
        rules={{required:"Email is Required",
                pattern:{
                            value:/^\S+@\S+\.\S+$/,
                            message:"Invalid Email"
                        }}}/>
        <FormInput name={"phone"} label={"Phone Number"} placeholder={"Enter phone number"} rules={{required:"Phone number is required",
          pattern:{
            value:/^[0-9]{10}$/,
            message:"Enter  valid 10-digit phone number"

          }
        }}/>
      </div>
    </div>
  )
}

export default PersonalDetails