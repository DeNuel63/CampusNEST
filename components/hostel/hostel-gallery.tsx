import Image from "next/image";
import type { HostelMedia } from "@/types";

type HostelGalleryProps = {
  media: HostelMedia[];
};

export function HostelGallery({ media }: HostelGalleryProps) {
  const images = media
    .filter((item) => item.mediaType === "image")
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const [cover, ...secondary] = images;

  return (
    <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
        {cover ? (
          <Image src={cover.url} alt={cover.alt} fill priority className="object-cover" />
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        {(secondary.length ? secondary : images).slice(0, 2).map((item) => (
          <div
            key={item.id}
            className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gray-100"
          >
            <Image src={item.url} alt={item.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
