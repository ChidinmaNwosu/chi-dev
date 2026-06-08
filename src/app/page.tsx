import * as React from "react";
import HomeContent from "@/app/home/page";
import About from "@/app/about/page";
import Experience from "@/app/experience/page";
import Tools from "@/app/tools/page";
import Projects from "@/app/projects/page";
import ContactUs from "./contact/page";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HomeContent />
      <About />
      <Experience />
      <Tools />
      <Projects />
      <ContactUs />
    </div>
  );
}
