'use client'

import Image from "next/image";
import { Button } from "@/components/ui/button";
import logo from "../public/assets/icons/logo-full.svg";
import onboardingImg from "../public/assets/images/onboarding-img.png";
import PatientForm from "@/components/forms/PatientForm";

export default function Home() {
  return (
    <div className="h-screen w-full flex">
      {/* Left Section */}
      <section className="h-full w-1/2 flex flex-col items-start p-[50px] ">
        <Image src={logo} alt="Logo" className="w-40 h-auto" />
        <div className="mt-[100px]">
          <h1 className="text-3xl font-bold mb-2">Hi there...</h1>
          <p className="text-gray-500">Get started with appointments.</p>
        </div>
        <PatientForm />
      </section>

      {/* Right Section */}
      <section className="h-full w-1/2 relative">
        <Image
          src={onboardingImg}
          alt="Onboarding"
          fill
          className="object-cover"
        />
      </section>
    </div>
  );
}
