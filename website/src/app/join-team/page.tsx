"use client";
import EarlyAccessForm from "@/components/EarlyAccessForm";
import JoinTeamForm from "@/components/JoinTeam";
import Particle from "@/components/Particle";
import React from "react";

const JoinTeam = () => {
  
  return (
    <div className="h-auto md:h-screen bg-cover relative bg-black">
      <div className="absolute right-0 top-0 h-full z-[2]">
        <Particle />
      </div>

      <div className="w-full  h-full flex justify-between items-center z-[9000] text-[#ECE9E9] px-10 md:px-20">
        <div className="border border-[#767474] rounded-2xl z-[9000] w-full mb-16 mt-32 md:mb-20 ">
          <JoinTeamForm />
        </div>
      </div>
    </div>
  );
};

export default JoinTeam;
