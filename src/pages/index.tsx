import { CommonFooter } from '@/components/footer/common';
import { CommonHeader } from '@/components/header/common';
import { LandingHero } from '@/components/pages/landing/hero';
import { DevManifesto } from '@/components/pages/landing/intro';
import { PhilosophyWall } from '@/components/pages/landing/PhilosophyWall';
import { FeaturedProjects } from '@/components/pages/landing/projects';
import { TechStack } from '@/components/pages/landing/techStack';
import { WorkExperience } from '@/components/pages/landing/workEX';
import { CommonLayout } from '@/layout/common';

export default function Home() {
  return (
    <>
      <CommonLayout header={<CommonHeader />} footer={<CommonFooter />}>
        <LandingHero />
        <DevManifesto />
        <TechStack />
        <FeaturedProjects />
        <WorkExperience />
        <PhilosophyWall />
      </CommonLayout>
    </>
  );
}
