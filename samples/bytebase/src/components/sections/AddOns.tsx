import Link from "next/link";

export interface AddOn {
  id: string;
  name: string;
  description: string;
  link?: { label: string; href: string };
}

function Description({ item }: { item: AddOn }) {
  if (!item.link) return <>{item.description}</>;
  const [before, after] = item.description.split("%link%");
  return (
    <>
      {before}
      <span>
        <Link href={item.link.href} className="decoration-night-25/40 hover:decoration-night underline transition-colors">
          {item.link.label}
        </Link>
        {after}
      </span>
    </>
  );
}

export function AddOns({ heading, content, items }: { heading: string; content: string; items: AddOn[] }) {
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-0">
      <div className="flex shrink-0 flex-col gap-4 md:pl-[54px] lg:w-[380px]">
        <h2 className="text-heading-4">{heading}</h2>
        <p className="text-body-16 text-night-25 lg:max-w-[280px]">{content}</p>
      </div>
      <ul className="border-slate-80 divide-slate-80 w-full divide-y border lg:max-w-[826px]">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 p-6">
            <h3 className="text-intro leading-[1.15] tracking-[-0.03em]">{item.name}</h3>
            <p className="text-body-18 text-night-25">
              <Description item={item} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
