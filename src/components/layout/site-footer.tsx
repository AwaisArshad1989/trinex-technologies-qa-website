import Link from "next/link";
import { siteConfig } from "@/content/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="font-bold text-white">TRINEX TECHNOLOGIES</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Specialist QA engineering, software testing and test automation services.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <p className="text-sm font-semibold text-white">Website</p>
          <ul className="mt-3 space-y-2">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link className="text-sm hover:text-cyan-300" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-white">Enquiries</p>
          <a
            className="mt-3 inline-block text-sm hover:text-cyan-300"
            href={`mailto:${siteConfig.businessEmail}`}
          >
            {siteConfig.businessEmail}
          </a>
          <p className="mt-3 text-xs text-slate-500">
            Placeholder address - replace after owner confirmation.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Trinex Technologies. All rights reserved.</p>
          <Link className="hover:text-cyan-300" href="/privacy">Privacy Notice</Link>
        </div>
      </div>
    </footer>
  );
}
