import { useState, useEffect } from 'react';
import { animalService, rescueService, donationService } from '../services/api';

export default function Admin({ setIsAdminLoggedIn }) {
  const [animals, setAnimals] = useState([]);
  const [rescues, setRescues] = useState([]);
  const [donations, setDonations] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newAnimal, setNewAnimal] = useState({
    name: '',
    description: '',
    status: 'In Treatment',
    donationTarget: 5000,
    imageUrl: ''
  });

  const loadAllData = async () => {
    try {
      const [aRes, rRes, dRes] = await Promise.all([
        animalService.getAllAnimals(),
        rescueService.getAllRescues(),
        donationService.getAllDonations()
      ]);

      setAnimals(aRes.data || []);
      setRescues(rRes.data || []);
      setDonations(dRes.data || []);
      console.log("Data loaded:", aRes.data.length, "animals");
    } catch (err) {
      console.error("Load data error:", err);
      setError("Failed to load data from backend");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      setIsLoggedIn(true);
      setIsAdminLoggedIn(true);
      await loadAllData();
    } else {
      setError("Invalid credentials. Use admin / admin123");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdminLoggedIn(false);
  };

  const handleAddAnimal = async (e) => {
    e.preventDefault();
    if (!newAnimal.name || !newAnimal.description) return;

    try {
      await animalService.addAnimal(newAnimal);
      alert("Animal added successfully!");
      setShowAddForm(false);
      setNewAnimal({ name: '', description: '', status: 'In Treatment', donationTarget: 5000, imageUrl: '' });
      loadAllData();
    } catch (err) {
      alert("Failed to add animal");
    }
  };

  // Auto-load when logged in
  useEffect(() => {
    if (isLoggedIn) {
      loadAllData();
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">
          <h2 className="text-3xl font-bold text-center mb-8 text-emerald-800">Admin Login - D.A.R.T</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-3" placeholder="admin" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-xl px-4 py-3" placeholder="admin123" required />
            </div>
            {error && <p className="text-red-600 text-center">{error}</p>}
            <button type="submit" className="w-full bg-emerald-700 text-white py-4 rounded-xl font-semibold">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-emerald-800">Admin Dashboard - D.A.R.T</h1>
        <div className="flex gap-4">
          <button onClick={() => setShowAddForm(true)} className="bg-blue-600 text-white px-6 py-3 rounded-xl">+ Add New Animal</button>
          <button onClick={handleLogout} className="bg-red-600 text-white px-6 py-3 rounded-xl">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <h3 className="text-5xl font-bold text-emerald-700">{animals.length}</h3>
          <p className="text-gray-600 mt-3">Total Animals</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <h3 className="text-5xl font-bold text-emerald-700">{rescues.length}</h3>
          <p className="text-gray-600 mt-3">Rescue Requests</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <h3 className="text-5xl font-bold text-emerald-700">
            ₹{donations.reduce((sum, d) => sum + (d.amount || 0), 0)}
          </h3>
          <p className="text-gray-600 mt-3">Total Funds Raised</p>
        </div>
      </div>

      {/* Animals Table */}
      <h2 className="text-2xl font-bold mb-6">Animals</h2>
      <div className="bg-white rounded-2xl shadow overflow-hidden mb-12">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Raised</th>
              <th className="p-4 text-left">Target</th>
              <th className="p-4 text-left">Progress</th>
            </tr>
          </thead>
          <tbody>
            {animals.map(animal => {
              const progress = animal.donationTarget ? Math.round((animal.donationRaised / animal.donationTarget) * 100) : 0;
              return (
                <tr key={animal.id} className="border-t hover:bg-gray-50">
                  <td className="p-4 font-medium">{animal.name}</td>
                  <td className="p-4">{animal.status}</td>
                  <td className="p-4">₹{animal.donationRaised || 0}</td>
                  <td className="p-4">₹{animal.donationTarget || 0}</td>
                  <td className="p-4 font-medium">{progress}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add New Animal Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg">
            <h2 className="text-2xl font-bold mb-6">Add New Animal</h2>
            <form onSubmit={handleAddAnimal} className="space-y-5">
              <input type="text" placeholder="Animal Name *" value={newAnimal.name} onChange={e => setNewAnimal({...newAnimal, name: e.target.value})} className="w-full border p-3 rounded-xl" required />
              <textarea placeholder="Description *" value={newAnimal.description} onChange={e => setNewAnimal({...newAnimal, description: e.target.value})} className="w-full border p-3 rounded-xl h-28" required />
              <input type="text" placeholder="Image URL" value={newAnimal.imageUrl} onChange={e => setNewAnimal({...newAnimal, imageUrl: e.target.value})} className="w-full border p-3 rounded-xl" />
              <input type="number" placeholder="Donation Target (₹)" value={newAnimal.donationTarget} onChange={e => setNewAnimal({...newAnimal, donationTarget: Number(e.target.value)})} className="w-full border p-3 rounded-xl" required />
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowAddForm(false)} className="flex-1 py-3 border border-gray-300 rounded-xl">Cancel</button>
                <button type="submit" className="flex-1 bg-emerald-700 text-white py-3 rounded-xl font-semibold">Add Animal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
