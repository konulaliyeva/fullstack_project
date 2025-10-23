"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import RedHearts from "@public/images/1.png";
import Judo from "@public/images/2.png";
import Azerpoct from "@public/images/3.png";
import Azintelecom from "@public/images/4.png";
import Azercell from "@public/images/5.png";
import Radiotezlik from "@public/images/6.png";
import Socar from "@public/images/7.png";
import BlueCaspian from "@public/images/8.png";
import IktLab from "@public/images/9.png";
import Aztelekom from "@public/images/10.png";

import { useTranslations } from "next-intl";

export default function SwiperComponent() {
  const images = [
    RedHearts,
    Judo,
    Azerpoct,
    Azintelecom,
    Azercell,
    Radiotezlik,
    Socar,
    BlueCaspian,
    IktLab,
    Aztelekom,
  ];
  const ts = useTranslations("ScrollSections");

  return (
    <Swiper
      id={ts("partners")}
      modules={[Autoplay, FreeMode, Mousewheel]}
      spaceBetween={0}
      slidesPerView={5}
      loop={true}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }}
      speed={4000}
      allowTouchMove={true}
      className="[&>.swiper-wrapper]:!ease-linear"
      breakpoints={{
        0: {
          slidesPerView: 1,
        },
        640: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 5,
        },
      }}
    >
      {images.map((src, index) => (
        <SwiperSlide key={index}>
          <div className="mt-48 mb-20 h-[100px] w-[182px] flex items-center justify-center">
            <Image
              src={src}
              alt={`Slide ${index + 1}`}
              width={182}
              height={100}
              style={{ objectFit: "contain", width: "100%", height: "100%" }}
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
