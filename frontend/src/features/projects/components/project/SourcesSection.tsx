import type { ProjectDetail } from "../../types";
import { Section } from "./Section";

interface IProps {
  project: ProjectDetail;
}

export const SourcesSection = ({ project }: IProps) => {
  if (project.sources.length === 0) return null;

  return (
    <Section id="surse" title="Surse">
      <ul className="space-y-1 text-xs text-muted-foreground">
        {project.sources.map((source) => (
          <li key={source.ref}>
            <span className="font-semibold">[{source.ref}]</span>{" "}
            {source.url ? (
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand hover:underline"
              >
                {source.title}
              </a>
            ) : (
              source.title
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
};
