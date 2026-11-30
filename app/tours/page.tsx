import { Suspense } from "react";

type SearchParams = PageProps<"/tours">["searchParams"];

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function ToursPage({
  searchParams,
}: PageProps<"/tours">) {
  return (
    <main className="min-h-screen bg-[#f8f8f8] px-5 py-24">
      <div className="mx-auto max-w-[1200px]">

        <h1 className="text-3xl font-bold text-[#172326]">
          Tour Search Results
        </h1>

        <p className="mt-4 text-gray-600">
          Your search information:
        </p>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <Suspense fallback={<SearchDetails destination="…" duration="…" />}>
            <SearchResults searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

// Reads the URL query at request time, so it streams in behind the
// Suspense boundary while the rest of the page is prerendered.
async function SearchResults({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  return (
    <SearchDetails
      destination={first(params.destination) || "Not selected"}
      duration={first(params.duration) || "Not selected"}
    />
  );
}

function SearchDetails({
  destination,
  duration,
}: {
  destination: string;
  duration: string;
}) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-gray-500">
          Destination
        </p>
        <h2 className="text-xl font-semibold text-[#172326]">
          {destination}
        </h2>
      </div>

      <div>
        <p className="text-sm text-gray-500">
          Tour Duration
        </p>
        <h2 className="text-xl font-semibold text-[#172326]">
          {duration}
        </h2>
      </div>
    </div>
  );
}
