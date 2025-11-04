import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { createClient } from '@/lib/supabase/server';
import type { PortfolioProject } from '@/lib/supabase/types';

interface ProjectWithImage extends PortfolioProject {
  primary_image?: {
    storage_path: string;
    alt_text: string | null;
  } | null;
}

async function getFeaturedProjects(): Promise<ProjectWithImage[]> {
  const supabase = await createClient();

  const { data: projects, error } = await supabase
    .from('portfolio_projects')
    .select(
      `
      *,
      project_images (
        storage_path,
        alt_text,
        is_primary,
        display_order
      )
    `,
    )
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .limit(6);

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }

  const projectsWithImages = (projects || []).map((project: any) => {
    const projectImages = Array.isArray(project.project_images) ? project.project_images : [];
    const primaryImage = projectImages.find((img: any) => img.is_primary) || projectImages[0];

    return {
      id: project.id,
      title: project.title,
      slug: project.slug,
      description: project.description,
      technologies: project.technologies,
      live_url: project.live_url,
      github_url: project.github_url,
      display_order: project.display_order,
      is_featured: project.is_featured,
      is_published: project.is_published,
      created_at: project.created_at,
      updated_at: project.updated_at,
      primary_image: primaryImage
        ? {
            storage_path: primaryImage.storage_path,
            alt_text: primaryImage.alt_text,
          }
        : null,
    };
  });

  return projectsWithImages;
}

export default async function FeaturedProjects() {
  const projects = await getFeaturedProjects();

  const fallbackProjects = [
    {
      id: '1',
      title: 'Dukas E-Commerce',
      description: 'E-commerce website project',
      slug: 'dukas-ecommerce',
      technologies: [],
      live_url: null,
      github_url: 'https://tish254.github.io/Dukas/',
      display_order: 1,
      is_featured: true,
      is_published: true,
      created_at: '',
      updated_at: '',
      primary_image: {
        storage_path: '/images/item1.svg',
        alt_text: 'Dukas E-Commerce',
      },
    },
    {
      id: '2',
      title: 'Zebraz E-learning',
      description: 'E-learning platform',
      slug: 'zebraz-elearning',
      technologies: [],
      live_url: null,
      github_url: 'https://tish254.github.io/Zebraz/',
      display_order: 2,
      is_featured: true,
      is_published: true,
      created_at: '',
      updated_at: '',
      primary_image: {
        storage_path: '/images/item2.svg',
        alt_text: 'Zebraz E-learning',
      },
    },
    {
      id: '3',
      title: 'Akan Name Generator',
      description: 'Name generator application',
      slug: 'akan-name-generator',
      technologies: [],
      live_url: null,
      github_url: 'https://tish254.github.io/akan-name/',
      display_order: 3,
      is_featured: true,
      is_published: true,
      created_at: '',
      updated_at: '',
      primary_image: {
        storage_path: '/images/item3.svg',
        alt_text: 'Akan Name Generator',
      },
    },
  ];

  const displayProjects = projects.length > 0 ? projects : fallbackProjects;

  return (
    <section className="section my-work" id="work">
      <h2 className="section__title section__title--work">My work</h2>
      <p className="section__subtitle section__subtitle--work">A selection of my range of Work</p>

      <div className="portfolios">
        {displayProjects.map((project) => (
          <div key={project.id} className="portfolio-item">
            <div className="image">
              <Image
                src={project.primary_image?.storage_path || '/images/placeholder.svg'}
                alt={project.primary_image?.alt_text || project.title}
                width={400}
                height={300}
              />
            </div>
            <div className="hover-items">
              <h3>{project.title}</h3>
              <h3>Project Page</h3>
              <div className="icons">
                {project.github_url && (
                  <Link
                    href={project.github_url}
                    className="icon"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FontAwesomeIcon icon={faGithub} />
                  </Link>
                )}
                {project.live_url && (
                  <Link
                    href={project.live_url}
                    className="icon"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt"></i>
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
