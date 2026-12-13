import type { ReactNode } from 'react';

export interface TermsClauseProps {
  title: string;
  text?: string;
  children?: ReactNode;
}

export function TermsClause({ title, text, children }: TermsClauseProps) {
  return (
    <section className="flex flex-col gap-8">
      <h2 className="text-title-l text-primary">{title}</h2>
      {text && <p className="text-body-m text-body">{text}</p>}
      {children}
    </section>
  );
}
