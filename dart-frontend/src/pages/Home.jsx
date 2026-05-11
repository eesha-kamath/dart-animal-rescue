export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero-bg h-[500px] flex items-center justify-center text-white text-center">
        <div className="max-w-3xl px-6">
          <h1 className="text-5xl font-bold mb-4">Saving Lives in Kothrud, One Paw at a Time</h1>
          <p className="text-xl mb-8">Volunteer-driven animal rescue team based in Pune</p>
          <div className="flex gap-4 justify-center">
            <a href="/report-rescue" className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold text-lg">Report a Rescue</a>
            <a href="/donate" className="bg-white text-emerald-700 hover:bg-gray-100 px-8 py-3 rounded-full font-semibold text-lg">Donate Now</a>
          </div>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <h3 className="text-4xl font-bold text-emerald-700">250+</h3>
          <p className="text-gray-600 mt-2">Animals Rescued</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-emerald-700">180+</h3>
          <p className="text-gray-600 mt-2">Treated &amp; Recovered</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-emerald-700">95+</h3>
          <p className="text-gray-600 mt-2">Adopted</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-emerald-700">₹4.2L</h3>
          <p className="text-gray-600 mt-2">Funds Raised</p>
        </div>
      </div>
    </div>
  );
}