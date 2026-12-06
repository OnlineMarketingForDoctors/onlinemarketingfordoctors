import { WorldHero } from "@/components/home/WorldHero";
import { getHomeHero, getSiteSettings } from "@/lib/content";

export default async function HomePage() {
  const [hero, settings] = await Promise.all([getHomeHero(), getSiteSettings()]);
  return (
    <>
      <WorldHero hero={hero} settings={settings} />
      {/* "Learn more" lands here until the next section is built */}
      <div id="more" />
    </>
  );
}
