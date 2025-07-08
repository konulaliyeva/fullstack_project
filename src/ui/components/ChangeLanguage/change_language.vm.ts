"use client"
import { useClickOutside } from "@/core/hooks/useClickOutside";
import { useRef, useState } from "react";
import { routing } from "@/i18n/routing";
import { usePath } from "@/core/hooks/usePath";
import { useLocale } from "next-intl";

export const ChangeLanguageVM = () => {
  const lang = useLocale()
  const pathname = usePath();
  const collapse = useRef<HTMLDivElement | null>(null);
  console.log('pathname', pathname)
  const [isOpen, setIsOpen] = useState(false);
  const [indicatorStyle] = useState({});

  useClickOutside(collapse.current, () => setIsOpen(false));




  return {
    collapse,
    isOpen,
    setIsOpen,
    lang,
    pathname,
    locales:routing.locales,
    indicatorStyle,
  };
};
