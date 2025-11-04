import HeroSkeleton from '@/components/home/skeletons/HeroSkeleton';
import ServicesSkeleton from '@/components/home/skeletons/ServicesSkeleton';
import AboutSkeleton from '@/components/home/skeletons/AboutSkeleton';
import ProjectsSkeleton from '@/components/home/skeletons/ProjectsSkeleton';

export default function Loading() {
  return (
    <>
      <HeroSkeleton />
      <ServicesSkeleton />
      <AboutSkeleton />
      <ProjectsSkeleton />
    </>
  );
}
