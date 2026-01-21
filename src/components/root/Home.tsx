"use client";

import { SectionWrapper } from "@/utils/hoc";
import { HiMail, HiPhone } from "react-icons/hi";
import appStore from "@/public/icons/app-store.png";
import googlePlay from "@/public/icons/google-play.png";
import Image from "next/image";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full py-20">
      <div className="container">
        <div className="flex flex-col w-full items-center justify-center gap-4">
          {/* Title */}
          <div className="flex flex-col items-center justify-center gap-1.5 text-center max-w-3xl">
            <h1 className="text-2xl 2xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white ">
              The Mechanic Next Door
            </h1>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              At The Next Door Mechanic, we specialize in providing high-quality
              vehicle maintenance and repair services with convenience and
              reliability. Our mission is to keep your car running smoothly by
              delivering expert services directly to your location.
            </p>
          </div>

          {/* Contact Tags */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-2">
            <a
              href="mailto:magaretaiso@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-primary/20 border border-white/20 hover:border-primary rounded-full text-xs 2xs:text-sm md:text-base text-gray-300 hover:text-white transition-all duration-300"
            >
              <HiMail className="w-4 h-4 " />
              <span>magaretaiso@gmail.com</span>
            </a>
            <a
              href="tel:+2349065063628"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-primary/20 border border-white/20 hover:border-primary rounded-full text-xs 2xs:text-sm md:text-base text-gray-300 hover:text-white transition-all duration-300"
            >
              <HiPhone className="w-4 h-4 " />
              <span>+234 906 506 3628</span>
            </a>
          </div>

          {/* App Store Badges */}
          <div className="flex flex-row items-center justify-center gap-2 2xs:gap-4 md:gap-6 mt-4">
            {/* Apple App Store Badge */}
            <div className="flex items-center justify-center px-4 2xs:px-6 py-3 2xs:py-3.5 bg-black/40 border border-white/10 rounded-sm backdrop-blur-sm hover:bg-black/60 transition-all duration-300 cursor-not-allowed ">
              <div className="flex items-center gap-2">
                <Image src={appStore} alt="app-store" className="w-7 2xs:w-8" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/90 leading-tight">
                    Coming Soon on
                  </span>
                  <span className="text-xs 2xs:text-sm font-semibold text-white leading-tight">
                    App Store
                  </span>
                </div>
              </div>
            </div>

            {/* Google Play Store Badge */}
            <div className="flex items-center justify-center px-4 2xs:px-6 py-3 2xs:py-3.5 bg-black/40 border border-white/10 rounded-sm backdrop-blur-sm hover:bg-black/60 transition-all duration-300 cursor-not-allowed">
              <div className="flex items-center gap-2">
                <Image
                  src={googlePlay}
                  alt="google-play"
                  className="w-7 2xs:w-8"
                />
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/90 leading-tight">
                    Coming Soon on
                  </span>
                  <span className="text-xs 2xs:text-sm font-semibold text-white leading-tight">
                    Google Play
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Home, "home");
