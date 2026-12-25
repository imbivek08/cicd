import ContactCta from "@/components/ContactCta";
import PageIntro from "@/components/PageIntro";
import Projects from "@/components/Projects";

export const metadata = {
  title: "Projects | Bivek Yadav",
  description:
    "Selected DevOps, cloud, and full-stack projects by Bivek Yadav.",
};

export default function ProjectPage() {
  return (
    <main>
      <PageIntro
        index="03"
        label="Projects"
        title={
          <>
            Work built to
            <span className="block italic text-accent">hold up.</span>
          </>
        }
        description="Some of my recent projects across DevOps, cloud infrastructure, and full-stack development — with the source and live links where available."
      />
      <Projects showHeading={false} />
      <ContactCta />
    </main>
  );
}
