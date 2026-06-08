"use client";

import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="px-6 lg:px-8 py-20">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:justify-between gap-16 lg:gap-12">
        {/* Image */}
        <div className="relative flex-shrink-0">
          <div className="absolute inset-0 rounded-2xl bg-amber-500/10 blur-xl"></div>
          <Image
            src="/chidinma-nwosu.JPG"
            alt="Chidinma Nwosu"
            width={320}
            height={420}
            className="relative rounded-2xl object-cover shadow-xl"
          />
        </div>

        {/* Text */}
        <div className="max-w-xl text-center lg:text-left space-y-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-amber-500">
            About Me
          </h2>

          <p className="text-base lg:text-lg leading-relaxed text-gray-500">
            Hi! I&apos;m{" "}
            <span className="font-semibold text-adaptive">Chidinma</span>, a
            frontend developer. When I&apos;m not coding, you can find me
            watching movies of every genre and language, enjoying anime, reading
            manga, or diving into novels. I&apos;ve been especially captivated
            by African literature.
          </p>

          <p className="text-base lg:text-lg leading-relaxed text-gray-500">
            My journey into tech started from scratch. I knew nothing about the
            technical field, but now I&apos;ve learned HTML, CSS, JavaScript,
            and how to work with APIs. I love seeing small ideas and blank pages
            evolve into engaging, interactive user interfaces. Watching
            something grow from bare HTML to a dynamic experience truly excites
            me.
          </p>
        </div>
      </div>
    </section>
  );
}
