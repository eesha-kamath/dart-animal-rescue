import { useState, useEffect } from 'react';
import { animalService } from '../services/api';
import { donationService } from '../services/api';

export default function Animals() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnimal, setSelectedAnimal] = useState(null);
  const [donationAmount, setDonationAmount] = useState('');
  const [donorName, setDonorName] = useState('');
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        const response = await animalService.getAllAnimals();
        setAnimals(response.data);
      } catch (error) {
        console.error("Error fetching animals:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnimals();
  }, []);

  const openDonateModal = (animal) => {
    setSelectedAnimal(animal);
    setDonationAmount('');
    setDonorName('');
    setShowDonateModal(true);
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    if (!donationAmount || !selectedAnimal) return;

    setSubmitting(true);

    const donationData = {
        amount: parseFloat(donationAmount),
        donorName: donorName || "Anonymous",
        donorEmail: "",                    
        animal: { id: selectedAnimal.id }  
    };

    try {
      await donationService.addDonation(donationData);
      alert(`Thank you! ₹${donationAmount} donated for ${selectedAnimal.name} ❤️`);
      
      // Refresh animals to show updated progress
      const response = await animalService.getAllAnimals();
      setAnimals(response.data);
      
      setShowDonateModal(false);
    } catch (error) {
      console.error("Donation error:", error);
      alert("Donation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-20">Loading animals...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-4 text-emerald-800">Animals Under Our Care</h1>
      <p className="text-center text-gray-600 mb-12">Real-time updates from Dodo Animal Rescue Team, Kothrud, Pune</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {animals.map((animal) => {
          const progress = animal.donationTarget > 0 
            ? Math.min(Math.round((animal.donationRaised / animal.donationTarget) * 100), 100) 
            : 0;

          return (
            <div key={animal.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
              <img 
                src={animal.imageUrl} 
                alt={animal.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-bold text-emerald-700">{animal.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium
                    ${animal.status === 'Recovered' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {animal.status}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{animal.description}</p>

                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Raised: ₹{animal.donationRaised || 0}</span>
                    <span>Target: ₹{animal.donationTarget}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-emerald-600 h-2.5 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-right mt-1 text-gray-500">{progress}% funded</p>
                </div>

                <button 
                  onClick={() => openDonateModal(animal)}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 rounded-xl font-medium transition"
                >
                  Donate for {animal.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Donate Modal */}
      {showDonateModal && selectedAnimal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-2">Donate for {selectedAnimal.name}</h2>
            <p className="text-gray-600 mb-6">{selectedAnimal.description}</p>

            <form onSubmit={handleDonate}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Donation Amount (₹)</label>
                <input
                  type="number"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                  required
                  min="10"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg"
                  placeholder="500"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Your Name (Optional)</label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3"
                  placeholder="Anonymous"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowDonateModal(false)}
                  className="flex-1 py-3 border border-gray-300 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-emerald-700 hover:bg-emerald-800 disabled:bg-gray-400 text-white py-3 rounded-xl font-medium"
                >
                  {submitting ? "Processing..." : "Donate Now"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}