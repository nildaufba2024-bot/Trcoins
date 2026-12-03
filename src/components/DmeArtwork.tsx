"use client";

import { useEffect, useRef, useState } from "react";
import type { Dme } from "@/lib/catalog";

export function DmeArtwork({ dme, detail = false, priority = false }: { dme: Dme; detail?: boolean; priority?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setImageFailed(true);
  }, []);
  const assetBase = process.env.NEXT_PUBLIC_DME_ASSET_BASE_URL?.replace(/\/+$/, "");
  const assetUrl = (path: string) => assetBase && path.startsWith("/assets/dmes/") ? `${assetBase}${path}` : path;
  const avif = assetUrl(detail ? (dme.detail_image_avif ?? dme.card_image_avif) : dme.card_image_avif);
  const webp = detail ? (dme.detail_image_webp && assetUrl(dme.detail_image_webp)) : (dme.card_image_webp && assetUrl(dme.card_image_webp));
  const avifSet = !detail && dme.detail_image_avif && dme.image_width > 420
    ? `${avif} 400w, ${assetUrl(dme.detail_image_avif)} ${dme.image_width}w` : avif;
  const webpSet = !detail && dme.detail_image_webp && webp && dme.image_width > 420
    ? `${webp} 400w, ${assetUrl(dme.detail_image_webp)} ${dme.image_width}w` : webp;
  if (imageFailed) return <div className="dme-art-unavailable" role="img" aria-label={`Arte de ${dme.name} indisponível`}><span aria-hidden="true">✦</span><strong>{dme.name}</strong><small>Arte indisponível</small></div>;
  return <picture>
    <source srcSet={avifSet} sizes={detail ? undefined : "(max-width: 650px) 160px, (max-width: 950px) 230px, 360px"} type="image/avif" />
    {webpSet && <source srcSet={webpSet} sizes={detail ? undefined : "(max-width: 650px) 160px, (max-width: 950px) 230px, 360px"} type="image/webp" />}
    <img ref={imageRef} src={assetUrl(dme.local_image)} alt={`Arte original de ${dme.name}`} width={dme.image_width} height={dme.image_height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} onError={() => setImageFailed(true)} />
  </picture>;
}
