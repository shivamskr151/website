import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="fixed top-0 z-[9999] w-full bg-black flex flex-col justify-center items-center md:flex-row md:justify-between px-5 md:px-20 py-5">
      <Link href="/">
        <Image src="/assets/logo.svg" alt="VariPhi" width={120} height={120} />
      </Link>

      <Link
        href="/early-access"
        className="bg-custom-gradient font-poppins font-extrabold text-[12px] md:text-[14px] px-3 md:px-4 py-1 text-white rounded-full mt-3 md:mt-0"
      >
        Stay Tuned
      </Link>
    </div>
  );
};

export default Navbar;
