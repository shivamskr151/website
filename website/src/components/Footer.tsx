import Image from "next/image";
import React from "react";
import { Socials } from "@/constants";
import Link from "next/link";


const Footer = () => {
  return (
    <div className="w-full border-t z-[10] border-white bg-black px-5">
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="space-y-16 pt-5 pb-2">
          <div className="flex space-x-5">
            <Link href="/join-team">
              <Image
                src="/assets/join.svg"
                alt="VariPhi"
                width={80}
                height={80}
                className="md:w-30 md:h-30"
              />
            </Link>

            <Image
              src="/assets/rounded-text-logo.png"
              alt="projects"
              width={60}
              height={60}
              className="slow-spin"
            />
          </div>
          <p className="font-poppins text-white text-sm md:text-base">
            Copyright © 2024 VariPhi Gen Innovation All rights reserved.
          </p>
        </div>

        <div className="w-full md:w-[500px] flex flex-col md:flex-row justify-between md:space-x-8  mt-5 md:mt-6 md:mb-12">
          <div className="text-white mb-5 md:mb-0">
            <h5 className="text-lg md:text-xl font-bold">Solution</h5>
            <ul>
              <li className="mb-1 max-w-[150px]">
                <a
                  href="#"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  Enterprise
                </a>
              </li>
              <li className="mb-1 max-w-[150px]">
                <a
                  href="#"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  Foundation Models
                </a>
              </li>
              <li className="mb-1 max-w-[150px]">
                <a
                  href="#"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  Data Flux
                </a>
              </li>
              <li className="mb-1 max-w-[150px]">
                <a
                  href="#"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  Model on edge
                </a>
              </li>
            </ul>
          </div>
          <div className="text-white mb-5 md:mb-0">
            <h5 className="text-lg md:text-xl font-bold">Company</h5>
            <ul>
              <li className="mb-1">
                <a
                  href="/terms&conditions"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  Terms
                </a>
              </li>
              <li className="mb-1">
                <a
                  href="/privacy-policy"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>
          <div className="text-white mb-5 md:mb-0">
            <h5 className="text-lg md:text-xl font-bold">Contact</h5>
            <ul>
              <li className="mb-1">
                <a
                  href="#"
                  className="text-white hover:text-white text-sm md:text-base"
                >
                  information@variphi.com
                </a>
              </li>
              <li className="mb-1 inline-flex space-x-4">
                {Socials?.map((ele) => {
                  return (
                    <a key={ele.name} href={ele.href}>
                      <Image
                        src="/assets/linkedIn.svg"
                        alt="VariPhi"
                        width={32}
                        height={32}
                        className="md:w-30 md:h-30"
                      />
                    </a>
                  );
                })}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
