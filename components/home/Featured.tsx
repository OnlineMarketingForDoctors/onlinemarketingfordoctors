import type { HomeFeatured } from "@/lib/content";
import { Marquee } from "./Marquee";

export function Featured({ data }: { data: HomeFeatured }) {
  return (
    <section className="fx" aria-labelledby="fx-h">
      <h2 className="fx-h" id="fx-h">
        {data.heading}
      </h2>
      <Marquee logos={data.logos} label={data.heading} speed={70} plain />
    </section>
  );
}
