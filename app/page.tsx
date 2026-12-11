import { CategoryList } from "@/components/home/CategoryList";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { Reviews } from "@/components/home/Reviews";
import { WhyUs } from "@/components/home/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryList />
      <WhyUs />
      <ProjectsShowcase />
      <Gallery />
      <Reviews />
    </>
  );
}
