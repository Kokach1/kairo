import React from "react";
import { ImageAsset } from "@/content/types";
import { CurtainMedia } from "@/components/motion/CurtainMedia";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

interface ParallaxMontageProps {
  primary: ImageAsset;
  secondary: ImageAsset;
  tertiary: ImageAsset;
}

/**
 * Form 1 Image Montage Drift (motion/03-parallax.md):
 * Primary frame with curtain reveal + two overlapping offset layers
 * scrubbed in opposite vertical directions on scroll.
 */
export function ParallaxMontage({
  primary,
  secondary,
  tertiary,
}: ParallaxMontageProps) {
  return (
    <div className="k-montage">
      <div className="k-montage__primary" data-parallax-pct="-6">
        <CurtainMedia className="k-split__aspect">
          <ResponsivePicture
            asset={primary}
            sizes="(min-width: 1024px) 38vw, 92vw"
            imgClassName="k-split__img"
          />
        </CurtainMedia>
      </div>

      <div className="k-montage__secondary" data-parallax-pct="8">
        <div className="k-montage__frame k-montage__frame--4x5">
          <ResponsivePicture
            asset={secondary}
            sizes="(min-width: 1024px) 18vw, 42vw"
            imgClassName="k-split__img"
          />
        </div>
      </div>

      <div className="k-montage__tertiary" data-parallax-pct="12">
        <div className="k-montage__frame k-montage__frame--3x2">
          <ResponsivePicture
            asset={tertiary}
            sizes="(min-width: 1024px) 22vw, 48vw"
            imgClassName="k-split__img"
          />
        </div>
      </div>
    </div>
  );
}
