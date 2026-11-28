"use client";
import React from "react";
import { usePortfolio } from "@/content/PortfolioProvider";
import { motion } from "framer-motion";
import SocialLinks from "@/content/SocialLinks";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import Button from "../ui/Button";
import { HiArrowDownOnSquare } from "react-icons/hi2";

const Footer = () => {
  const { settings, footer } = usePortfolio();
  return (
    <footer
      id="contact"
      className="Seccontainer scroll-mt-28 mt-20 mb-20 flex flex-col gap-16"
    >
      {/* Header */}
      <motion.h2
        className="text-4xl font-bold text-white "
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {footer.heading}
      </motion.h2>

      {/* Footer Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Column 1: Intro + Resume */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-300">
            {footer.greeting}{" "}
            <span className="text-yellow-200 font-medium">
              {settings.email}
            </span>
            <br />{footer.intro}
          </p>

          {/* {settings.resumeLabel} */}
          <a href={settings.resumeUrl} download>
            <Button
              icon={
                <HiArrowDownOnSquare
                  className="text-white font-bold"
                  size={16}
                />
              }
            >
              Download Resume
            </Button>
          </a>
        </motion.div>

        {/* Column 2: Contact Details */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h6 className="">{footer.contactHeading}</h6>
          <div className="flex items-center gap-3">
            <MdEmail size={26} className="text-yellow-200" />
            <p className="text-gray-300">{settings.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <MdPhone size={26} className="text-yellow-200" />
            <p className="text-gray-300">{settings.phone}</p>
          </div>
          <div className="flex items-center gap-3">
            <MdLocationOn size={26} className="text-yellow-200" />
            <p className="text-gray-300">{footer.location}</p>
          </div>
        </motion.div>

        {/* Column 3: Social Links */}
        <motion.div
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h6 className="">{footer.socialHeading}</h6>
          <div className="flex gap-5">
            <SocialLinks />

          </div>
        </motion.div>
      </div>

      {/* Footer Bottom */}
      <motion.p
        className="text-gray-500 text-center mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        &copy; {new Date().getFullYear()} {settings.name}. {footer.copyright}
      </motion.p>
    </footer>
  );
};

export default Footer;
