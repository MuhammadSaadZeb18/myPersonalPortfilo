"use client";
import React from "react";
import { usePortfolio } from "@/content/PortfolioProvider";
import { motion } from "framer-motion";
import Image from "next/image";

const Experience = () => {
  const { experience: experienceData, headings } = usePortfolio();
  return (
    <div
      id="experience"
      className="Seccontainer scroll-mt-28 mt-20 mb-20 flex flex-col gap-16"
    >
      <h2 className="gradient">{headings.experience}</h2>

      <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-8">
        {experienceData.map((item, i) => (
          <motion.div
            key={`${item.role}-${item.company}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="bg-zinc-800 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-lg hover:border-yellow-200/40 transition-colors"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                <div className="flex flex-col gap-1">
                  <h5 className="text-white text-xl font-bold">{item.role}</h5>
                  <p className="text-yellow-200 font-semibold text-[17px]">
                    {item.company}
                  </p>
                </div>
                {item.logo && (
                  <div className="shrink-0   px-3 py-2 flex items-center justify-center h-[100px] max-w-[150px]">
                    <Image
                      src={item.logo}
                      width={150}
                      height={100}
                      alt={`${item.company} logo`}
                      className="object-contain h-full w-auto max-h-[100px]"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap justify-between items-center text-stone-300 text-base gap-2 mt-1">
                <span className="italic text-stone-400">{item.location}</span>
                <span className="text-yellow-200/90 font-medium bg-zinc-900/60 px-2.5 py-0.5 rounded-md border border-white/5">
                  {item.duration}
                </span>
              </div>
            </div>

            <ul className="list-disc pl-5 flex flex-col gap-2.5 mt-2">
              {(item.points || []).map((point) => (
                <li
                  key={point}
                  className="text-stone-300 text-[14px] sm:text-[15px] leading-relaxed"
                >
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Experience;


