"use client";

import React, { useState } from "react";

const REAL_TROPHY_IMAGES: Record<string, string> = {
  t1: "https://commons.wikimedia.org/wiki/Special:FilePath/Trofeo_Primera_Division_Argentina.png",
  t2: "https://commons.wikimedia.org/wiki/Special:FilePath/CopaArgentina2022-.png",
  t3: "https://commons.wikimedia.org/wiki/Special:FilePath/Trof%C3%A9u_Copa_Libertadores_2019.jpg",
  t4: "https://commons.wikimedia.org/wiki/Special:FilePath/Ta%C3%A7aintercontinentalfcporto.jpg",
  t5: "https://commons.wikimedia.org/wiki/Special:FilePath/Ta%C3%A7a_da_Copa_Sul-Americana_de_2016.jpg",
  t6: "https://commons.wikimedia.org/wiki/Special:FilePath/Recopa_Sudamericana.png",
  t7: "https://commons.wikimedia.org/wiki/Special:FilePath/Trofeo_Copa_Intercontinental_1960-2004.png",
};

export function TrophyMiniature({ titleId, alt }: { titleId: string; alt?: string }) {
  const [imgFailed, setImgFailed] = useState(false);
  const realSrc = REAL_TROPHY_IMAGES[titleId];

  if (realSrc && !imgFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={realSrc}
        alt={alt ?? "Trofeo"}
        onError={() => setImgFailed(true)}
        className="h-12 w-10 rounded-lg object-cover drop-shadow"
      />
    );
  }

  return (
    <svg viewBox="0 0 40 48" className="h-11 w-9 shrink-0 drop-shadow" aria-hidden="true">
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
