import React from "react";
import { Timeline } from "@/components/ui/timeline";
import Image from "next/image";

export function TimelineDemo() {
  const data = [
    {
      title: "2023/24 – AltSchool Africa",
      content: (
        <div>
          <p className="mb-4 text-sm md:text-base font-normal">
            Completed a diploma in Frontend Engineering. Built several capstone
            projects and passed rigorous assessments in HTML, CSS, JavaScript,
            Typescript, Tailwind CSS, React, Vue, and NextJS.
          </p>
          <div className="grid grid-cols-1 gap-3 md:gap-4">
            <Image
              src="/alt-school.jpg"
              alt="AltSchool certification"
              className="h-full w-full rounded-lg object-cover shadow"
              width={300}
              height={300}
            />
            <Image
              src="/nastu.jpg"
              alt="AltSchool Nastu Project"
              className="h-full w-full rounded-lg object-cover shadow"
              width={300}
              height={300}
            />
          </div>
        </div>
      ),
    },
    {
      title: "2025 – Helping Newbies Grow(HNG)",
      content: (
        <>
          <div>
            <p className="mb-4 text-sm md:text-base font-normal">
              Built two(2) React/Next.js applications for the HNG 12 internship.
              Collaborated on GitHub, reviewed PRs, and worked in agile sprints.
            </p>
            <ul className="list-disc list-inside text-xs md:text-sm">
              <li>
                Developed and collaborated on an inventory application called
                Shopdesk that improves upon the process of excel process.
              </li>
              <li>
                Created reusable shadcn/ui components like modals and tabs
              </li>
              <li>
                Handled responsive design, custom colors, and cross-browser
                support
              </li>
            </ul>
          </div>
          <div className="flex">
            <Image
              src="/shop-desk.png"
              alt="Shopdesk-HNG 12 Internship"
              className="h-full w-full rounded-lg object-cover shadow mt-4"
              width={600}
              height={400}
            />
          </div>
        </>
      ),
    },
    {
      title: "2025 – Intercom Data Network(IDN)",
      content: (
        <div>
          <p className="mb-8 text-sm md:text-base font-normal">
            I got a job as a junior frontend developer at IDN. I am contributing
            and working on varying projects as a Frontend Developer, one of them
            being an innovation-based tool used to manage cohorts, courses,
            track lesson progress and attendance, generate lessons, log
            attendance and more. And a complimentary card generator tool that
            allows users fill in their card details into a form, select a design
            template, and generate a personalized card image for download.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/idn-website.png"
              alt="IDN Website redesign"
              className="h-full w-full rounded-lg object-cover shadow"
              width={300}
              height={200}
            />
            <Image
              src="/Cardify.png"
              alt="Complimentary Card Generator"
              className="h-full w-full rounded-lg object-cover shadow"
              width={300}
              height={200}
            />
          </div>
        </div>
      ),
    },
    {
      title: "2025 – Tech4Dev:Women Techsters Bootcamp",
      content: (
        <div>
          <p className="mb-8 text-sm md:text-base font-normal">
            I enrolled in a Product design bootcamp, it was a 12-week intensive
            program focused on teaching the fundamentals of product design,
            including user research, wireframing, prototyping, and user testing,
            which was done by Women Techsters. I gained hands-on experience
            working on real-world projects and collaborating with other
            designers and developers.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/certificate.png"
              alt="Product Design Certificate"
              className="h-full w-full rounded-lg object-cover shadow"
              width={300}
              height={200}
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
