import {
  CategoryPill,
  CommentCount,
  STATUS_BG,
  UpvoteButton,
} from "@/components/board";
import { STATUS_LABEL, type RoadmapItem } from "@/data";
import Link from "next/link";

export default function RoadmapCard({ item }: { item: RoadmapItem }) {
  const { id, title, description, category, status, upvotes, commentCount } =
    item;

  return (
    <article data-vt-card={id} className="v-roadmap-card">
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1.5 ${STATUS_BG[status]}`}
      />

      <p className="flex items-center gap-4 text-body-3 text-ink-muted md:gap-6 lg:text-body-1">
        <span
          aria-hidden="true"
          className={`size-2 shrink-0 rounded-full ${STATUS_BG[status]}`}
        />
        {STATUS_LABEL[status]}
      </p>

      <h3 className="mt-4 text-body-3 font-bold tracking-heading md:mt-3.5 lg:mt-2 lg:text-h3">
        <Link href={`/feedback/${id}`} className="v-card-link">
          {title}
        </Link>
      </h3>

      <p className="mt-2.25 text-body-3 text-ink-muted lg:mt-1 lg:text-body-1">
        {description}
      </p>

      <div className="mt-auto pt-2">
        <CategoryPill category={category} />

        <div className="mt-4 flex items-center justify-between">
          <UpvoteButton
            id={id}
            title={title}
            upvotes={upvotes}
            className="lg:h-10"
          />

          <CommentCount count={commentCount} from="lg" />
        </div>
      </div>
    </article>
  );
}
