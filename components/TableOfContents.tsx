interface TOCItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <nav
      id="table-of-contents"
      className="rounded-2xl border border-gray-200 bg-gray-50 p-6"
      aria-label="Table of contents"
      style={{ transform: "none" }}
    >
      <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gray-500">
        In this article
      </h2>
      <ol className="mt-4 space-y-2">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex items-start gap-3 rounded-lg px-3 py-2 text-sm text-gray-600 transition-colors hover:bg-blue-50 hover:text-brand-blue"
            >
              <span className="mt-px shrink-0 text-xs text-gray-400">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
