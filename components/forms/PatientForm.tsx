'use client'

import { useForm } from "react-hook-form";
import {BasicUserSchema} from "@/lib/validation";
import {
  Form
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { set, z } from "zod";
import CustomFormField from "../CustomFormField";

import { Button } from "@/components/ui/button";
import CustomButton from "../SubmitButton";
import React from "react";
import { fi } from "zod/locales";
import { useRouter } from "next/navigation";
import { createUser } from "@/lib/actions/patient.actions";

// ✅ Regex for full name
export enum FormFieldType{
INPUT ='input',
TEXTAREA='textarea',
PHONE_INPUT='phoneInput',
CHECKBOX='checkbox',
DATE_PICKER='datePicker',
SELECT='select',
SKELETON='skeleton'
 
}

export type BasicUser = z.infer<typeof BasicUserSchema>;

export default function PatientForm() {
   const router=useRouter();
  const[isLoading,setIsLoading]=React.useState(false);
  const form = useForm<BasicUser>({
    resolver: zodResolver(BasicUserSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  // ✅ Submit handler
 async function onSubmit ({name,email,phone}: BasicUser) {
    setIsLoading(true);
    try {
      const user = {
        name: name,
        email: email,
        phone:phone,
      };

      const newUser = await createUser(user);
      console.log("New User:", newUser);
      if (newUser) {
        router.push(`/patients/${newUser.$id}/register`);
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
    setIsLoading(false);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-12 h-full w-[70%] flex flex-col justify-start gap-5"
      >
       
<CustomFormField
fieldType={FormFieldType.INPUT}
control={form.control}
name="name"
label="Full name"
placeholder="John Doe"
iconSrc="/assets/icons/user.svg"
iconAlt="user"
/>

<CustomFormField
fieldType={FormFieldType.INPUT}
control={form.control}
name="email"
label="Email"
placeholder="abhay@gmail.com"
iconSrc="/assets/icons/email.svg"
iconAlt="email"
/>

<CustomFormField
fieldType={FormFieldType.PHONE_INPUT}
control={form.control}
name="phone"
label="Phone number"
placeholder="91922345678"

/>

        <CustomButton  isLoading={isLoading}>
          Get Started
        </CustomButton>
      </form>
    </Form>
  );
}
