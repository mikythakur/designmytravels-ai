'use client';

import { useState } from 'react';

export default function Home() {
  const [budget, setBudget] = useState('');
  const [days, setDays] = useState('');
  const [people, setPeople] = useState('');
  const [vibe, setVibe] = useState('Relaxing Beach');
  const [fromCity, setFromCity] = useState('Chandigarh');
  const [extra, setExtra] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const generateTrip = async () => {
    if (!days || !people || !budget) {
      alert('Please fill Budget, Days and People');
      return;
    }

    setLoading(true);
    setResult('');

    const prompt = `Create a detailed travel itinerary for:
- From: ${fromCity}
- Budget: ₹${budget} total
- Duration: ${days} days
- People: ${people} 
- Vibe: ${vibe}
- Extra preferences: ${extra || 'None'}`;

    try {
      const res = await fetch('/api/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      setResult(data.itinerary || 'Sorry, something went wrong.');
    } catch (err) {
      setResult('Network error. Please make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">✈️</span>
            <h1 className="text-3xl font-bold text-indigo-700">DesignMyTravels AI</h1>
          </div>
          <p className="text-gray-600 font-medium">Smart Travel Planner for Indians</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-5xl font-bold tracking-tight mb-3 text-gray-900">
            Design Your Perfect Trip
          </h2>
          <p className="text-xl text-gray-700">
            Budget • Days • People • Vibe → AI gives complete itinerary in seconds
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">From City</label>
                <input
                  type="text"
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-2xl focus:border-indigo-600 focus:outline-none text-gray-900 text-lg"
                  placeholder="Chandigarh / Delhi / Mumbai"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Total Budget (₹)</label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-2xl focus:border-indigo-600 focus:outline-none text-gray-900 text-lg"
                  placeholder="150000"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Number of Days</label>
                <input
                  type="number"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-2xl focus:border-indigo-600 focus:outline-none text-gray-900 text-lg"
                  placeholder="7"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Number of People</label>
                <input
                  type="number"
                  value={people}
                  onChange={(e) => setPeople(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-2xl focus:border-indigo-600 focus:outline-none text-gray-900 text-lg"
                  placeholder="4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Trip Vibe</label>
                <select
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-2xl focus:border-indigo-600 focus:outline-none text-gray-900 text-lg bg-white"
                >
                  <option value="Relaxing Beach">🏖️ Relaxing Beach</option>
                  <option value="Adventure & Mountains">🏔️ Adventure & Mountains</option>
                  <option value="Cultural & Heritage">🏛️ Cultural & Heritage</option>
                  <option value="Family Friendly">👨‍👩‍👧‍👦 Family Friendly</option>
                  <option value="Romantic Honeymoon">💑 Romantic Honeymoon</option>
                  <option value="Budget Friendly">💰 Budget Friendly</option>
                  <option value="Luxury Escape">✨ Luxury Escape</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Extra Preferences (optional)</label>
                <textarea
                  value={extra}
                  onChange={(e) => setExtra(e.target.value)}
                  rows={3}
                  className="w-full p-4 border border-gray-300 rounded-2xl focus:border-indigo-600 focus:outline-none text-gray-900"
                  placeholder="Vegetarian food only, prefer hill stations, no long flights, etc."
                />
              </div>
            </div>
          </div>

          <button
            onClick={generateTrip}
            disabled={loading}
            className="mt-10 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-2xl font-semibold py-7 rounded-2xl transition-all disabled:opacity-70 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>🌀 AI is designing your perfect trip...</>
            ) : (
              'Generate My Perfect Itinerary ✨'
            )}
          </button>
        </div>

        {result && (
          <div className="mt-12 bg-white rounded-3xl shadow-2xl p-10 prose prose-lg max-w-none text-gray-900">
            <div dangerouslySetInnerHTML={{ __html: result.replace(/\n/g, '<br/><br/>') }} />
            <button className="mt-10 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5 rounded-2xl text-xl font-bold">
              Book This Itinerary Now →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}