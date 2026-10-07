import type { ReactNode } from "react";

interface IProps {
  id?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}

export const Section = ({ id, title, description, children }: IProps) => (
  <section id={id} className="scroll-mt-24 border-t pt-8">
    <h2 className="text-2xl font-bold">{title}</h2>
    {description && (
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    )}
    <div className="mt-5">{children}</div>
  </section>
);
