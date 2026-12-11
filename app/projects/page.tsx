import type { Metadata } from "next";
import { ArchitectList } from "@/components/projects/ArchitectList";
import { BulkSteps } from "@/components/projects/BulkSteps";
import { ProjectsHead } from "@/components/projects/ProjectsHead";

export const metadata: Metadata = {
  title: "Projects and bulk orders",
  description:
    "Plants for Gujarat government parks and for landscape architects in India and abroad. Send your plant list for a bulk quote from Shree Radheshyam Farm & Nursery.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHead />
      <ArchitectList />
      <BulkSteps />
    </>
  );
}
