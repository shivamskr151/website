import Image from "next/image";
import Particle from "@/components/Particle";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-cover relative">
      <div className="absolute right-0 top-0 h-full z-[2]">
        <Particle />
      </div>

      <div className="w-full h-full flex flex-col pt-36 items-center  px-5 md:px-0">
        <h1 className="z-[9000] text-white text-[32px] md:text-[60px] max-w-[700px] text-center font-poppins font-semibold">
          Fuel Your AI Innovation With Your Data
        </h1>

        <p className="z-[9000] text-white text-[12px] md:text-[14px] text-center font-poppins font-semibold max-w-[720px] mt-4 md:mt-2">
          Build better AI, faster. VariPhi unlocks the value of your data and
          provides a secure GenAI platform for building best-in-class AI models
          ready for deployment on-premise, at the edge, and in the cloud.
        </p>

        <div className="flex justify-center z-[9000] items-center my-8 md:mt-8 md:mb-16">
          <Link
            href="/early-access"
            className="flex space-x-2 justify-center items-center bg-custom-gradient font-poppins font-extrabold text-[12px] md:text-[14px] w-40 md:w-48 py-2 text-white rounded-full"
          >
            <span>Early Access</span>
            <Image src="/assets/right.svg" alt="right" width={20} height={20} />
          </Link>
        </div>

        <div className=" w-full grid place-items-center grid-cols-1 md:grid-cols-3 gap-y-6 md:gap-x-12 px-5 md:px-20">
          <div className="w-full lg:w-[80%] h-full md:h-60  lg:h-48 rounded-3xl border border-[#FFFEFE] shadow-md shadow-black/25 space-y-3 flex flex-col text-center p-3">
            <h2 className="text-white z-[9000] text-[16px]  md:text-[18px] font-poppins font-semibold">
              Enterprise
            </h2>
            <p className="text-white z-[9000] text-[12px] md:text-[14px] font-poppins ">
              Build Trustworthy AI with your data. Securely develop, manage, and
              deploy AI models for your enterprise, unlocking growth and
              efficiency while prioritizing security.
            </p>
          </div>
          <div className="w-full lg:w-[80%] h-full md:h-60  lg:h-48  rounded-3xl border border-[#FFFEFE] shadow-md shadow-black/25 space-y-3 flex flex-col text-center p-3">
            <h2 className="text-white z-[9000] text-[16px] md:text-[18px] font-poppins font-semibold">
              Government
            </h2>
            <p className="text-white z-[9000] text-[12px] md:text-[14px] font-poppins ">
              Build secure and scalable AI for government: From data development
              and management to secure model training, VariPhi empowers agencies
              to deploy trusted AI in their ecosystems.
            </p>
          </div>
          <div className="w-full lg:w-[80%] h-full md:h-60  lg:h-48 rounded-3xl border border-[#FFFEFE] shadow-md shadow-black/25 space-y-3 flex flex-col text-center p-3">
            <h2 className="text-white z-[9000] text-[16px] md:text-[18px] font-poppins font-semibold">
              Small Business
            </h2>
            <p className="text-white z-[9000] text-[12px] md:text-[14px] font-poppins ">
              Making AI accessible: Affordable, end-to-end deployment unlocks
              ROI for small businesses with powerful AI solutions for their
              specific needs.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
