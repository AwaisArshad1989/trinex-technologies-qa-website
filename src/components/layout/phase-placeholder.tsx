interface PhasePlaceholderProps {
  title: string;
  phase: 2 | 3 | 4;
}

export function PhasePlaceholder({ title, phase }: PhasePlaceholderProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
        Foundation route
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        This route is ready for implementation in Phase {phase}.
      </p>
    </section>
  );
}
