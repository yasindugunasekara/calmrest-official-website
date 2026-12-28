import { useState } from "react";
import { imageUrl } from "../lib/images";
import type { Room } from "../types";

export default function RoomCardImage({ room, sizes = "(min-width: 768px) 50vw, 100vw", eager = false }: { room: Room; sizes?: string; eager?: boolean }) {
  const sources = [...new Set([...(room.images ?? []), room.image])]
    .filter((source) => source && !/placehold/i.test(source));

  return <CardPhoto key={JSON.stringify(sources)} sources={sources} name={room.name} sizes={sizes} eager={eager} />;
}

function CardPhoto({ sources, name, sizes, eager }: { sources: string[]; name: string; sizes: string; eager: boolean }) {
  const [index, setIndex] = useState(0);
  const source = sources[index];

  if (!source) {
    return <div className="flex h-full items-center justify-center bg-sand px-4 text-center text-stone-650">Room photo unavailable</div>;
  }
  return (
    <img
      key={source}
      src={imageUrl(source, 960)}
      srcSet={[480, 800, 1200].map((width) => `${imageUrl(source, width)} ${width}w`).join(", ")}
      sizes={sizes}
      alt={`${name} at Calm Rest`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setIndex(index + 1)}
      className="block h-full w-full object-cover"
    />
  );
}
