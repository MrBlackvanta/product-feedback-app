import illustration from "@/assets/illustration-empty.svg";
import Image from "next/image";
import Link from "next/link";

export default function EmptyFeedback() {
  return (
    <div className="v-empty">
      <Image src={illustration} alt="" className="h-auto w-25.5 md:w-32.5" />

      <h3 className="mt-9.75 text-h3 font-bold md:mt-13.25 md:text-h1">
        There is no feedback yet.
      </h3>

      <p className="mt-3.5 max-w-102.5 text-body-3 text-ink-muted md:mt-4 md:text-body-1">
        Got a suggestion? Found a bug that needs to be squashed? We love hearing
        about new ideas to improve our app.
      </p>

      <Link href="/feedback/new" className="mt-6 v-btn-accent md:mt-12">
        + Add Feedback
      </Link>
    </div>
  );
}
