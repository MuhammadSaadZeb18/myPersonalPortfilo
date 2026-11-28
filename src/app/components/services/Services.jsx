"use client";
import React from "react";
import { motion } from "framer-motion";
import ContentIcon from "@/content/ContentIcon";
import { usePortfolio } from "@/content/PortfolioProvider";

const Services = () => {
  const { services: services, headings } = usePortfolio();
  return (
    <div
      id="services"
      className="Seccontainer scroll-mt-28 mt-20 mb-20 flex flex-col gap-16"
    >
      <h2 className="gradient">{headings.services}</h2>
      {/* Services Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="bg-zinc-800 border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-4 shadow-lg cursor-pointer"
          >
            <div className="text-5xl text-yellow-200"><ContentIcon name={service.icon} /></div>
            <h5 className="text-xl font-semibold text-white text-center">
              {service.title}
            </h5>
            <p className=" text-center">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
