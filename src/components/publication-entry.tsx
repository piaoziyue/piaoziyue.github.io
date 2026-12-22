import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Publication } from "@/data/publication";

const SELF_AUTHOR_REGEX = /(Ziyue(?:\s*\(Monica\))?\s+Piao\*?)/;

function renderAuthors(authors: string) {
  return authors.split(SELF_AUTHOR_REGEX).map((part, index) =>
    index % 2 === 1 ? (
      <span
        key={index}
        className="text-zinc-800 dark:text-[#EDE6D8] underline decoration-zinc-400/70 dark:decoration-[#968E80]/60 underline-offset-[3px]"
      >
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function PublicationEntry({
  publication,
}: {
  publication: Publication;
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-6">
      {publication.imageUrl && (
        <div className="w-full sm:w-1/4 min-w-[200px] relative">
          <Image
            src={publication.imageUrl}
            alt={publication.title}
            width={200}
            height={250}
            className="rounded-lg transition-all duration-300"
          />
        </div>
      )}
      <div className="flex flex-col flex-1">
        <div className="flex flex-row gap-4 items-center mb-2">
          <p className="text-xs text-zinc-500 dark:text-[#968E80]">
            {publication.conference} {publication.year}
          </p>
          {publication.award && (
            <div className="group flex px-2 py-1 bg-gradient-to-r from-amber-50 to-rose-50 dark:from-[#2e251b] dark:to-[#2a1d1d] rounded-md items-center shadow-md border border-amber-100/50 dark:border-[#4d3a28]/60 relative overflow-hidden hover:rotate-1 transition-all duration-300">
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/90 dark:via-white/10 to-transparent" />
              <p className="text-xs text-amber-700 dark:text-[#ECC99B] font-medium relative">
                {publication.award}
              </p>
            </div>
          )}
        </div>
        <h3 className="font-serif text-md mb-3 text-zinc-900 dark:text-[#F5EFE6]">{publication.title}</h3>
        <p className="text-sm text-zinc-600 dark:text-[#D3CCC0] mb-4">
          {renderAuthors(publication.authors)}
        </p>
        <div className="flex flex-row gap-6">
          {publication.paperUrl && (
            <a
              href={publication.paperUrl}
              className="group inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-[#A8A092] hover:text-zinc-900 dark:hover:text-[#F5EFE6] transition-colors duration-300"
            >
              <ArrowUpRight
                size={12}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase">Paper</span>
            </a>
          )}
          {publication.videoUrl && (
            <a
              href={publication.videoUrl}
              className="group inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-[#A8A092] hover:text-zinc-900 dark:hover:text-[#F5EFE6] transition-colors duration-300"
            >
              <ArrowUpRight
                size={12}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase">Video</span>
            </a>
          )}
          {publication.codeUrl && (
            <a
              href={publication.codeUrl}
              className="group inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-[#A8A092] hover:text-zinc-900 dark:hover:text-[#F5EFE6] transition-colors duration-300"
            >
              <ArrowUpRight
                size={12}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase">Code</span>
            </a>
          )}
          {publication.bibtex && (
            <a
              href={publication.bibtex}
              className="group inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-[#A8A092] hover:text-zinc-900 dark:hover:text-[#F5EFE6] transition-colors duration-300"
            >
              <ArrowUpRight
                size={12}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
              <span className="tracking-wider uppercase">BibTeX</span>
            </a>
          )}
        </div>
        {publication.tldr && (
          <p className="text-sm italic text-zinc-600 dark:text-[#B5ADA0] mt-4">
            {publication.tldr}
          </p>
        )}
      </div>
    </div>
  );
}
