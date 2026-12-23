"use client";

type BoardErrorProps = {
  unstable_retry: () => void;
};

export default function BoardError({ unstable_retry: retry }: BoardErrorProps) {
  return (
    <main className="v-retry">
      <div className="v-empty">
        <h1 className="text-h3 font-bold md:text-h1">
          We couldn&rsquo;t load the board.
        </h1>

        <p className="mt-3.5 max-w-102.5 text-body-3 text-ink-muted md:mt-4 md:text-body-1">
          The feedback service didn&rsquo;t answer. It may be waking up, so give
          it a moment and try again.
        </p>

        <button
          type="button"
          onClick={retry}
          className="mt-6 v-btn-accent md:mt-12"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
