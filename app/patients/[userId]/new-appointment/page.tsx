import React from 'react'
import Image from 'next/image'
import AppointmentForm from '@/components/forms/AppointmentForm'
import { getPatient } from '@/lib/actions/patient.actions';

const page = async ({params}:SearchParamProps) => {
  const {userId}= params;
  const patient = await getPatient(userId);
  return (
    <div className="flex flex-row h-screen max-h-screen justify-between">
         <section className=" w-full pl-16 pt-10 pr-16 flex flex-col items-start justify-start">
           <Image
             src="/assets/icons/logo-full.svg"
             alt="patient"
             height={1000}
             width={1000}
             className="h-8 w-auto mb-14"
           />
            <AppointmentForm 
            type="create"
            userId={userId}
            patientId={patient?.$id}
            />
            <p className="text-dark-700 py-12">© 2025 CarePulse</p>
         </section>
         <Image
           src="/assets/images/appointment-img.png"
           alt="patient"
           height={1000}
           width={1000}
           className="max-w-[25%]"
         />
       </div>
  )
}

export default page
