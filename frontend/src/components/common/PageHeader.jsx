/** Page title + description + optional right-side action. */
export default function PageHeader({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-[26px] font-bold leading-8 md:text-4xl md:leading-[44px]">{title}</h1>
        {description && <p className="mt-1.5 text-sm leading-5 text-muted md:text-[15px] md:leading-[22px]">{description}</p>}
      </div>
      {action}
    </div>
  );
}
