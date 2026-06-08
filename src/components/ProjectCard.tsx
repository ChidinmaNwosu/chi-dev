"use client";

import React, { useEffect, useState } from "react";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Image from "next/image";

const projects = [
  {
    title: "Shopdesk",
    description:
      "A retail management platform for stock tracking and inventory control.",
    image: "/shop-desk.png",
    liveLink: "https://shopdesk.vercel.app",
    githubLink: "https://github.com/ChidinmaNwosu/shopdesk-fe",
  },
  {
    title: "CCG-Complementary Card Generator",
    description: "Generate complementary cards for Intercom Data Network(IDN).",
    image: "/Cardify.png",
    liveLink: "https://complimentary-card-generator-psi.vercel.app/",
    githubLink: "https://github.com/username/ccg",
  },
  {
    title: "IDN Website redesign",
    description:
      "A website redesign for Intercom Data Network(IDN) showcasing their services and solutions.",
    image: "/idn-website.png",
    liveLink: "https://idn-website-nu.vercel.app/",
    githubLink: "https://github.com/idnng/idn-website",
  },
  {
    title: "Stock Tracking App ",
    description:
      "A stock tracking application for stocks using software design pattern.",
    image: "/stock-tracker.png",
    liveLink: "https://stock-dashboard-steel.vercel.app/",
    githubLink: "https://github.com/chidinmaNwosu/stock-dashboard",
  },
  {
    title: "Carefinder",
    description:
      "A healthcare platform connecting patients with nearby clinics and hospitals.",
    image: "/carefinder.png",
    liveLink: "https://carefinder-alt-ec5v.vercel.app/",
    githubLink: "https://github.com/ChidinmaNwosu/carefinder-alt",
  },
];

const SkeletonHeader = () => (
  <div className="w-full h-40 bg-gray-200 rounded-xl animate-pulse" />
);

export function ProjectsGrid() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl lg:text-4xl font-bold text-center text-amber-500 mb-10">
        My Projects
      </h2>

      <BentoGrid className="max-w-7xl mx-auto">
        {(loading ? new Array(3).fill(null) : projects).map((project, i) => (
          <BentoGridItem
            key={i}
            title={loading ? "Loading..." : project.title}
            description={
              loading
                ? "Please wait while we fetch the project."
                : project.description
            }
            header={
              loading ? (
                <SkeletonHeader />
              ) : (
                <div className="relative w-full h-40 rounded-xl overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )
            }
            className={i % 3 === 0 ? "md:col-span-2" : ""}
            icon={
              !loading && (
                <div className="flex gap-2 mt-2">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="flex items-center gap-1">
                      <FaExternalLinkAlt size={14} /> Live Demo
                    </button>
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="flex items-center gap-1">
                      <FaGithub size={14} /> View Code
                    </button>
                  </a>
                </div>
              )
            }
          />
        ))}
      </BentoGrid>
    </section>
  );
}
