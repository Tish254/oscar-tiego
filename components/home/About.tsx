import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';

interface AboutContent {
  title: string;
  subtitle: string;
  body_paragraph_1: string;
  body_paragraph_2: string;
  image_url: string;
}

async function getAboutContent(): Promise<AboutContent> {
  const supabase = await createClient();

  const { data: aboutData } = await supabase
    .from('site_content')
    .select('key, value')
    .in('key', [
      'about_title',
      'about_subtitle',
      'about_body_paragraph_1',
      'about_body_paragraph_2',
      'about_image',
    ])
    .order('key', { ascending: true });

  const contentMap: Record<string, string> = {};
  (aboutData || []).forEach((item: { key: string; value: string }) => {
    contentMap[item.key] = item.value;
  });

  return {
    title: contentMap['about_title'] || 'Who I am',
    subtitle: contentMap['about_subtitle'] || 'Designer & developer based out of Nairobi',
    body_paragraph_1:
      contentMap['about_body_paragraph_1'] ||
      'I am a web and desktop designer with extreme interests in block chain technologies, cyber security and database programming',
    body_paragraph_2:
      contentMap['about_body_paragraph_2'] ||
      'I enjoy learning new frameworks and languages like C# and React. On the side i enjoy playing chess and building things for fun.',
    image_url: contentMap['about_image'] || '/images/hero-right.png',
  };
}

export default async function About() {
  const content = await getAboutContent();

  return (
    <section className="section about-me" id="about">
      <h2 className="section__title section__title--about">{content.title}</h2>
      <p className="section__subtitle section__subtitle--about">{content.subtitle}</p>

      <div className="about-me__body">
        <p>{content.body_paragraph_1}</p>
        <p>{content.body_paragraph_2}</p>
      </div>

      <Image
        src={content.image_url}
        alt="About me image"
        className="about-me__img"
        width={200}
        height={200}
      />
    </section>
  );
}
