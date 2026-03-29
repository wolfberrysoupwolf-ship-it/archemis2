export default function CompletePage() {
  return (
    <div className="space-y-6 text-center">

      <h1 className="text-2xl font-bold text-red-600">
        Registration Completed
      </h1>

      <div className="border border-red-500 bg-orange-50 p-6 rounded space-y-2">
        <p className="text-lg font-semibold text-red-700">
          Your post has been successfully registered.
        </p>
        <p className="text-gray-700">
          Thank you for your submission.
        </p>
      </div>

      <div className="flex justify-center space-x-4">
        <a
          href="/"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Back to List
        </a>

        <a
          href="/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Create Another
        </a>
      </div>

    </div>
  );
}