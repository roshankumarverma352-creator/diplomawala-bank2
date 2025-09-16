export default function About() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">About DWB</h1>
      <p className="text-gray-700 max-w-lg text-center">
        Diplomawala Bank (DWB) is your one-stop solution for Diploma Question Banks.
      </p>
      <a href="/" className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg shadow">
        Back Home
      </a>
    </div>
  );
}