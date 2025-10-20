import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  id?: string;
  title?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, title, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={clsx("py-16 px-6 sm:px-10 lg:px-16", className)}
    >
      {title && (
        <h2 className="mb-8 text-center text-3xl font-bold text-velmax-primary">
          {title}
        </h2>
      )}
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}
