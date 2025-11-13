'use client'

import Image from "next/image";
import { Button } from "@/components/ui/button";
import logo from "../public/assets/icons/logo-full.svg";
import onboardingImg from "../public/assets/images/onboarding-img.png";
import PatientForm from "@/components/forms/PatientForm";
import Link from "next/link";
import PassKeyModal from "@/components/PassKeyModal";
import React from "react";
import { Column } from "@tanstack/react-table";

export default function Home({ searchParams }: {
  searchParams: Promise<{ admin?: string }>;
}) {
  const params = React.use(searchParams);
  const isAdmin=params.admin==='true';
  return (
    <div className="h-screen w-full flex">
      {isAdmin &&
      ( 
        <PassKeyModal/>
      )
      }
      {/* Left Section */}
      <section className="h-full w-1/2 flex flex-col items-start p-[50px] ">
        <Image src={logo} alt="Logo" className="w-40 h-auto" />
        <div className="mt-[100px]">
          <h1 className="text-3xl font-bold mb-2">Hi there...</h1>
          <p className="text-gray-500">Get started with appointments.</p>
        </div>
        <PatientForm />
        <div className="w-[70%] text-14-regular mt-10 flex  justify-between ">
            <p className="justify-items-end text-dark-600 xl:text-left">
              © 2024 CarePluse
            </p>
            <Link href="/?admin=true" className="text-green-500">
              Admin
            </Link>
          </div>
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
