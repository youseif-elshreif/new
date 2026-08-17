export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex scroll-mt-6 flex-col gap-5 border-t border-border py-10 first:border-t-0">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  );
}

export function Group({
  title,
  description,
  children,
  column = false,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  column?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
      <div>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div
        className={
          column
            ? "flex flex-col items-stretch gap-4"
            : "flex flex-wrap items-start gap-4"
        }
      >
        {children}
      </div>
    </div>
  );
}