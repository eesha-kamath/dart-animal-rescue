export default function Donate() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 text-center">
      <h1 className="text-4xl font-bold mb-4">Support D.A.R.T</h1>
      <p className="text-xl text-gray-600 mb-10">Your donation helps us rescue and treat more street animals</p>
      
      <div className="bg-white rounded-2xl shadow p-10">
        <p className="text-2xl font-semibold mb-6">UPI ID: <span className="text-emerald-700">dodoanimalrescueteam@axl</span></p>
        <button className="bg-emerald-700 text-white px-12 py-4 rounded-full text-xl font-medium">
          Donate via UPI / Bank
        </button>
      </div>
    </div>
  );
}