"use client";

import { PageData } from "@/types";

interface Props {
  data?: PageData["sixteen"];
}

export default function SixteenHeroSection({ data }: Props) {
  if (!data) return null;

  return (
    <section className="w-full bg-[#CFEBE9] py-16 px-4">
      <div className="w-[80%] mx-auto text-center">

        <h2 className="font-['Poppins'] font-bold text-[23px] leading-relaxed text-black text-center">
          {data.title}
        </h2>
        <br />

        {data.subtitle && (
          <p className="font-['Poppins'] font-medium text-[21px] leading-relaxed text-gray-700">
            {data.subtitle}
          </p>
        )}
        <br />

        {data.description && (
          <p className="font-['Poppins'] font-bold text-[17px] leading-relaxed text-black whitespace-pre-line">
            {data.description}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14">

          {/* LEFT CARD */}
          <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
            <div className="bg-teal-600 text-white font-['Poppins'] font-bold text-[23px] text-center py-6">
              {data.leftTitle}
            </div>
            <div className="p-6 sm:p-8 text-left space-y-6">
              <ul className="space-y-4">
                {data.leftPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 font-['Poppins'] font-bold text-[19px] leading-relaxed text-black">
                    <span className="min-w-[28px] flex items-start justify-center text-[22px] leading-none">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.leftFooter && (
                <p className="font-['Poppins'] font-bold text-[17px] leading-relaxed text-black">{data.leftFooter}</p>
              )}
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="rounded-[28px] overflow-hidden bg-white shadow-md">
            <div className="bg-teal-600 text-white font-['Poppins'] font-bold text-[23px] text-center py-6">
              {data.rightTitle}
            </div>
            <div className="p-6 sm:p-8 text-left space-y-6">
              <ul className="space-y-4">
                {data.rightPoints.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 font-['Poppins'] font-bold text-[19px] leading-relaxed text-black">
                    <span className="min-w-[28px] flex items-start justify-center text-[22px] leading-none">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {data.rightFooter && (
                <p className="font-['Poppins'] font-bold text-[17px] leading-relaxed text-black">{data.rightFooter}</p>
              )}
            </div>
          </div>

        </div>

        <br />
        {data.footer && (
          <p className="font-['Poppins'] font-bold text-[17px] leading-relaxed text-gray-700 whitespace-pre-line">
            {data.footer}
          </p>
        )}
        <br />

      </div>
    </section>
  );
}