export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Diplomawala Bank (DWB)
      </h1>
      <p className="text-gray-700 mb-4">Welcome to the Question Bank</p>
      <div className="flex gap-4">
        <a href="/about" className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow">
          About
        </a>
        <a href="/support" className="px-4 py-2 bg-green-500 text-white rounded-lg shadow">
          Support
        </a>
      </div>
    </div>
  );
}