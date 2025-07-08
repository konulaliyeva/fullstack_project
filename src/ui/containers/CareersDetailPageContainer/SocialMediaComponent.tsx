'use client';
import { ButtonVariantsEnum } from '@/data/enum/button_variants.enum'
import Button from '@/ui/shared/Button'
import React from 'react'
import { FbSVG, InstaSVG, TgSVG } from "@public/vectors";

const SocialMediaComponent = () => {
      const socialMediaIcons = [
    {
      id:1,
      icon:  <FbSVG />
    },
    {
    id:2,
    icon:<InstaSVG />
    },
    {
    id:3,
    icon: <TgSVG />
    }
  ];
  return (
         <div className="flex gap-2 max-laptop:justify-start justify-center">
              {socialMediaIcons.map((item) => (
                <Button
                  key={item.id}
                  variant={ButtonVariantsEnum.FILLED}
                  className="rounded-full p-4"
                >
                  {item.icon}
                </Button>
              ))}
            </div>
  )
}

export default SocialMediaComponent