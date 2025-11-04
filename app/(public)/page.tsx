import { Suspense } from 'react';
import Hero from '@/components/home/Hero';
import Services from '@/components/home/Services';
import About from '@/components/home/About';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import HeroSkeleton from '@/components/home/skeletons/HeroSkeleton';
import ServicesSkeleton from '@/components/home/skeletons/ServicesSkeleton';
import AboutSkeleton from '@/components/home/skeletons/AboutSkeleton';
import ProjectsSkeleton from '@/components/home/skeletons/ProjectsSkeleton';

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroSkeleton />}>
        <Hero />
      </Suspense>

      <Suspense fallback={<ServicesSkeleton />}>
        <Services />
      </Suspense>

      <Suspense fallback={<AboutSkeleton />}>
        <About />
      </Suspense>

      <Suspense fallback={<ProjectsSkeleton />}>
        <FeaturedProjects />
      </Suspense>
    </>
  );
}
