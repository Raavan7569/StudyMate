import Image from "next/image";
import Link from "next/link";
import { DynamicCopyright } from "./dynamic-copyright";

const navigation = [
  { label: "Home", href: "/" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Study modes", href: "#study-workspace" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="StudyMate home"
              className="inline-flex items-center"
            >
              <Image
                src="/studymate-logo.webp"
                alt="StudyMate"
                width={710}
                height={629}
                className="h-16 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Your AI personal professor — helping you understand concepts,
              remember what you learn, and prepare complete, exam-ready answers.
            </p>
          </div>

          <div className="lg:justify-self-end">
            <h2 className="text-sm font-semibold text-slate-950">
              Explore StudyMate
            </h2>

            <nav aria-label="Footer navigation" className="mt-5">
              <ul className="space-y-3">
                {navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-600 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6">
          <DynamicCopyright />
        </div>
      </div>
    </footer>
  );
}