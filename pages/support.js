export default function Support() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-green-600 mb-6">Support Us</h1>
      <p className="text-gray-700 mb-4">Scan the QR code below to support Diplomawala Bank</p>
      <img src="/qr.png" alt="Support QR" className="w-48 h-48 shadow-lg rounded-lg" />
      <a href="/" className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg shadow">
        Back Home
      </a>
    </div>
  );
}