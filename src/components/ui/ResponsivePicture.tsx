import React from "react";
import { ImageAsset } from "@/content/types";

interface ResponsivePictureProps {
  asset: ImageAsset;
  mobileAsset?: ImageAsset;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Serves AVIF -> WebP -> JPEG with explicit dimensions and zero layout shift.
 * Hero images use priority=true (eager, fetchPriority="high"); below-fold images lazy load.
 */
export function ResponsivePicture({
  asset,
  mobileAsset,
  priority = false,
  sizes = "100vw",
  className = "",
  imgClassName = "",
}: ResponsivePictureProps) {
  const widths =
    asset.ratio === "4:5"
      ? [375, 750, 1200]
      : asset.width >= 2000
        ? [480, 960, 1440, 2400]
        : [480, 960, 1440];

  const makeSrcSet = (base: string, ext: string, ws: number[]) =>
    ws.map((w) => `${base}-${w}.${ext} ${w}w`).join(", ");

  const mobileWidths =
    mobileAsset?.ratio === "9:16"
      ? [480, 750, 1080]
      : mobileAsset?.ratio === "4:5"
        ? [375, 750, 1080]
        : [480, 960];

  return (
    <picture className={className}>
      {mobileAsset ? (
        <>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet={makeSrcSet(mobileAsset.basePath, "avif", mobileWidths)}
            sizes="100vw"
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet={makeSrcSet(mobileAsset.basePath, "webp", mobileWidths)}
            sizes="100vw"
          />
          <source
            media="(max-width: 767px)"
            type="image/jpeg"
            srcSet={makeSrcSet(mobileAsset.basePath, "jpg", mobileWidths)}
            sizes="100vw"
          />
        </>
      ) : null}

      <source
        type="image/avif"
        srcSet={makeSrcSet(asset.basePath, "avif", widths)}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={makeSrcSet(asset.basePath, "webp", widths)}
        sizes={sizes}
      />
      <img
        src={`${asset.basePath}-${widths[widths.length - 1]}.jpg`}
        srcSet={makeSrcSet(asset.basePath, "jpg", widths)}
        sizes={sizes}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={imgClassName}
        style={
          asset.objectPosition
            ? { objectPosition: asset.objectPosition }
            : undefined
        }
      />
    </picture>
  );
}
