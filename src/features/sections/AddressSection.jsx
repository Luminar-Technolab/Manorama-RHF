import React from 'react'
import FormInput from "../../components/FormInput";


function AddressSection() {
  return (
    <div className='bg-white p-6 rounded-xl shadow-sm'>
      <h1 className="text-lg text-bold mb-4">2. Address Details</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <FormInput name={"address.house"} label={"House / Building"} placeholder={"House Name"} rules={{
          required:"House name is required"
        }} />
        <FormInput name={"address.street"} label={"Street"} placeholder={"Street Name"} rules={{
          required:"Street is required"
        }}/>
        <FormInput name={"address.city"} label={"City"} placeholder={"Enter city"} rules={{
          required:"City is required"
        }}/>
        <FormInput name={"address.state"} label={"State"} placeholder={"Enter state"} rules={{
          required:"State is required"
        }}/>
        <FormInput name={"address.pincode"} label={"Pincode"} placeholder={"Enter Pincode"} rules={{
          required:"Pincode is required",
          pattern:{
            value:/^[0-9]{6}$/,
            message:"Enter a valid 6-digit PIN code"
          }
        }}/>
      </div>
    </div>
  )
}

export default AddressSection