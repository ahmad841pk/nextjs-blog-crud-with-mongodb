export default function Loading() {
  return (
    <div className="min-h-screen grid place-items-center" aria-busy="true" aria-live="polite">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-300 border-t-black dark:border-neutral-700 dark:border-t-white"
        aria-label="Loading"
      />
    </div>
  );
}


