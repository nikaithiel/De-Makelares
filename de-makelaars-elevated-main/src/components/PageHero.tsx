import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-36 pb-20 bg-gradient-warm">
      <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <div className="text-eyebrow text-gold animate-fade-in">{eyebrow}</div>
        <h1 className="mt-6 font-serif text-5xl md:text-7xl text-foreground animate-fade-up">{title}</h1>
        {subtitle && (
          <p className="mt-8 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed animate-fade-up delay-100">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-10 animate-fade-up delay-200">{children}</div>}
      </div>
    </section>
  );
}
