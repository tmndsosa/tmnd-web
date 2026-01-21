"use client";

import Link from "next/link";
import Image from "next/image";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import logo from "@/public/logo.png";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/aisosa-oriakhi-344568239?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    icon: FaLinkedin,
  },
  {
    href: "https://www.instagram.com/themechanicnextdoor?igsh=em9uZHppNWdldWM5&utm_source=qr",
    icon: FaInstagram,
  },
  {
    href: "https://www.tiktok.com/@themechanicnextdoor?_r=1&_t=ZS-92V33LLKd8s",
    icon: FaTiktok,
  },
];

const Navbar = () => {
  return (
    <nav
      className={`border-b border-white/20 z-50 transition-all duration-300`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center">
            <Image src={logo} alt="logo" className="w-20 xs:w-24 md:w-28 " />
          </Link>

          <div className="flex items-center gap-2.5 2xs:gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-1 2xs:gap-2">
              {socialLinks.map((link) => (
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={link.href}
                  key={link.href}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/10 hover:bg-primary border border-white/20 hover:border-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <link.icon className="text-base 2xs:text-lg text-white" />
                </Link>
              ))}
            </div>
            <Link
              href="mailto:themechanicnextdoorsosa@gmail.com"
              className="px-3 2xs:px-4 md:px-5 py-2 2xs:py-2.5 md:py-3 bg-white text-primary font-semibold text-sm rounded-md text-center hover:scale-105 transition-all duration-300"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
