"use client"
import React, { useState } from 'react'
import CustomButton from '../SubmitButton'
import { Form  } from '../ui/form'
import { useForm } from 'react-hook-form';
import CustomFormField from '../CustomFormField';
import { FormFieldType } from './PatientForm';
import { Doctors } from '@/constants';
import Image from 'next/image';
import { SelectItem } from '../ui/select';

  import { getAppointmentSchema } from '@/lib/validation';
import { useRouter } from 'next/navigation';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { createAppointment, updateAppointment } from '@/lib/actions/appointment.actions';
import { Appointment } from '@/types/appwrite.types';



const AppointmentForm = ({type,userId,patientId,appointment,setOpen}:{userId:string,patientId:string,type:"create"|"cancel"|"schedule",appointment?:Appointment,setOpen:(open:boolean)=>void}) => {
  const[isLoading,setIsLoading]=useState(false);
   
  const router=useRouter();
    let buttonLable;
    switch(type){
      case 'cancel' : 
      buttonLable='Cancel Appointment';
      break;
      case 'create' :
      buttonLable='Create Appointment';
      case 'schedule':
        buttonLable='Schedule Appointment';
    }

    const AppointmentFormValidation=getAppointmentSchema(type);
    const onSubmit=async ( values :z.infer<typeof AppointmentFormValidation>)=>{
      setIsLoading(true);
    let status;
      switch(type){
      case 'cancel' : 
      status='cancelled';
      break;
      case 'schedule':
        status='scheduled';
        break;
        default:
        status='pending';
        break;
      
    }
    try{
if(type==="create"&& patientId){
   const appointment = {
          userId,
          patient: patientId,
          primaryPhysician: values.primaryPhysician,
          schedule: new Date(values.schedule),
          reason: values.reason!,
          status: status as Status,
          note: values.note,
        };

        const newAppointment = await createAppointment(appointment);

        if (newAppointment) {
          form.reset();
        
           router.push(
            `/patients/${userId}/new-appointment/success?appointmentId=${newAppointment.$id}`
          );
        }
}else {
const appointmentToUpdate={
  userId,
  appointmentId:appointment?.$id!,
  appointment:{
    primaryPhysician:values.primaryPhysician,
    schedule:new Date(values?.schedule!),
    status:status as Status,
    cancellationReason:values.cancellationReason,
},
type
}
const updatedAppointment=await updateAppointment(appointmentToUpdate);
if(updatedAppointment){
  setOpen && setOpen(false);
   form.reset();
  
}
}
  setIsLoading(false);
    }catch(error){
console.log(error);
    }
    }

    const form = useForm<z.infer<typeof AppointmentFormValidation>>({
      resolver: zodResolver(AppointmentFormValidation),
      defaultValues: {
         primaryPhysician: appointment ? appointment?.primaryPhysician : "",
      schedule: appointment
        ? new Date(appointment?.schedule!)
        : new Date(Date.now()),
      reason: appointment ? appointment.reason : "",
      note: appointment?.note || "",
      cancellationReason: appointment?.cancellationReason || "",
      },
    });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col w-full"
      >
        {/* Header Section */}
        <section>
          {
       type ==="create" &&(
        <><h1 className="text-[30px] font-bold">Hey there 👋</h1><p className='text-dark-700'>Request a new appointment in 10 seconds</p></>
       )
       }
           </section>

      
          {type !=="cancel" &&(
            <>
            <div className="w-full mt-14">
            <CustomFormField
              fieldType={FormFieldType.SELECT}
              control={form.control}
              name="primaryPhysician"
              label="Doctor"
              placeholder="Select doctor"
              >
                {
                Doctors.map((doc,i)=>{
                  return (
                   <SelectItem value={doc.name} key={doc.name+i}>
                    <div className='flex flex-row cursor-pointer items-center gap-2 '>
                      <Image src={doc.image} alt={doc.name} height={32} width={32}   className='mr-2' />
                      <p>{doc.name}</p>
                    </div>
                    </SelectItem >
                  )
                })
                }
              </CustomFormField>

                 {/* Reason for appointment + Current medications */}
            <div className="flex flex-col xl:flex-row gap-6 mt-6">
          <div className="w-full">
            <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="reason"
              label="Reason for appointment"
              placeholder="ex: Annual monthly check-up"
            
            />
          </div>

          <div className="w-full">
             <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="note"

              label="Additional comments/notes"
              placeholder="ex: Prefer afternoon appointments, if possible"
              
            />
          </div>
        </div>

       <div className='w-full mb-8'>
         <CustomFormField
              fieldType={FormFieldType.DATE_PICKER}
              control={form.control}
              name="schedule"
              label="Expected appointment date"
              showTimeSelect
              dateFormat='MM/DD/YYYY - h:mm aa'
            />
       </div>
          </div>
            </>
          )
          }
          {
          type==="cancel" && (
            <>
             <CustomFormField
              fieldType={FormFieldType.TEXTAREA}
              control={form.control}
              name="cancellationReason"
              label="Reason for cancelation"
              placeholder='Enter reason for cancellation'
            />
            </>
          )
          }

       
        {/* Submit Button */}
        <CustomButton isLoading={isLoading} className={`${type==='cancel'?'shad-danger-btn':'shad-primary-btn'}`}>{buttonLable}</CustomButton>

       
      </form>
    </Form>
  )
}

export default AppointmentForm
