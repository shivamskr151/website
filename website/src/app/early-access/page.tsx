"use client";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import Particle from "@/components/Particle";
import React from "react";

const EarlyAccess = () => {
  return (
    <div className="w-screen h-auto lg:h-screen bg-cover relative bg-black overflow-hidden">
      <div className="absolute right-0 top-0 h-full z-[2]">
        <Particle />
      </div>

      <div className="w-full pb-16 lg:pb-0 h-full mt-36 md:mt-2 flex flex-col space-y-10 md:space-y-0 md:flex-row justify-between items-center z-[9000] text-[#ECE9E9] px-6 md:px-12 lg:px-20">
        <div className="max-w-[520px] z-[9000]  space-y-10">
          <h1 className="z-[9000] text-sm md:text-3xl font-poppins text-center md:font-semibold">
            Focus on efficiency: Accelerate AI Development with Breakthrough
            Techniques
          </h1>
          <ul className="z-[9000] list-disc list-inside space-y-2 md:space-y-4 font-poppins text-xs md:text-base md:font-semibold">
            <li>Improve data quality and model performance</li>
            <li>Deploy on cloud, on-premises, and edge devices</li>
            <li>Customization according to your applications</li>
            <li>Generative AI-enabled data and model development</li>
            <li>End-to-end deployment support</li>
            <li>Seamless enterprise integration</li>
          </ul>
        </div>

        <div className="md:h-[550px] z-[9000] w-full lg:w-[480px] bg-white rounded-lg">
          <EarlyAccessForm />
        </div>
      </div>
    </div>
  );
};

export default EarlyAccess;
