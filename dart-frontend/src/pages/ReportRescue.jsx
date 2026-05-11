import { useState } from 'react';
import { rescueService } from '../services/api';

export default function ReportRescue() {
  const [formData, setFormData] = useState({
    location: '',
    description: '',
    reporterName: '',
    reporterContact: '',
    status: 'Pending'
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await rescueService.reportRescue(formData);
      setSubmitted(true);
      // Reset form
      setFormData({
        location: '',
        description: '',
        reporterName: '',
        reporterContact: '',
        status: 'Pending'
      });
    } catch (error) {
      console.error("Error reporting rescue:", error);
      alert("Failed to submit rescue report. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <div className="text-6xl mb-6">🐾</div>
        <h2 className="text-3xl font-bold text-emerald-700 mb-4">Rescue Report Submitted Successfully!</h2>
        <p className="text-gray-600 mb-8">Thank you! Our team will contact you soon regarding the animal.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-emerald-700 text-white px-8 py-3 rounded-xl hover:bg-emerald-800"
        >
          Report Another Rescue
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-4 text-emerald-800">Report an Animal in Need</h1>
      <p className="text-center text-gray-600 mb-10">Help us reach animals faster in Kothrud & surrounding areas</p>

      <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-2xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Location *</label>
          <input 
            type="text" 
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
            placeholder="e.g., Paud Road, Kothrud, Pune"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description of the Situation *</label>
          <textarea 
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
            placeholder="What is the condition of the animal? Injured? Stuck? Puppy? etc."
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <input 
              type="text" 
              name="reporterName"
              value={formData.reporterName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
              placeholder="Amit Sharma"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Contact Number *</label>
            <input 
              type="tel" 
              name="reporterContact"
              value={formData.reporterContact}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
              placeholder="9876543210"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold text-lg transition"
        >
          {loading ? "Submitting..." : "Submit Rescue Report"}
        </button>
      </form>

      <p className="text-center text-xs text-gray-500 mt-8">
        Our volunteers will try to reach the location as soon as possible.
      </p>
    </div>
  );
}