import React from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface ButtonProps {
  children: React.ReactNode;
  isLoading: boolean;
  className?: string;
}
const CustomButton = ({ children, isLoading,className }:ButtonProps) => {
  return (

      <Button type='submit' className={className??"shad-primary-btn w-full"} disabled={isLoading}>
      {
      isLoading?(
          <div className='flex items-center'><Image src="/assets/icons/loader.svg" alt="loader" width={24} height={24} 
          className='animate-spin'/><p>Loading..</p></div>
      ):(
        children
      )}
       </Button>
    
  )
}

export default CustomButton
