'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from './ui/button'
import { usePathname, useRouter } from 'next/navigation'
import { decryptKey, encryptKey } from '@/lib/utils'



const PassKeyModal = () => {
    const [open,setOpen]=useState(false);
    const router=useRouter();
    const path=usePathname();
    const closeModal=()=>{
        setOpen(false);
        router.push('/');
    }
    const encryptedKey=typeof window!=='undefined'?window.localStorage.getItem("accessKey"):null;
     useEffect(() => {
        const accessKey=encryptedKey&& decryptKey(encryptedKey);
        
      if(path){
        if(accessKey ===process.env.NEXT_PUBLIC_ADMIN_PASSKEY!.toString()){
        setOpen(false);
        router.push('/admin');
        }else{
        setOpen(true);
        }
      }
       
     }, [encryptedKey])
     

    const validatePasskey=(e:React.MouseEvent<HTMLButtonElement,MouseEvent>)=>{
    e.preventDefault();
if(passKey===process.env.NEXT_PUBLIC_ADMIN_PASSKEY){
  const encryptedKey=encryptKey(passKey);
  localStorage.setItem('accessKey',encryptedKey);
  setOpen(false);
}else{
    setError('Invalid passkey. Please try again.')
}

    }
    const [passKey, setpassKey] = useState('');
    const [error,setError]=useState('');
  return (
    <div>
      <AlertDialog open={open} onOpenChange={setOpen}>
      
      <AlertDialogContent className='shad-alert-dialog'>
        <AlertDialogHeader>
          <AlertDialogTitle className='flex items-start justify-between cursor-pointer'>
            Admin Access Verification
            <Image 
            src="/assets/icons/close.svg"
            alt="close"
            width={20}
            height={20}
            onClick={()=>{closeModal()}}
           />
          </AlertDialogTitle>
          <AlertDialogDescription>
            To access the admin page , please enter the passkey.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div>
            <InputOTP maxLength={6} value={passKey} onChange={(value)=>setpassKey(value)}>
  <InputOTPGroup  className='shad-otp'>
    <InputOTPSlot index={0} className='shad-otp-slot'/>
    <InputOTPSlot index={1} className='shad-otp-slot'/>
    <InputOTPSlot index={2} className='shad-otp-slot'/>
  
    <InputOTPSlot index={3} className='shad-otp-slot'/>
    <InputOTPSlot index={4} className='shad-otp-slot'/>
    <InputOTPSlot index={5} className='shad-otp-slot'/>
  </InputOTPGroup>
</InputOTP>
  {error && <p className="shad-error text-14-regular mt-4 flex justify-center">
  {error}
                          </p>
                          }
                      </div><AlertDialogFooter>
                              
                              <AlertDialogAction onClick={(e)=>validatePasskey(e)} className='shadow-primary-btn w-full'>Enter Admin Passkey</AlertDialogAction>
                          </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </div>
  )
}

export default PassKeyModal
