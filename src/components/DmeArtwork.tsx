import type { Dme } from "@/lib/catalog";

export function DmeArtwork({ dme, detail = false, priority = false }: { dme: Dme; detail?: boolean; priority?: boolean }) {
  const avif = detail ? (dme.detail_image_avif ?? dme.card_image_avif) : dme.card_image_avif;
  const webp = detail ? dme.detail_image_webp : dme.card_image_webp;
  const avifSet = !detail && dme.detail_image_avif && dme.image_width > 420
    ? `${avif} 400w, ${dme.detail_image_avif} ${dme.image_width}w` : avif;
  const webpSet = !detail && dme.detail_image_webp && webp && dme.image_width > 420
    ? `${webp} 400w, ${dme.detail_image_webp} ${dme.image_width}w` : webp;
  return <picture>
    <source srcSet={avifSet} sizes={detail ? undefined : "(max-width: 650px) 160px, (max-width: 950px) 230px, 280px"} type="image/avif" />
    {webpSet && <source srcSet={webpSet} sizes={detail ? undefined : "(max-width: 650px) 160px, (max-width: 950px) 230px, 280px"} type="image/webp" />}
    <img src={dme.local_image} alt={`Arte original de ${dme.name}`} width={dme.image_width} height={dme.image_height} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
  </picture>;
}
