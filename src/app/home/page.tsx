// "use client";
// import React from "react";
// import { TypeAnimation } from "react-type-animation";
// import Image from "next/image";
// import Link from "next/link";

// export default function HomeContent() {
//   return (
//     <section className="w-full flex flex-col-reverse lg:flex-row justify-between items-center py-16 px-8 border border-white">
//       {/* Left - Text Content */}
//       <div className="flex flex-col justify-center lg:items-start border border-yellow-400 p-4 lg:p-8">
//         <div className="w-full lg:w-[65%] space-y-4 mb-10 lg:mb-14 text-center lg:text-left p-4 lg:lg-8 border border-white-10">
//           <h1 className="text-3xl lg:text-4xl font-bold">HI!</h1>
//           <h2 className="text-3xl lg:text-4xl font-bold">
//             I&apos;M{" "}
//             <span className="text-amber-500 uppercase tracking-wide text-4xl lg:text-6xl">
//               Nwosu Chidinma
//             </span>
//           </h2>
//           <TypeAnimation
//             sequence={[
//               "Currently a Junior Frontend Developer",
//               2000,
//               "Technical Writer",
//               2000,
//               "Aspiring Open Source Contributor",
//               2000,
//               "Design Enthusiast",
//               2000,
//             ]}
//             wrapper="span"
//             speed={50}
//             repeat={Infinity}
//             className="text-lg lg:text-xl font-medium pt-2 "
//           />
//         </div>
//         <div className="flex justify-center lg:justify-start items-center gap-2 border border-pink-400">
//           <Link
//             href="https://www.linkedin.com/in/chidinma-nwosu-484155236"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               src="/linkedin.svg"
//               alt="LinkedIn logo"
//               width={50}
//               height={50}
//               className="rounded-full w-10 lg:w-12 border p-1 border-amber-500 object-cover hover:scale-105 transition-transform duration-300"
//             />
//           </Link>
//           <Link
//             href="https://github.com/ChidinmaNwosu"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               src="/github.svg"
//               alt="Github logo"
//               width={50}
//               height={50}
//               className="rounded-full w-10 lg:w-12 border p-1 border-amber-500 object-cover hover:scale-105 transition-transform duration-300"
//             />
//           </Link>
//           <Link
//             href="https://medium.com/@chidinmaifynwosu"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               src="/medium.svg"
//               alt="Medium logo"
//               width={50}
//               height={50}
//               className="rounded-full border p-1 w-10 lg:w-12 border-amber-500 object-cover hover:scale-105 transition-transform duration-300"
//             />
//           </Link>
//         </div>
//       </div>
//       {/* Right - Image */}
//       <div className="w-full lg:w-[35%] mt-10 lg:mt-0 flex justify-center border border-green-300">
//         <Image
//           src="/home-pic-bg.png"
//           alt="Developer"
//           width={300}
//           height={300}
//           className="object-contain w-full h-96"
//         />
//       </div>
//     </section>
//   );
// }

"use client";

import React from "react";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";
import Link from "next/link";

export default function HomeContent() {
  return (
    <section className="w-full py-24 px-8">
      <div className="mx-auto max-w-6xl flex flex-col-reverse lg:flex-row items-center gap-16">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <h1 className="text-lg tracking-widest text-gray-500">HELLO, I’M</h1>

          <h2 className="text-4xl lg:text-6xl font-extrabold leading-tight">
            <span className="text-amber-500">Nwosu</span>{" "}
            <span className="text-adaptive">Chidinma</span>{" "}
            <span className="text-adaptive">Ifunanyachukwu</span>{" "}
          </h2>

          <TypeAnimation
            sequence={[
              "Junior Frontend Developer",
              2000,
              "Technical Writer",
              2000,
              "Open Source Enthusiast",
              2000,
              "Design Enthusiast",
              2000,
            ]}
            wrapper="p"
            speed={50}
            repeat={Infinity}
            className="text-lg text-gray-600"
          />

          {/* Social Links */}
          <div className="flex justify-center lg:justify-start gap-4 pt-4">
            {[
              {
                href: "https://www.linkedin.com/in/chidinma-nwosu-484155236",
                icon: "/linkedin.svg",
              },
              { href: "https://github.com/ChidinmaNwosu", icon: "/github.svg" },
              {
                href: "https://medium.com/@chidinmaifynwosu",
                icon: "/medium.svg",
              },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-amber-500/50 p-2 hover:bg-amber-500/10 transition"
              >
                <Image src={item.icon} alt="social" width={28} height={28} />
              </Link>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full overflow-hidden bg-gradient-to-br from-amber-500/40 to-transparent">
            <Image
              src="/home-pic-bg.png"
              alt="Developer illustration"
              fill
              className="object-contain p-6"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
