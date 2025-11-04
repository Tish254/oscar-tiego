import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';

interface HeroContent {
  title: string;
  subtitle: string;
  image_url: string;
}

async function getHeroContent(): Promise<HeroContent> {
  const supabase = await createClient();

  const { data: heroData } = await supabase
    .from('site_content')
    .select('key, value')
    .in('key', ['hero_title', 'hero_subtitle', 'hero_image'])
    .order('key', { ascending: true });

  const contentMap: Record<string, string> = {};
  (heroData || []).forEach((item: { key: string; value: string }) => {
    contentMap[item.key] = item.value;
  });

  return {
    title: contentMap['hero_title'] || 'Hi, I am <strong>Oscar Tiego</strong>',
    subtitle: contentMap['hero_subtitle'] || 'full-stack dev',
    image_url: contentMap['hero_image'] || '/images/hero-bestt.png',
  };
}

export default async function Hero() {
  const content = await getHeroContent();

  return (
    <section className="section intro" id="home">
      <h1
        className="section__title section__title--intro"
        dangerouslySetInnerHTML={{ __html: content.title }}
      />
      <p className="section__subtitle section__subtitle--intro">{content.subtitle}</p>
      <Image
        src={content.image_url}
        alt="Portfolio hero image"
        className="intro__img"
        width={250}
        height={250}
        priority
      />
    </section>
  );
}
