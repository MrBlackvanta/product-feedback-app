import { ROADMAP_STATUSES, STATUS_LABEL, type Feedback } from "@/data";
import Link from "next/link";
import { STATUS_BG } from "./status-color";

export default function RoadmapSummary({ feedback }: { feedback: Feedback[] }) {
  return (
    <section
      aria-labelledby="roadmap-summary"
      className="v-card px-6 pt-4.75 pb-6"
    >
      <div className="flex items-center justify-between">
        <h2 id="roadmap-summary" className="text-h3 font-bold">
          Roadmap
        </h2>

        <Link
          href="/roadmap"
          className="text-body-3 font-semibold text-action underline v-focus-ring hover:text-action-hover"
        >
          View<span className="sr-only"> the roadmap</span>
        </Link>
      </div>

      <ul className="mt-6 space-y-2">
        {ROADMAP_STATUSES.map((status) => (
          <li key={status} className="flex items-center text-body-1">
            <span
              aria-hidden="true"
              className={`size-2 shrink-0 rounded-full ${STATUS_BG[status]}`}
            />
            <span className="ml-4 text-ink-muted">{STATUS_LABEL[status]}</span>
            <span className="ml-auto font-bold text-ink-muted">
              {feedback.filter((item) => item.status === status).length}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
