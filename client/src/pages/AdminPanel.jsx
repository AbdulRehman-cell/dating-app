import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Luxury prefilled assets for generating high-society profiles
const LUXURY_OCCUPATIONS = [
  'Venture Capitalist', 'Fine Art Collector', 'Superyacht Designer', 
  'Château Owner & Vintner', 'Philanthropist', 'Couture Fashion Designer', 
  'Private Equity Partner', 'Neurosurgeon', 'Hedge Fund Director', 
  'Architect & Developer'
];

const LUXURY_GENDERS = ['Female', 'Male', 'Non-Binary'];

const LUXURY_LOCATIONS = [
  'Monaco, French Riviera', 'Bel Gravia, London', 'St. Moritz, Switzerland', 
  'Tribeca, New York', 'Beverly Hills, California', 'Cap d’Antibes, France', 
  'Mayfair, London', 'Ginza, Tokyo', 'Lake Como, Italy'
];

const LUXURY_NAMES = {
  Female: [
    'Victoria Sterling', 'Alessandra de Saint', 'Seraphina Rothschild', 
    'Genevieve Vance', 'Isabella Montenegro', 'Charlotte Dupont', 
    'Anastasia Romanov', 'Sienna Laurent', 'Octavia Montgomery'
  ],
  Male: [
    'Maximilian Hearst', 'Julian Vanderbilt', 'Sebastian Mercer', 
    'Lord Alistair', 'Alexander Sterling', 'Count Harrison', 
    'Xavier Delacroix', 'Adrian Beaumont', 'Dominic King'
  ],
  'Non-Binary': [
    'Dorian Sterling', 'Valerie Thorne', 'Morgan Astier', 
    'Rene Kensington', 'Eden Montgomery'
  ]
};

const LUXURY_NET_WORTHS = [
  '$12.5 Million', '$45 Million', '$180 Million', '$550 Million', 'Billionaire Status', 'Generational Wealth'
];

const LUXURY_BIOS = [
  'Seeking an intellectual equal to share weekend escapes to the Amalfi Coast. Appreciates modern minimalism, classical piano, and vintage Krug.',
  'Enjoys quiet mornings on the yacht, equestrian sports, and philanthropic galas. Looking for a partner who values discretion and high elegance.',
  'Dividing time between London and Monaco. Driven by fine art, bespoke tailoring, and Michelin-star culinary experiences.',
  'Curator of rare experiences and exquisite moments. Hoping to find a graceful companion for world-spanning expeditions.'
];

const LUXURY_HOBBIES = [
  'Polo, Fine Wine Tasting, Opera, Yachting',
  'Art Auctions, Equestrian, Helicopter Touring, Philanthropy',
  'Michelin Dining, Haute Couture, Classical Cello, Fencing',
  'Sailing, Vintage Car Rallying, Golfing in St. Andrews, Rare Watch Collecting'
];

// Curated Unsplash images for luxury models
const FEMALE_AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600'
];

const MALE_AVATARS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600'
];

const NB_AVATARS = [
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&q=80&w=600'
];

export default function AdminPanel() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Form states for creating/editing custom Member
  const [editingId, setEditingId] = useState(null); // null means "Create Mode"
  const [formData, setFormData] = useState({
    fullName: '',
    age: 32,
    gender: 'Female',
    occupation: '',
    netWorth: '',
    bio: '',
    avatarUrl: '',
    location: '',
    hobbies: '',
    isFeatured: true
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/members');
      setMembers(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load members catalog.');
    } finally {
      setLoading(false);
    }
  };

  // Generate randomized elite member data locally and send to DB
  const handleSeedSingle = async () => {
    const randomGender = LUXURY_GENDERS[Math.floor(Math.random() * LUXURY_GENDERS.length)];
    const namesList = LUXURY_NAMES[randomGender];
    const randomName = namesList[Math.floor(Math.random() * namesList.length)] + ' ' + (Math.floor(Math.random() * 90) + 10);
    const age = Math.floor(Math.random() * 25) + 25; // 25 to 50
    const occupation = LUXURY_OCCUPATIONS[Math.floor(Math.random() * LUXURY_OCCUPATIONS.length)];
    const location = LUXURY_LOCATIONS[Math.floor(Math.random() * LUXURY_LOCATIONS.length)];
    const netWorth = LUXURY_NET_WORTHS[Math.floor(Math.random() * LUXURY_NET_WORTHS.length)];
    const bio = LUXURY_BIOS[Math.floor(Math.random() * LUXURY_BIOS.length)];
    const hobbies = LUXURY_HOBBIES[Math.floor(Math.random() * LUXURY_HOBBIES.length)];
    
    let avatars = NB_AVATARS;
    if (randomGender === 'Female') avatars = FEMALE_AVATARS;
    if (randomGender === 'Male') avatars = MALE_AVATARS;
    const avatarUrl = avatars[Math.floor(Math.random() * avatars.length)] + `&sig=${Math.floor(Math.random() * 1000)}`;

    const newMember = {
      fullName: randomName,
      age,
      gender: randomGender,
      occupation,
      netWorth,
      bio,
      avatarUrl,
      location,
      hobbies,
      isFeatured: Math.random() > 0.3
    };

    try {
      setError('');
      await axios.post('/api/members', newMember);
      setSuccessMsg(`Exquisite profile for "${newMember.fullName}" has been successfully introduced to the high society catalog.`);
      fetchMembers();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      setError('Failed to seed luxury member.');
    }
  };

  // Seed bulk (e.g. 5 members) at once for dynamic population
  const handleSeedBulk = async () => {
    try {
      setError('');
      setLoading(true);
      for (let i = 0; i < 5; i++) {
        const randomGender = LUXURY_GENDERS[Math.floor(Math.random() * LUXURY_GENDERS.length)];
        const namesList = LUXURY_NAMES[randomGender];
        const randomName = namesList[Math.floor(Math.random() * namesList.length)] + ' ' + (Math.floor(Math.random() * 90) + 10);
        const age = Math.floor(Math.random() * 25) + 25;
        const occupation = LUXURY_OCCUPATIONS[Math.floor(Math.random() * LUXURY_OCCUPATIONS.length)];
        const location = LUXURY_LOCATIONS[Math.floor(Math.random() * LUXURY_LOCATIONS.length)];
        const netWorth = LUXURY_NET_WORTHS[Math.floor(Math.random() * LUXURY_NET_WORTHS.length)];
        const bio = LUXURY_BIOS[Math.floor(Math.random() * LUXURY_BIOS.length)];
        const hobbies = LUXURY_HOBBIES[Math.floor(Math.random() * LUXURY_HOBBIES.length)];
        
        let avatars = NB_AVATARS;
        if (randomGender === 'Female') avatars = FEMALE_AVATARS;
        if (randomGender === 'Male') avatars = MALE_AVATARS;
        const avatarUrl = avatars[Math.floor(Math.random() * avatars.length)] + `&sig=${Math.floor(Math.random() * 1000)}`;

        const newMember = {
          fullName: randomName,
          age,
          gender: randomGender,
          occupation,
          netWorth,
          bio,
          avatarUrl,
          location,
          hobbies,
          isFeatured: true
        };
        await axios.post('/api/members', newMember);
      }
      setSuccessMsg('Bulk society members successfully admitted into Aurelia Club.');
      fetchMembers();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      setError('An error occurred during bulk society induction.');
    } finally {
      setLoading(false);
    }
  };

  // Populate arbitrary simulated communication (Winks)
  const handleGenerateSimulatedInteractions = async () => {
    if (members.length < 2) {
      setError('At least 2 members are required in the society catalog to simulate correspondence.');
      return;
    }
    try {
      setLoading(true);
      const messages = [
        "I’d love to reserve a corner table at The Caviar Kaspia to discuss your latest gallery collection.",
        "Your taste in vintage sports cars is absolutely impeccable. Shall we cruise the coastal roads?",
        "Are you attending the charity gala in Geneva next month?",
        "An absolutely stunning profile. Let’s request a private lounge introduction.",
        "A true connoisseur. I would be honored to share an extraordinary vintage bottle with you.",
        "Your recent venture project sounds groundbreaking. Let’s talk over espresso in Chelsea."
      ];

      // Create 4 simulated winks
      for (let i = 0; i < 4; i++) {
        const sender = members[Math.floor(Math.random() * members.length)];
        let receiver = members[Math.floor(Math.random() * members.length)];
        while (sender._id === receiver._id) {
          receiver = members[Math.floor(Math.random() * members.length)];
        }

        const winkData = {
          senderId: sender._id,
          receiverId: receiver._id,
          message: messages[Math.floor(Math.random() * messages.length)],
          status: 'pending',
          timestamp: new Date()
        };
        await axios.post('/api/winks', winkData);
      }

      setSuccessMsg('Simulated high-class interactions and invitations have been injected into the communication network.');
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      setError('Failed to generate simulated high-society interactions.');
    } finally {
      setLoading(false);
    }
  };

  // Submit hand-crafted member (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.occupation || !formData.location) {
      setError('Name, Occupation, and Location are strictly required fields.');
      return;
    }

    try {
      setError('');
      if (editingId) {
        // Edit Mode
        await axios.put(`/api/members/${editingId}`, formData);
        setSuccessMsg(`Profile of ${formData.fullName} successfully updated.`);
      } else {
        // Create Mode
        const finalForm = {
          ...formData,
          avatarUrl: formData.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600'
        };
        await axios.post('/api/members', finalForm);
        setSuccessMsg(`Custom high-society member ${formData.fullName} successfully admitted.`);
      }

      // Reset Form state
      setFormData({
        fullName: '',
        age: 32,
        gender: 'Female',
        occupation: '',
        netWorth: '',
        bio: '',
        avatarUrl: '',
        location: '',
        hobbies: '',
        isFeatured: true
      });
      setEditingId(null);
      fetchMembers();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      setError('Failed to save high-society profile.');
    }
  };

  const handleEditClick = (member) => {
    setEditingId(member._id);
    setFormData({
      fullName: member.fullName,
      age: member.age || 30,
      gender: member.gender || 'Female',
      occupation: member.occupation || '',
      netWorth: member.netWorth || '',
      bio: member.bio || '',
      avatarUrl: member.avatarUrl || '',
      location: member.location || '',
      hobbies: member.hobbies || '',
      isFeatured: member.isFeatured ?? true
    });
    // Scroll smoothly to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteMember = async (id) => {
    if (!window.confirm('Are you absolutely certain you wish to revoke membership for this elite guest?')) return;
    try {
      setError('');
      await axios.delete(`/api/members/${id}`);
      setSuccessMsg('Membership successfully revoked.');
      fetchMembers();
      setTimeout(() => setSuccessMsg(''), 5000);
    } catch (err) {
      setError('Could not revoke selected membership.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Elegantly styled high-society header */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-900/50 bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/20 p-8 md:p-12 mb-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-500 font-bold font-mono">
            Aurelia Concierge Portal
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-semibold text-slate-100 mt-2 mb-4 tracking-wide">
            High-Society Administration
          </h1>
          <p className="text-slate-400 max-w-2xl text-sm md:text-base leading-relaxed">
            Curated controls to orchestrate Aurelia's digital private club. Easily seed rich high-fidelity simulated profiles, generate arbitrary romantic correspondence, and manage exclusive memberships.
          </p>

          {/* Quick Simulated Actions */}
          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={handleSeedSingle}
              className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-semibold rounded-lg text-xs tracking-wider uppercase transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-amber-600/20"
            >
              ✦ Induct 1 Elite Member
            </button>
            <button
              onClick={handleSeedBulk}
              className="px-6 py-3 bg-slate-900 border border-amber-800/60 hover:bg-slate-800 text-amber-400 font-medium rounded-lg text-xs tracking-wider uppercase transition-all duration-300"
            >
              ✦ Seed Bulk Members (x5)
            </button>
            <button
              onClick={handleGenerateSimulatedInteractions}
              className="px-6 py-3 bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 font-medium rounded-lg text-xs tracking-wider uppercase transition-all duration-300"
            >
              ✉ Simulate Premium Correspondence
            </button>
          </div>
        </div>
      </div>

      {/* Messages Feedbacks */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-200 text-sm flex items-center gap-3">
          <span className="text-lg">✕</span>
          <p>{error}</p>
        </div>
      )}

      {successMsg && (
        <div className="mb-6 p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-sm flex items-center gap-3 shadow-lg animate-pulse">
          <span className="text-lg">✦</span>
          <p>{successMsg}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Custom Membership Form (Create / Edit) - Column Span 5 */}
        <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-xl p-6 shadow-xl sticky top-28">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <h3 className="font-serif text-lg text-amber-200 font-medium tracking-wide">
              {editingId ? 'Edit Membership Credentials' : 'Draft New Elite Membership'}
            </h3>
            {editingId && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setFormData({
                    fullName: '', age: 32, gender: 'Female', occupation: '', netWorth: '', bio: '', avatarUrl: '', location: '', hobbies: '', isFeatured: true
                  });
                }}
                className="text-xs text-slate-400 hover:text-amber-400 transition"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                placeholder="e.g. Lady Vivienne Kensington"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Age</label>
                <input
                  type="number"
                  min="18"
                  max="100"
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: Number(e.target.value)})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Gender Selection</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-Binary">Non-Binary</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Elite Occupation *</label>
                <input
                  type="text"
                  required
                  value={formData.occupation}
                  onChange={(e) => setFormData({...formData, occupation: e.target.value})}
                  placeholder="e.g. Fine Art Appraiser"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Net Worth Range</label>
                <input
                  type="text"
                  value={formData.netWorth}
                  onChange={(e) => setFormData({...formData, netWorth: e.target.value})}
                  placeholder="e.g. $45 Million"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Elite Resort Location *</label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="e.g. St. Moritz, Switzerland"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Avatar Image URL (Optional)</label>
              <input
                type="url"
                value={formData.avatarUrl}
                onChange={(e) => setFormData({...formData, avatarUrl: e.target.value})}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <span className="text-[10px] text-slate-500 mt-1 block">Leave empty to auto-assign premium portrait.</span>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">High-Society Biography</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                placeholder="Describe their elegant nature, luxury expectations, and lifestyle..."
                rows="3"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Refined Hobbies & Passionates</label>
              <input
                type="text"
                value={formData.hobbies}
                onChange={(e) => setFormData({...formData, hobbies: e.target.value})}
                placeholder="e.g. Polo, Classical Piano, Yachting"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 py-2">
              <input
                type="checkbox"
                id="isFeatured"
                checked={formData.isFeatured}
                onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
                className="w-4 h-4 accent-amber-500 rounded bg-slate-950 border-slate-800"
              />
              <label htmlFor="isFeatured" className="text-xs text-slate-300 cursor-pointer select-none">
                Recommend & Feature in Grand Gallery Header
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-widest transition-all duration-300 mt-2"
            >
              {editingId ? '✦ Update Elite Credentials' : '✦ Verify & Induct Member'}
            </button>
          </form>
        </div>

        {/* Existing Club Members List - Column Span 7 */}
        <div className="lg:col-span-7 bg-slate-900/50 border border-slate-800 rounded-xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <div>
              <h3 className="font-serif text-lg text-slate-200 font-medium tracking-wide">
                Elite Catalog Roster
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Currently holding {members.length} verified high-society memberships
              </p>
            </div>
            <button
              onClick={fetchMembers}
              className="p-2 text-amber-400 hover:text-amber-300 hover:bg-slate-800 rounded-lg transition"
              title="Refresh Roster"
            >
              🔄
            </button>
          </div>

          {loading ? (
            <div className="py-20 text-center">
              <div className="w-10 h-10 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-xs text-slate-400 tracking-widest uppercase">Consulting Registry...</p>
            </div>
          ) : members.length === 0 ? (
            <div className="py-16 text-center border border-dashed border-slate-800 rounded-lg">
              <p className="text-slate-400 text-sm mb-4">The grand salon is currently empty.</p>
              <button
                onClick={handleSeedBulk}
                className="px-5 py-2 bg-amber-500/15 border border-amber-500/30 text-amber-300 rounded-lg text-xs font-semibold hover:bg-amber-500/25 transition"
              >
                Induct First 5 Society Profiles
              </button>
            </div>
          ) : (
            <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
              {members.map((member) => (
                <div
                  key={member._id}
                  className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-slate-950 border border-slate-800/80 rounded-lg hover:border-amber-500/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={member.avatarUrl}
                      alt={member.fullName}
                      className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/20 group-hover:border-amber-500/50 transition-colors"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600';
                      }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif font-medium text-slate-100 group-hover:text-amber-200 transition-colors">
                          {member.fullName}
                        </h4>
                        <span className="text-xs text-slate-400">({member.age})</span>
                        {member.isFeatured && (
                          <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/20 font-mono">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{member.occupation}</p>
                      <p className="text-[11px] text-amber-500/80 font-mono mt-1">
                        {member.location} • {member.netWorth || 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 border-slate-900 pt-3 sm:pt-0">
                    <button
                      onClick={() => handleEditClick(member)}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 rounded text-xs transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteMember(member._id)}
                      className="px-3 py-1.5 bg-red-950/20 hover:bg-red-950/60 text-red-400 rounded text-xs transition border border-red-900/30"
                    >
                      Revoke
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Admin Disclaimer Footer */}
      <div className="mt-16 text-center border-t border-slate-900 pt-8">
        <p className="text-[11px] text-slate-500 uppercase tracking-[0.2em] font-mono">
          Aurelia Concierge System • Strictly Confidential • High-Society Protocols Apply
        </p>
      </div>

    </div>
  );
}