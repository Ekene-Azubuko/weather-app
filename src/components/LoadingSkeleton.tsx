export default function LoadingSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="surface-card h-80 rounded-3xl p-6">
        <div className="shimmer h-6 w-32 rounded-full" />
        <div className="mt-6 shimmer h-16 w-48 rounded-3xl" />
        <div className="mt-8 grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="shimmer h-16 rounded-2xl" />
          ))}
        </div>
      </div>
      <div className="grid gap-6">
        <div className="surface-card h-44 rounded-3xl p-6">
          <div className="shimmer h-5 w-24 rounded-full" />
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="shimmer h-12 rounded-2xl" />
            <div className="shimmer h-12 rounded-2xl" />
          </div>
        </div>
        <div className="surface-card h-44 rounded-3xl p-6">
          <div className="shimmer h-5 w-24 rounded-full" />
          <div className="mt-6 grid gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="shimmer h-10 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
