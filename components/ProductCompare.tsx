"use client"

import Image from "next/image"
import { PageData } from "@/types"

interface Props {
  data?: PageData["second"]
}

export default function SecondHeroSection({ data }: Props) {
  if (!data) return null

  return (
    <section className="w-full bg-[#CFEBE9] py-16 px-4">
      <div className="w-[80%] mx-auto text-center">

        <h2
          className="font-['Unbounded'] font-extrabold text-[23px] text-black"
          dangerouslySetInnerHTML={{ __html: data.title }}
        />

         {data.subtitle && (
          <h3
            className="font-['Unbounded'] font-bold text-[16px] text-black mt-4 whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: data.subtitle }}
          />
        )}

        {data.description && (
          <p
            className="mt-8 font-['Poppins'] font-bold text-[16px] text-black max-w-full mx-auto text-center"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />
        )}

        {(data.image1 || data.image2) && (
          <div className="mt-16 bg-[#f1f1f1] rounded-[30px] py-12 px-6 shadow-sm">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12">

              {data.image1 && (
                <div className="flex-1 flex justify-center">
                  <Image
                    src={data.image1}
                    alt={data.image1Alt || ""}
                    width={420}
                    height={380}
                    className="object-contain w-full max-w-[420px] h-auto rounded-[20px]"
                  />
                </div>
              )}

              {data.image1 && data.image2 && (
                <div className="text-[60px] font-bold text-red-600">VS</div>
              )}

              {data.image2 && (
                <div className="flex-1 flex justify-center">
                  <Image
                    src={data.image2}
                    alt={data.image2Alt || ""}
                    width={480}
                    height={400}
                    className="object-contain w-full max-w-[480px] h-auto rounded-[20px]"
                  />
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  )
}
