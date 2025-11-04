import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';
import { faWindows } from '@fortawesome/free-brands-svg-icons';
import { createClient } from '@/lib/supabase/server';
import type { Service } from '@/lib/supabase/types';

const iconMap: Record<string, any> = {
  'fa-globe': faGlobe,
  'fa-wand-magic-sparkles': faWandMagicSparkles,
  'fa-windows': faWindows,
};

async function getServices(): Promise<Service[]> {
  const supabase = await createClient();

  const { data: services, error } = await supabase
    .from('services')
    .select('*')
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching services:', error);
    return [];
  }

  return services || [];
}

export default async function Services() {
  const services = await getServices();

  const fallbackServices = [
    {
      id: '1',
      title: 'Web Design',
      description:
        'I design websites using productivity tools like Figma, Adobe Illustrator and Adobe XD to ensure the ultimate user experience',
      icon: 'fa-globe',
      display_order: 1,
    },
    {
      id: '2',
      title: 'Web development',
      description:
        'I develop websites using Css, Html, Vanilla Javascript, React.js, with Express.js and Node.js',
      icon: 'fa-wand-magic-sparkles',
      display_order: 2,
    },
    {
      id: '3',
      title: 'Desktop Development',
      description:
        'I make desktop applications using the PyQt python framework for beautiful user interfaces',
      icon: 'fa-windows',
      display_order: 3,
    },
  ];

  const displayServices = services.length > 0 ? services : fallbackServices;

  return (
    <section className="section my-services" id="serviced">
      <h2 className="section__title section__title--services">What I do</h2>
      <div className="services">
        {displayServices.map((service) => (
          <div key={service.id} className="service">
            <FontAwesomeIcon icon={iconMap[service.icon] || faGlobe} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      <a href="#work" className="btn">
        My Work
      </a>
    </section>
  );
}
