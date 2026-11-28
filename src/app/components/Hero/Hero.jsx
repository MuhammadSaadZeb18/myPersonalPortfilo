"use client";
import React from "react";
import { usePortfolio } from "@/content/PortfolioProvider";
import Image from "next/image";
import aut2 from "../../assets/author.png";
import { HiArrowDownOnSquare } from "react-icons/hi2";
import Button from "../ui/Button";
import SocialLinks from "@/content/SocialLinks";
import { motion } from "framer-motion";

const Hero = () => {
  const { hero, settings } = usePortfolio();
  return (
    <div className="Seccontainer flex flex-col md:flex-row items-center mb-10! mt-40! justify-center gap-16 md:gap-10 overflow-hidden ">
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <h1 className="gradient">{hero.title}</h1>

        <p>{hero.description}</p>

        <div className="flex gap-4 items-center">
          <a href={settings.resumeUrl} download>
            <Button
              icon={
                <HiArrowDownOnSquare
                  className="text-white font-bold"
                  size={16}
                />
              }
            >
              {settings.resumeLabel}
            </Button>
          </a>

          <div className="flex flex-col gap-4">
            <div className="flex gap-5">
              <SocialLinks />

            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (IMAGE) */}
      <div className="w-full md:w-1/2 flex items-center justify-start md:justify-end">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0], // floating loop
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          }}
          whileHover={{
            scale: 1.03,
            rotate: 1,
          }}
        >
          <Image
            src={hero.imageUrl || aut2}
            width={hero.imageWidth || 1000}
            height={hero.imageHeight || 1200}
            alt={hero.imageAlt}
            className="rounded-xl sm:h-[500px] w-full object-contain sm:w-auto"
            priority
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
