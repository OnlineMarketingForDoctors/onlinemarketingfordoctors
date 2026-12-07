import { getHomeHero, getHomePage, getSiteSettings } from "@/lib/content";
import { Faq } from "@/components/home/Faq";
import { Featured } from "@/components/home/Featured";
import { Founders } from "@/components/home/Founders";
import { Framework } from "@/components/home/Framework";
import { GlobalReach } from "@/components/home/GlobalReach";
import { Instagram } from "@/components/home/Instagram";
import { Letter } from "@/components/home/Letter";
import { Locations } from "@/components/home/Locations";
import { Paths } from "@/components/home/Paths";
import { Podcast } from "@/components/home/Podcast";
import { Resources } from "@/components/home/Resources";
import { Start } from "@/components/home/Start";
import { Strategy } from "@/components/home/Strategy";
import { Testimonial } from "@/components/home/Testimonial";
import { Why } from "@/components/home/Why";
import { WorldHero } from "@/components/home/WorldHero";

export default async function HomePage() {
  const [hero, page, settings] = await Promise.all([getHomeHero(), getHomePage(), getSiteSettings()]);
  return (
    <>
      <WorldHero hero={hero} settings={settings} />
      <Featured data={page.featured} />
      <GlobalReach data={page.global} />
      <Letter data={page.letter} />
      <Paths data={page.paths} />
      <Framework data={page.framework} />
      <Testimonial data={page.testimonial} />
      <Faq data={page.faq} />
      <Resources data={page.resources} />
      <Founders data={page.founders} />
      <Podcast data={page.podcast} />
      <Instagram data={page.instagram} />
      <Why data={page.why} />
      <Start data={page.start} />
      <Locations data={page.locations} />
      <Strategy quiz={page.quiz} data={page.strategy} />
    </>
  );
}
