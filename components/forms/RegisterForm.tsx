"use client"

import React, { useState } from "react"
import { useForm } from "react-hook-form"
import { Form, FormControl } from "@/components/ui/form" // ✅ from ShadCN

import CustomFormField from "../CustomFormField"
import CustomButton from "../SubmitButton"
import {  FormFieldType } from "./PatientForm"
import { PatientFormValidation } from "@/lib/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"
import { GenderOptions,Doctors, IdentificationTypes,PatientFormDefaultValues } from "@/constants"
import { Label } from "../ui/label"
import { SelectItem } from "../ui/select"
import Image from "next/image"
import FileUploader from "../FileUploader"
import z, { set } from "zod"
import { da } from "zod/locales"
import { register } from "module"
import  { useRouter } from "next/navigation"
import { registerPatient } from "@/lib/actions/patient.actions"

const RegisterForm = ({ user }: { user: User }) => {
  const [isLoading, setIsLoading] = useState(false)
  const router =useRouter();
  const form = useForm<z.infer<typeof PatientFormValidation>>({
  resolver: zodResolver(PatientFormValidation),
  defaultValues: {
    name: "",
    email: "",
    phone: "",
    birthDate: new Date(),
    gender: "male",
    address: "",
    occupation: "",
    emergencyContactName: "",
    emergencyContactNumber: "",
    primaryPhysician: "",
    insuranceProvider: "",
    insurancePolicyNumber: "",
    allergies: "",
    currentMedication: "",
    familyMedicalHistory: "",
    pastMedicalHistory: "",
    identificationType: "",
    identificationNumber: "",
    identificationDocument: [],
    treatmentConsent: false,
    disclosureConsent: false,
    privacyConsent: false,
  },
});


  async function onSubmit(data: z.infer<typeof PatientFormValidation>) {
   setIsLoading(true);
   
   let formData;
    if(data.identificationDocument&&data.identificationDocument.length>0){

      const blobFile=new Blob([data.identificationDocument[0]],{type:data.identificationDocument[0].type}); 

      formData = new FormData();
      formData.append("blobData",blobFile);
      formData.append("name",data.identificationDocument[0].name);
    }

  
   try {
    const patientData = {
      ...data,
      userId: user.$id,
      identificationDocument: formData,
       
    };
    // @ts-ignore
    const patient=await registerPatient(patientData);
    if(patient){
     router.push(`/patients/${user.$id}/new-appointment`);
    }
   setIsLoading(false);
   } catch (error) {
    console.log(error);
   }

  }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col w-full"
      >
        {/* Header Section */}
        <section>
          <h1 className="text-[30px] font-bold">Welcome 👋</h1>
          <p>Let us know more about yourself.</p>
        </section>

        <section>
          <h2 className="text-[28px] font-semibold mt-5">
            Personal Information
          </h2>
        </section>

        {/* Full Name */}
        <CustomFormField
          fieldType={FormFieldType.INPUT}
          control={form.control}
          name="name"
          label="Full name"
          placeholder="John Doe"
          iconSrc="/assets/icons/user.svg"
          iconAlt="user"
        />

        {/* Email + Phone */}
        <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="email"
              label="Email"
              placeholder="abhay@gmail.com"
              iconSrc="/assets/icons/email.svg"
              iconAlt="email"
            />
          </div>

          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.PHONE_INPUT}
              control={form.control}
              name="phone"
              label="Phone number"
              placeholder="91922345678"
            />
          </div>
        </div>

        {/* Date of Birth + Gender */}
        <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full" >
            <CustomFormField
              fieldType={FormFieldType.DATE_PICKER}
              control={form.control}
              name="birthDate"
              label="Date of Birth"
            />
          </div>

          <div className="w-full ">
            <CustomFormField
              fieldType={FormFieldType.SKELETON}
              control={form.control}
              name="gender"
              label="Gender"
              renderSkelton={(field) => (
                <FormControl>
                  <RadioGroup
                    className="flex h-6 gap-4 xl:justify-between"
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    {GenderOptions.map((option) => (
                      <div key={option} className=" flex justify-center items-center border  border-dark-500 rounded-md px-4 py-1">
                        <RadioGroupItem value={option} id={option}  />
                        <Label htmlFor={option} className="cursor-point">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </FormControl>
              )}
            />
          </div>
        </div>

        {/* address+occupation */}
         <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="address"
              label="Address"
              placeholder="Lucknow, India"
            />
          </div>

          <div className="w-full">
           <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="occupation"
              label="Occupation"
              placeholder="Software Engineer"
            />
          </div>
        </div>

        {/* Emergency Contact name + Emergency Phone number */}
          <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="emergencyContactName"
              label="Emergency Contact Name"
              placeholder="Guardian's Name"
              />
          </div>

          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.PHONE_INPUT}
              control={form.control}
              name="emergencyContactNumber"
              label="Emergency Phone number"
              placeholder="91922345678"
            />
          </div>
        </div>


        <section>
          <h2 className="text-[28px] font-semibold mt-5">
            Medical Information
          </h2>
        </section>
 
 <CustomFormField fieldType={FormFieldType.SELECT}
              control={form.control}
              name="primaryPhysician"
              label="Primary Physician"
              placeholder="Select your primary physician"
>
              {Doctors.map((doctor) => (
                 <SelectItem key={doctor.name} value={doctor.name}>
                  <div className="flex cursor-pointer items-center gap-2">
                    <Image height={32} width={32}  src={doctor.image} alt={doctor.name} className="rounded-full border border-dark-500"/>
                    <p>{doctor.name}</p>
                  </div>
                 </SelectItem>
              ))}
           </CustomFormField>

           {/* Insurance Provider + Insurance policy number */}
            <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="insuranceProvider"
              label="Insurance Provider"
              placeholder="ex: Blue Cross"
            
            />
          </div>

          <div className="w-full">
             <CustomFormField
              fieldType={FormFieldType.INPUT}
              control={form.control}
              name="insurancePolicyNumber"
              label="Insurance Policy Number"
              placeholder="ex: AB1234567"
              
            />
          </div>
        </div>

        {/* Allergies + Current medications */}
            <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="allergies"
              label="Allergies"
              placeholder="ex: Peanuts, Pollen"
            
            />
          </div>

          <div className="w-full">
             <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="currentMedication"

              label="Current Medications"
              placeholder="ex: Ibuprofen, Metformin"
              
            />
          </div>
        </div>

        {/* family medical history + past medical history */}
            <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="familyMedicalHistory"
              label="Family Medical History"
              placeholder="ex: Mother - Diabetes"

            />
          </div>

          <div className="w-full">
             <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="pastMedicalHistory"
              label="Past Medical History"
              placeholder="ex: Appendectomy - 2010"

            />
          </div>
        </div>
 
 <section>
          <h2 className="text-[28px] font-semibold mt-5">
            Identification and Verification
          </h2>
        </section>

        <CustomFormField
          fieldType={FormFieldType.SELECT}
              control={form.control}
              name="identificationType"
              label="Identification Type"
              placeholder="Select Identification Type"
              >
              {
              IdentificationTypes.map((idType) => (
                 <SelectItem key={idType} value={idType}>
                  {idType}
                 </SelectItem>
              ))
              }
        </CustomFormField>

        <div className="mt-6">
          <CustomFormField  fieldType={FormFieldType.INPUT}
              control={form.control}
              name="identificationNumber"
              label="Identification Number"
              placeholder="ex: A123456789">
           
          </CustomFormField>
        </div>

        <div className="mt-6">
    <CustomFormField
            fieldType={FormFieldType.SKELETON}
            control={form.control}
            name="identificationDocument"
            label="Scanned Copy of Identification Document"
            renderSkelton={(field) => (
              <FormControl>
                <FileUploader files={field.value} onChange={field.onChange} />
              </FormControl>
            )}
          />          

        </div>
    
       <section>
          <h2 className="text-[28px] font-semibold mt-5">
            Consent and Privacy
          </h2>
        </section>

         <div className="mt-6">
          <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="treatmentConsent"
            label="I consent to receive treatment for my health condition."
          />

         </div>
         
         <div className="mt-2">
           <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="disclosureConsent"
            label="I consent to the use and disclosure of my health
            information for treatment purposes."
          />

         </div>
          
          <div className="mt-2 mb-16">
            <CustomFormField
            fieldType={FormFieldType.CHECKBOX}
            control={form.control}
            name="privacyConsent"
            label="I acknowledge that I have reviewed and agree to the
            privacy policy"
          />
          </div>

        {/* Submit Button */}
        <CustomButton isLoading={isLoading}>Get Started</CustomButton>

       
      </form>
    </Form>
  )
}

export default RegisterForm

