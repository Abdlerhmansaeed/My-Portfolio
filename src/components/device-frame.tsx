import Image from "next/image";
import type { ReactNode } from "react";

interface DeviceFrameProps {
  /** Screenshot or screen asset shown inside the device. */
  src?: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  /** Custom screen content (used for logo-only apps where no screenshots exist). */
  children?: ReactNode;
  className?: string;
  screenClassName?: string;
  imageClassName?: string;
}

/**
 * Static, realistic smartphone frame for editorial compositions.
 * Scales proportionally with its container width.
 */
export function DeviceFrame({
  src,
  alt = "",
  priority = false,
  sizes = "(max-width: 640px) 45vw, 240px",
  children,
  className = "",
  screenClassName = "",
  imageClassName = "object-cover object-top",
}: DeviceFrameProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Hardware buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[2.2%] top-[19%] h-[6%] w-[1.2%] rounded-l-sm bg-[#2c3145]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.2%] top-[28%] h-[10%] w-[1.2%] rounded-l-sm bg-[#2c3145]"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[2.2%] top-[25%] h-[13%] w-[1.2%] rounded-r-sm bg-[#2c3145]"
      />

      {/* Metal rim + bezel */}
      <div
        className="relative h-full w-full bg-gradient-to-b from-[#3a4059] via-[#1b1f31] to-[#0d101b] p-[2.4%] shadow-[0_30px_60px_-25px_rgba(9,12,26,0.65),0_12px_24px_-12px_rgba(9,12,26,0.45)] ring-1 ring-white/10"
        style={{ borderRadius: "15% / 7%", aspectRatio: "9 / 19.2" }}
      >
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0f1220] ${screenClassName}`}
          style={{ borderRadius: "12.5% / 5.8%" }}
        >
          {children ??
            (src ? (
              <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes={sizes}
                className={imageClassName}
              />
            ) : null)}

          {/* Dynamic island */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[2.4%] z-20 h-[3.4%] w-[31%] -translate-x-1/2 rounded-full bg-black/95 ring-1 ring-white/5"
          />
        </div>
      </div>
    </div>
  );
}
