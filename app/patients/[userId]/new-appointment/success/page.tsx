import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

import { getAppointment } from '@/lib/actions/appointment.actions';
import { Doctors } from '@/constants';
import { formatDateTime } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const page =async ({params , searchParams}:{searchParams: {
    appointmentId: string,
  },params:{
    userId:string,
}}) => {
    //@ts-ignore
    const userId=  params.userId;
     //@ts-ignore
     const appointmentId=  searchParams.appointmentId;
    console.log("this is id:",appointmentId)
console.log("this is id:",userId);
            const appointment= await getAppointment(appointmentId);
           const doc=Doctors.find((doc)=>doc.name===appointment.primaryPhysician);
           console.log(doc?.name);
           console.log(doc?.image);
 
  return (
    <div className=' h-screen max-h-screen px-[5%]'>
      <div className='flex items-center'>
        <Link href='/'>
        <Image 
        src="/assets/icons/logo-full.svg" 
        height={1000} 
        width={1000}
        className='h-8 mt-8'
        alt="logo"
        />
        </Link>
      </div>
      <div className='flex flex-col items-center mt-32 max-w-[640px] mx-auto gap-3'>
        <Image  
        src="/assets/gifs/success.gif" 
        height={330} 
        width={300}
        alt="success"
        className='h-[100px] w-auto object-cover'
       />
       <div className='max-w-[300px] mx-auto text-center'>
         <p className='text-[20px] '>Your <span className='text-green-500 font-bold'>appointment request</span> has been successfully submitted!</p>
          <p className='mt-2 text-[15px] text-dark-700'>We'll be in touch shortly to confirm</p>
       </div>
      </div>

     <hr className="border-s-dark-600 w-[80%] mx-auto mt-12 "/>
      <section className='flex justify-center'>
     
        <div className='flex gap-4 max-w-[640px] mt-5 text-dark-700 '>
            <p >Requested appointment details :</p>
           <div className='flex gap-4'>
             <div className='border flex justify-center items-center gap-2 p-1 rounded:md bg-dark-500 rounded-md px-2 '>
                <Image src={doc?.image||""} height={28} width={28} alt='image' className='h-4'/>
                <p>{doc?.name}</p>
            </div>
            <div className="flex gap-2 ">
            <Image
              src="/assets/icons/calendar.svg"
              height={24}
              width={24}
              alt="calendar"
              className='mb-3'
            />
            <p > {formatDateTime(appointment.schedule).dateTime}</p>
          </div>
           </div>
           
        </div>
      

      </section>
       <hr className="border-s-dark-600 w-[80%] mx-auto mt-4 "/>
       <div className='max-w-[640px] mx-auto flex flex-col justify-center items-center mt-4 gap-4 '>
        <Button variant="outline" className="shad-primary-btn align-middle" asChild>
          <Link href={`/patients/${userId}/new-appointment`}>
            New Appointment
          </Link>
        </Button>

        <p className="copyright">© 2024 CarePluse</p>
       </div>
    </div>
  )
}

export default page
