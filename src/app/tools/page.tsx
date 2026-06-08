"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiVuedotjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiGithub,
} from "react-icons/si";

const tools = [
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "CSS", icon: <SiCss3 /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Vue.js", icon: <SiVuedotjs /> },
  { name: "React.js", icon: <SiReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Git/GitHub", icon: <SiGithub /> },
];

const duplicatedTools = [...tools, ...tools];

function Tools() {
  return (
    <section className="px-6 py-16 transition-colors duration-500 mx-0 md:mx-12 ">
      <h2 className="text-3xl lg:text-4xl font-bold text-center text-amber-500 mb-16">
        My Tools
      </h2>

      <div className="overflow-hidden relative">
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
        >
          {duplicatedTools.map((tool, index) => (
            <div
              key={`${tool.name}-${index}`}
              // className="w-32 h-32 lg:w-40 lg:h-40 flex-shrink-0 rounded-xl bg-amber-300 shadow-xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-105 "
              className="w-32 h-32 lg:w-40 lg:h-40 flex-shrink-0 rounded-xl bg-[#F59E0B] hover:bg[#FBBF24] shadow-xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-105 "
            >
              <div className="text-6xl lg:text-7xl mb-2">{tool.icon}</div>
              <p className="text-base lg:text-lg font-semibold ">{tool.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Tools;
