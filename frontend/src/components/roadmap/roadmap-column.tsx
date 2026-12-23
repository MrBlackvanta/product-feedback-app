import type { RoadmapStatus } from "@/data";
import { STATUS_BLURB, STATUS_LABEL, type RoadmapItem } from "@/data";
import RoadmapCard from "./roadmap-card";

type RoadmapColumnProps = {
  status: RoadmapStatus;
  items: RoadmapItem[];
  current: boolean;
};

export default function RoadmapColumn({
  status,
  items,
  current,
}: RoadmapColumnProps) {
  return (
    <section
      aria-labelledby={`roadmap-${status}`}
      className={current ? undefined : "hidden md:block"}
    >
      <h2
        id={`roadmap-${status}`}
        className="text-h3 font-bold tracking-heading md:text-h4 lg:text-h3"
      >
        {STATUS_LABEL[status]} ({items.length})
      </h2>

      <p className="mt-1 text-body-3 text-ink-muted md:text-h4 lg:text-body-1">
        {STATUS_BLURB[status]}
      </p>

      <ol className="mt-6 space-y-4 lg:mt-8 lg:space-y-6">
        {items.map((item) => (
          <li key={item.id}>
            <RoadmapCard item={item} />
          </li>
        ))}
      </ol>
    </section>
  );
}
