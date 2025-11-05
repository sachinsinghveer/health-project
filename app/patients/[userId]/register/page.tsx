import React from "react";
import Image from "next/image";
import RegisterForm from "@/components/forms/RegisterForm";
import { getUser } from "@/lib/actions/patient.actions";
const Register = async ({ params: { userId } }: SearchParamProps) => {
  const user = await getUser(userId);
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
        <RegisterForm user={user}/>
         <p className="text-dark-700 py-12">© 2025 CarePulse</p>
      </section>
      <Image
        src="/assets/images/register-img.png"
        alt="patient"
        height={1000}
        width={1000}
        className="max-w-[25%]"
      />
    </div>
  );
};

export default Register;
