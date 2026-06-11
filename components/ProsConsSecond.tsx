"use client";

import Image from "next/image";
import { PageData } from "@/types";

interface Props {
  data?: PageData["twelve"];
}

export default function TwelveHeroSection({ data }: Props) {
  if (!data) return null;

  return (
    <section className={`${data.bg || "bg-white"} pt-[50px] pb-[100px] font-['Poppins']`}>
      <div className="w-[80%] mx-auto">

        {data.title && (
          <div className="text-center mb-[50px]">
            <h1 className="font-bold text-[21px] text-black">
              {data.title}
            </h1>
          </div>
        )}

        <div className="flex gap-[50px] max-[1100px]:flex-col">

          {/* PROS */}
          <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-lg">
            <div className="bg-[#079a00] px-[40px] py-[28px]">
              <h2 className="font-bold text-[21px] text-center text-white">{data.prosTitle}</h2>
            </div>
            <div className="relative bg-[#4caf50]/20 px-[40px] py-[50px] flex-1">
              <ul className="flex flex-col gap-[30px] font-bold text-[18px] text-black">
                {data.pros.map((item, index) => (
                  <li key={index} className="relative pl-[45px]">
                    <span className="absolute left-0 top-[4px] text-[21px] font-bold text-[#079a00]">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Image src="/green.png" alt="Puzzle" width={210} height={210} className="absolute -bottom-[10px] -right-[10px] opacity-20 brightness-50 max-[768px]:w-[140px] max-[768px]:h-[140px]" />
            </div>
          </div>

          {/* CONSIDERATIONS */}
          <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-lg">
            <div className="bg-[#d51e2c] px-[40px] py-[27px]">
              <h2 className="font-bold text-[21px] text-center text-white">{data.consTitle}</h2>
            </div>
            <div className="relative bg-[#c91c2c]/20 px-[40px] py-[50px] flex-1">
              <ul className="flex flex-col gap-[30px] font-bold text-[16px] text-[#a60010]">
                {data.cons.map((item, index) => (
                  <li key={index} className="relative pl-[45px]">
                    <span className="absolute left-0 top-[4px] w-[30px] h-[30px] flex items-center justify-center text-[20px] font-bold text-[#a60010]">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Image src="/red.png" alt="Questions" width={210} height={210} className="absolute -bottom-[10px] -right-[10px] opacity-20 brightness-50 max-[768px]:w-[140px] max-[768px]:h-[140px]" />
            </div>
          </div>

        </div>
        <br />
      </div>
    </section>
  );
}