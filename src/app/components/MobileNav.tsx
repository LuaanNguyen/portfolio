"use client";

import SocialLinks from "./SocialLinks";
import { LuNewspaper, LuFileSearch } from "react-icons/lu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TrackedLink } from "./analytics/TrackedLink";

interface MobileNavProps {
  handleMobile: () => void;
}

export default function MobileNav({ handleMobile }: MobileNavProps) {
  const pathname = usePathname();
  const isOnBlogPage = pathname?.startsWith("/blog");

  const links = [
    {
      section: "Introduction",
      href: isOnBlogPage ? "/#profile" : "#profile",
    },
    {
      section: "Experience",
      href: isOnBlogPage ? "/#experience" : "#experience",
    },
    { section: "Projects", href: isOnBlogPage ? "/#project" : "#project" },
    {
      section: "Favorite Reads",
      href: isOnBlogPage ? "/#favorite-reads" : "#favorite-reads",
    },
    {
      section: "Contributions",
      href: isOnBlogPage ? "/#contribution" : "#contribution",
    },
  ];

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className="bg-spotify-light-dark flex flex-col text-left sm:hidden overflow-hidden animate-in slide-in-from-top-2 duration-300 ease-out"
    >
      {/* Portfolio Sections */}
      <ul>
        {links.map((link, index) => (
          <li
            key={link.section}
            className="rounded-lg animate-in slide-in-from-left-2 active:bg-spotify-green/10"
            style={{
              animationDelay: `${(index + 1) * 100}ms`,
              animationFillMode: "both",
            }}
          >
            <Link
              href={link.href}
              className="block p-4 text-spotify-white text-lg font-semibold active:text-spotify-green"
              onClick={handleMobile}
            >
              {link.section}
            </Link>
          </li>
        ))}

        <li
          className="rounded-lg animate-in slide-in-from-left-2 border-spotify-green/10 active:bg-spotify-green/10"
          style={{
            animationDelay: "0ms",
            animationFillMode: "both",
          }}
        >
          <TrackedLink
            href="/blog"
            className="flex items-center space-x-3 p-4 text-spotify-white text-lg font-semibold active:text-spotify-green"
            onClick={handleMobile}
            aria-label="View blog posts"
            analyticsEvent="blog_open"
            analyticsData={{ source: "mobile_navigation" }}
          >
            <LuNewspaper className="text-xl" aria-hidden="true" />
            <span>Blog</span>
          </TrackedLink>
        </li>
        {/* <li
          className="rounded-lg animate-in slide-in-from-left-2 border-spotify-green/10 active:bg-spotify-green/10"
          style={{
            animationDelay: "0ms",
            animationFillMode: "both",
          }}
        >
          <Link
            href="/resume-review"
            className="flex items-center space-x-3 p-4 text-spotify-white text-lg font-semibold active:text-spotify-green"
            onClick={handleMobile}
            aria-label="Book a resume review session"
          >
            <LuFileSearch className="text-xl" aria-hidden="true" />
            <span>Resume Review</span>
          </Link>
        </li> */}
      </ul>

      {/* Social Links and Resume */}
      <div
        className="flex flex-row gap-5 p-3 items-center justify-center animate-in slide-in-from-bottom-2  border-spotify-green/10"
        style={{
          animationDelay: `${(links.length + 1) * 100}ms`,
          animationFillMode: "both",
        }}
      >
        <SocialLinks />
      </div>
    </nav>
  );
}
