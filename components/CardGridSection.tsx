"use client";

import Image from "next/image";
import { PageData } from "@/types";

interface Props {
  data?: PageData["tenth"];
}

export default function TenthHero({ data }: Props) {
  if (!data) return null;

  return (
    <section
      className="w-full py-24 font-['Poppins']"
      style={{ backgroundColor: data.bg || "#ffffff" }}
    >
      <div className="w-[80%] mx-auto text-center">

        <div className="mb-12">
          <h2 className="font-bold text-[21px] text-black">
            {data.title}
          </h2>
          {data.subtitle && (
            <p className="mt-4 font-medium text-[16px] text-gray-900 max-w-3xl mx-auto">
              {data.subtitle}
            </p>
          )}
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 ${data.columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-8 justify-items-center`}>
          {data.features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white shadow-sm rounded-lg overflow-hidden ${data.columns === 3 ? "max-w-[400px]" : "max-w-[300px]"} w-full`}
            >
              <div className="relative w-full h-64 bg-[#fff]">
                <Image src={feature.image} alt={feature.title} fill className="object-cover rounded-t-lg" />
              </div>
              <div className="bg-gray-100 p-6 text-center h-full flex flex-col">
                <h3 className="font-bold text-[16px] text-black min-h-[50px] flex items-start justify-center text-center">
                  {feature.title}
                </h3>

                <p className="mt-3 font-semibold text-[16px] text-gray-700">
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