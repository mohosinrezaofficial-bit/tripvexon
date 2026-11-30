
type ToursPageProps = {
  searchParams: Promise<{
    destination?: string;
    duration?: string;
  }>;
};

export default async function ToursPage({
  searchParams,
}: ToursPageProps) {
  const params = await searchParams;

  const destination = params.destination ?? "";
  const duration = params.duration ?? "";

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
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">
                Destination
              </p>
              <h2 className="text-xl font-semibold text-[#172326]">
                {destination || "Not selected"}
              </h2>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Tour Duration
              </p>
              <h2 className="text-xl font-semibold text-[#172326]">
                {duration || "Not selected"}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
