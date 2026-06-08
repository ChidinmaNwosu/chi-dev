import ContactForm from "@/components/ContactForm";
import { MdEmail } from "react-icons/md";

export default function ContactUs() {
  return (
    <section className="w-full px-6 lg:px-8 py-24">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
            <span className="bg-amber-500 rounded-lg text-white px-2">
              Contact
            </span>{" "}
            <span className="text-adaptive">me</span>
          </h1>

          <p className="text-base leading-relaxed max-w-md text-gray-500">
            I&apos;d love to hear from you. Fill out the form and I&apos;ll get
            back to you as soon as possible or send a mail directly.
          </p>

          <div className="w-full max-w-xs rounded-2xl border border-amber-50 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-3 text-theme">
              <MdEmail className="text-amber-500 text-lg" />
              <a
                href="mailto:chidinmaifynwosu@gmail.com"
                className="text-sm lg:text-base break-all hover:underline hover:text-amber-500 transition"
              >
                chidinmaifynwosu@gmail.com
              </a>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
