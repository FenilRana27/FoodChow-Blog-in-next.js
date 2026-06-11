"use client";

import Image from "next/image";
import { PageData } from "@/types";

interface Props {
  data?: PageData["eleventh"];
}

export default function EleventhHeroSection({ data }: Props) {
  if (!data) return null;

  /* ================= TEXT + IMAGE VARIANT (Limetray) ================= */
  if (data.variant === "textImage") {
    return (
      <section className="w-full bg-[#fff] py-12 md:py-16 px-4 font-['Poppins']">
        <div className="w-[80%] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

          <div className="w-full lg:w-1/2 space-y-5 text-left">
            <h2 className="font-bold text-[21px] sm:text-[21px] md:text-[21px] leading-relaxed text-gray-900">
              {data.title}
            </h2>

            {data.description && (
              <p className="font-bold text-[16px] sm:text-[16px] md:text-[16px] leading-relaxed text-gray-800">
                {data.description}
              </p>
            )}

            {data.points && (
              <p className="font-semibold text-[16px] sm:text-[16px] md:text-[16px] leading-relaxed text-gray-600 whitespace-pre-line">
                {data.points}
              </p>
            )}

            {data.footer && (
              <p className="font-semibold text-[16px] sm:text-[16px] md:text-[16px] leading-relaxed text-black whitespace-pre-line">
                {data.footer}
              </p>
            )}
          </div>

          {data.image && (
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
              <div className="relative rounded-[26px] overflow-hidden border-2 border-teal-400 w-full h-[220px] sm:h-[280px] md:h-[340px] lg:h-[380px]">
                <Image src={data.image} alt={data.imageAlt || ""} fill priority className="object-cover" />
              </div>
            </div>
          )}

        </div>
      </section>
    );
  }

  /* ================= PROS/CONS VARIANT ================= */
  return (
    <section className={`${data.bg || "bg-white"} pt-[100px] pb-[100px] font-['Poppins']`}>
      <div className="w-[80%] mx-auto">

        <div className="text-center mb-[70px]">
          <h1 className="font-bold text-[21px] text-black">{data.title}</h1>
          {data.subtitle && (
            <p className="font-bold text-[16px] text-gray-600 mt-[18px]">{data.subtitle}</p>
          )}
        </div>

        <div className="flex gap-[50px] max-[1100px]:flex-col">

          {/* PROS */}
          <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-lg">
            <div className="bg-[#079a00] px-[40px] py-[27px]">
              <h2 className="font-bold text-[21px] text-center text-white">{data.prosTitle}</h2>
            </div>
            <div className="relative bg-[#4caf50]/20 px-[40px] py-[50px] flex-1">
              <ul className="flex flex-col gap-[30px] font-bold text-[16px] text-black">
                {data.pros.map((item, index) => (
                  <li key={index} className="relative pl-[45px]">
                    <span className="absolute left-0 top-[4px] text-[21px] font-bold text-[#079a00]">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Image src="/green.png" alt="Puzzle" width={210} height={210} className="absolute -bottom-[10px] -right-[10px] opacity-20 brightness-50" />
            </div>
          </div>

          {/* CONS */}
          <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-lg">
            <div className="bg-[#d51e2c] px-[40px] py-[27px]">
              <h2 className="font-bold text-[21px] text-center text-white">{data.consTitle}</h2>
            </div>
            <div className="relative bg-[#c91c2c]/20 px-[40px] py-[50px] flex-1">
              <ul className="flex flex-col gap-[30px] font-bold text-[16px] text-[#a60010]">
                {data.cons.map((item, index) => (
                  <li key={index} className="relative pl-[45px]">
                    <span className="absolute left-0 top-[4px] text-[18px] font-bold text-[#a60010]">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Image src="/red.png" alt="Questions" width={210} height={210} className="absolute -bottom-[10px] -right-[10px] opacity-20 brightness-50" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}