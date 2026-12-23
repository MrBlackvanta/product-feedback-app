import { SITE_NAME } from "@/data";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Request not found`,
};

export default function FeedbackNotFound() {
  return (
    <main className="v-retry">
      <div className="v-empty">
        <h1 className="text-h3 font-bold md:text-h1">
          That request isn&rsquo;t here.
        </h1>

        <p className="mt-3.5 max-w-102.5 text-body-3 text-ink-muted md:mt-4 md:text-body-1">
          It may have been merged into another one or taken down. The board has
          everything that is still open.
        </p>

        <Link href="/" className="mt-6 v-btn-accent md:mt-12">
          Go to the board
        </Link>
      </div>
    </main>
  );
}
