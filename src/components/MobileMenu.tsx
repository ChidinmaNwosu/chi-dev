// "use client";

// import { useState } from "react";
// import { FiMenu, FiX } from "react-icons/fi";
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// export default function MobileMenu() {
//   const [open, setOpen] = useState(false);
//   const pathname = usePathname();

//   const navLinks = [
//     { title: "Home", href: "/" },
//     { title: "About", href: "/about" },
//     { title: "Projects", href: "/projects" },
//     { title: "Tools", href: "/tools" },
//     { title: "Contact", href: "/contact" },
//   ];

//   return (
//     <div className="relative">
//       {/* Menu toggle button */}
//       <button
//         onClick={() => setOpen(!open)}
//         aria-label="Toggle mobile menu"
//         className="text-zinc-200 dark:text-zinc-700 focus:outline-none"
//       >
//         {open ? <FiX size={24} /> : <FiMenu size={24} />}
//       </button>

//       {/* Dropdown menu */}
//       {open && (
//         <ul className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 rounded-lg shadow-md py-2 z-50">
//           {navLinks.map(({ title, href }) => (
//             <li key={title}>
//               <Link
//                 href={href}
//                 className={`block px-4 py-2 text-zinc-700 dark:text-zinc-200 hover:text-amber-500 dark:hover:text-amber-500 ${
//                   pathname === href ? "font-semibold" : ""
//                 }`}
//                 onClick={() => setOpen(false)}
//               >
//                 {title}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Experience", href: "/experience" },
    { title: "Tools", href: "/tools" },
    { title: "Projects", href: "/projects" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <div className="relative">
      {/* Menu toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle mobile menu"
        className="focus:outline-none"
        style={{
          color: "var(--nav-text)",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--hover-text)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--nav-text)")}
      >
        {open ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Dropdown menu */}
      {open && (
        <ul
          className="absolute right-0 mt-2 w-48 rounded-lg shadow-md py-2 z-50"
          style={{
            backgroundColor: "var(--menu-bg)",
            border: "1px solid var(--border)",
          }}
        >
          {navLinks.map(({ title, href }) => (
            <li key={title}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2 transition-colors duration-150 ${
                  pathname === href ? "font-semibold" : ""
                }`}
                style={{
                  color: "var(--nav-text)",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "var(--hover-text)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "var(--nav-text)")
                }
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
