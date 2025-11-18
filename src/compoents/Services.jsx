import React from "react";
import assets from "../assets/assets";
import Title from "./Title";
import ServiecsCard from "./ServiecsCard";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae iusto ducimus necessitatibus reiciendis consequatur doloremque",
      icon: assets.ads_icon,
    },
    {
      title: "Content writing",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae iusto ducimus necessitatibus reiciendis consequatur doloremque",
      icon: assets.content_icon,
    },
    {
      title: "Content marketing",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae iusto ducimus necessitatibus reiciendis consequatur doloremque",
      icon: assets.marketing_icon,
    },
    {
      title: "Social media",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae iusto ducimus necessitatibus reiciendis consequatur doloremque",
      icon: assets.social_icon,
    },
  ];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      id="services"
      className="relative flex flex-col items-center gap-7 px-4
  sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-110 -left-70
        -z-1 dark:hidden"
      />
      <Title
        title="How can we help?"
        desc=" Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, ratione."
      />

      <div className="flex flex-col md:grid grid-cols-2 ">
        {servicesData.map((service, index) => (
          <ServiecsCard key={index} service={service} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
