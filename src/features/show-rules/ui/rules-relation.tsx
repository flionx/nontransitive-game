import { cn } from "cn";

interface RelationProps {
  title: string;
  items: string[];
  className: string;
}

export function RulesRelation({ title, items, className }: RelationProps) {
  return (
    <section className="space-y-1">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="flex flex-wrap gap-1">
        {items.map((item) => (
          <li
            key={item}
            className={cn("border-accent rounded-md border px-2 py-1 text-sm", className)}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
