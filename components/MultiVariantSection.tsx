"use client";

import Image from "next/image";
import { PageData } from "@/types";

interface Props {
  data?: PageData["thirteen"];
}


export default function ThirteenHeroSection({ data }: Props) {
  if (!data) return null;

  /* ================= POSIST - IMAGE CARDS VARIANT ================= */
  if (data.variant === "imageCards") {
    const items = data.leftPoints.map((title, i) => ({
      title,
      description: data.rightPoints[i] || "",
      image: data.images?.[i] || "/da1.webp",
    }));

    return (
      <section className="w-full bg-[#d7e6e6] py-24 font-['Poppins']">
        <div className="w-[80%] mx-auto text-center">
          <div className="mb-12">
            <h2 className="font-bold text-[21px] text-black">{data.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {items.map((feature, index) => (
              <div key={index} className="bg-white shadow-sm rounded-lg overflow-hidden w-full max-w-[400px]">
                <div className="relative w-full h-64 bg-[#fff]">
                  <Image src={feature.image} alt={feature.title} fill className="object-cover rounded-t-lg" />
                </div>
                <div className="bg-gray-100 p-6 text-center h-full flex flex-col">
                  <h3 className="font-bold text-[16px] text-black min-h-[56px]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 font-medium text-[16px] text-gray-700">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ================= LIMETRAY - PROS/CONS GREEN+RED VARIANT ================= */
  if (data.variant === "proscons" && data.prosTitle) {
    return (
      <section className="bg-[#fff] pt-[15px] pb-[100px] font-['Poppins']">
        <div className="w-[80%] mx-auto">
          <div className="flex gap-[50px] max-[1100px]:flex-col">

            {/* GREEN - PROS */}
            <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-lg">
              <div className="bg-[#079a00] px-[40px] py-[28px]">
                <h2 className="font-bold text-[22px] text-center text-white">{data.prosTitle}</h2>
              </div>
              <div className="relative bg-[#4caf50]/20 px-[40px] py-[50px] flex-1">
                <ul className="flex flex-col gap-[30px] font-bold text-[18px] text-black">
                  {data.pros?.map((item, i) => (
                    <li key={i} className="relative pl-[45px]">
                      <span className="absolute left-0 top-[4px] text-[23px] font-bold text-[#079a00]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Image src="/green.png" alt="Puzzle" width={210} height={210} className="absolute -bottom-[10px] -right-[10px] opacity-20 brightness-50 max-[768px]:w-[140px] max-[768px]:h-[140px]" />
              </div>
            </div>

            {/* RED - CONS */}
            <div className="flex-1 rounded-[28px] overflow-hidden flex flex-col shadow-lg">
              <div className="bg-[#d51e2c] px-[40px] py-[27px]">
                <h2 className="font-bold text-[22px] text-center text-white">{data.consTitle}</h2>
              </div>
              <div className="relative bg-[#c91c2c]/20 px-[40px] py-[50px] flex-1">
                <ul className="flex flex-col gap-[30px] font-bold text-[18px] text-[#a60010]">
                  {data.cons?.map((item, i) => (
                    <li key={i} className="relative pl-[45px]">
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

  /* ================= DEFAULT - 2 TEAL CARDS (Vyapar & others) ================= */
  return (
    <section className={`w-full ${data.bg || "bg-white"} py-16 px-4`}>
      <div className="w-[80%] mx-auto text-center">

        <h2 className="font-['Poppins'] font-bold text-[21px] leading-relaxed text-black">
          {data.title}
        </h2>
        <br />

        {data.intro1 && <p className="font-['Poppins'] font-bold text-[16px] leading-relaxed text-black">{data.intro1}</p>}
        {data.intro2 && <p className="font-['Poppins'] font-bold text-[16px] leading-relaxed text-black">{data.intro2}</p>}
        <br />

        {data.highlight && (
          <p className="font-['Poppins'] font-bold text-[16px] leading-relaxed text-black whitespace-pre-line">{data.highlight}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">

          <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
            <div className="bg-teal-600 text-white font-bold text-[21px] text-center py-6">{data.leftTitle}</div>
            <div className="p-6 sm:p-8 text-left space-y-6">
              <ul className="space-y-4">
                {data.leftPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 font-bold text-[16px] text-black">
                    <span className="min-w-[28px] text-[22px]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.leftFooter && <p className="font-bold text-[16px] text-black">{data.leftFooter}</p>}
            </div>
          </div>

          <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
            <div className="bg-teal-600 text-white font-bold text-[21px] text-center py-6">{data.rightTitle}</div>
            <div className="p-6 sm:p-8 text-left space-y-6">
              <ul className="space-y-4">
                {data.rightPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 font-bold text-[16px] text-black">
                    <span className="min-w-[28px] text-[22px]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.rightFooter && <p className="font-bold text-[16px] text-black">{data.rightFooter}</p>}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}