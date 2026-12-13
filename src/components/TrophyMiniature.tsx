"use client";

import React, { useState } from "react";

const OFFICIAL_CUP_IMAGES: Record<string, string> = {
  t1: "/images/cups/nacionales.png",
  t2: "/images/cups/nacionales.png",
  t3: "/images/cups/libertadores.png",
  t4: "/images/cups/intercontinental.png",
  t5: "/images/cups/sudamericana.png",
  t6: "/images/cups/recopa.png",
  t7: "/images/cups/supercopa.png",
  t8: "/images/cups/master.png",
  t9: "/images/cups/leoz.svg",
  t10: "/images/cups/cofraternidad.png",
  t11: "/images/cups/honor.png",
  t12: "/images/cups/competencia.png",
};

export function TrophyMiniature({ titleId, alt }: { titleId: string; alt?: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = OFFICIAL_CUP_IMAGES[titleId];

  if (src && !imgFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt ?? "Trofeo"}
        onError={() => setImgFailed(true)}
        className="h-10 w-9 object-contain drop-shadow"
      />
    );
  }

  return (
    <svg viewBox="0 0 40 48" className="h-10 w-8 shrink-0 drop-shadow" aria-hidden="true">
      <path
        d="M11 8 H29 L26 24 C25 27 22 29 20 29 C18 29 15 27 14 24 Z"
        fill="#ffd147"
        stroke="#fff3c4"
        strokeWidth="1.2"
      />
      <rect x="18" y="29" width="4" height="6" fill="#e09f00" />
      <rect x="12" y="35" width="16" height="7" rx="1.5" fill="#003b7a" stroke="#ffd147" strokeWidth="1" />
    </svg>
  );
}
