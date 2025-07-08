"use client";
import { usePath } from "@/core/hooks/usePath";
import { cn } from "@/core/utils/cn";
import React, { PropsWithChildren, useEffect, useState } from "react";

const HeaderWrapper = ({
  children,
}: PropsWithChildren & { homePath?: boolean }) => {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePath();
  const isHomePage = pathname.path === "/";

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = 100;

      setScrolled(scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, isHomePage]);

  const isCustomHeader = !isHomePage && !scrolled;

  return (
    <header
      data-home={isHomePage}
      data-submitted={scrolled}
      data-custom={isCustomHeader}
      className={cn(
        "fixed max-desktop:-top-1 top-3 left-0 right-0 z-50 group duration-500 ease-in-out text-black px-4 py-4",
        "w-full max-w-[95%] max-desktop:max-w-[100%]",
        "mx-auto",
        scrolled && "bg-white shadow-2xl min-desktop:rounded-[40px]"
      )}
    >
      {children}
    </header>
  );
};

export default HeaderWrapper;
