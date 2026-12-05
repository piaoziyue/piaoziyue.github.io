import { ArrowUpRight } from "lucide-react";
import { News } from "@/data/news";

export function NewsEntry({ news }: { news: News }) {
  return (
    <div className="flex items-baseline gap-2.5">
      <span className="font-mono text-xs tabular-nums whitespace-nowrap text-zinc-500 dark:text-[#968E80] shrink-0 w-[4.5rem]">
        {news.date}
      </span>
      {news.icon && (
        <span
          aria-hidden="true"
          className="text-sm shrink-0 w-5 text-center select-none"
        >
          {news.icon}
        </span>
      )}
      <p className="font-serif text-sm leading-snug text-zinc-800 dark:text-[#EDE6D8] flex-1">
        {news.titleHtml ? (
          <span
            className="[&_a]:underline [&_a]:underline-offset-2 [&_a]:decoration-zinc-400/70 dark:[&_a]:decoration-[#968E80]/60 [&_a]:text-zinc-900 dark:[&_a]:text-[#F5EFE6] [&_a:hover]:text-zinc-600 dark:[&_a:hover]:text-[#D8D0C2] [&_a]:transition-colors"
            dangerouslySetInnerHTML={{ __html: news.titleHtml }}
          />
        ) : news.link ? (
          <a
            href={news.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-baseline gap-1 text-zinc-800 dark:text-[#EDE6D8] hover:text-zinc-600 dark:hover:text-[#F5EFE6] transition-colors duration-300"
          >
            <span>{news.title}</span>
            <ArrowUpRight
              size={13}
              className="shrink-0 self-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
          </a>
        ) : (
          <span>{news.title}</span>
        )}
      </p>
    </div>
  );
}
