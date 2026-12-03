import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { OrganizedEvent } from "@/data/organized-events";

export function OrganizedEventEntry({ event }: { event: OrganizedEvent }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6">
      {event.imageUrl && (
        <div className="w-full sm:w-1/4 min-w-[200px] relative">
          <Image
            src={event.imageUrl}
            alt={event.title}
            width={200}
            height={250}
            className="rounded-lg transition-all duration-300"
          />
        </div>
      )}
      <div className="flex flex-col flex-1">
        <h3 className="font-serif text-md mb-1 text-zinc-900 dark:text-[#F5EFE6]">{event.title}</h3>
        <p className={`text-sm italic text-zinc-600 dark:text-[#D3CCC0] ${event.role || event.attendees ? "mb-1" : "mb-3"}`}>
          {event.venue}
          <span className="not-italic text-zinc-400 dark:text-[#968E80]"> · {event.date}</span>
        </p>
        {(event.role || event.attendees) && (
          <p className="text-sm text-zinc-400 dark:text-[#968E80] mb-3">
            {[event.role, event.attendees && `${event.attendees} attendees`].filter(Boolean).join(" · ")}
          </p>
        )}
        <div className="flex flex-row gap-6">
          <a
            href={event.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-[#A8A092] hover:text-zinc-900 dark:hover:text-[#F5EFE6] transition-colors duration-300"
          >
            <ArrowUpRight
              size={12}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
            />
            <span className="tracking-wider uppercase">Website</span>
          </a>
        </div>
      </div>
    </div>
  );
}
