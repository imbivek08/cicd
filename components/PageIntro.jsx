export default function PageIntro({ index, label, title, description, children }) {
  return (
    <header className="shell pb-12 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
      <p className="eyebrow reveal-up">
        {index} — {label}
      </p>
      <div className="mt-6 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 className="display reveal-up delay-1 text-[clamp(3.1rem,7.2vw,6.5rem)] lg:col-span-8">
          {title}
        </h1>
        {description && (
          <p className="reveal-up delay-2 max-w-md text-base leading-8 text-muted lg:col-span-4 lg:pb-2">
            {description}
          </p>
        )}
      </div>
      {children}
    </header>
  );
}
