import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter States
  const [genderFilter, setGenderFilter] = useState('All');
  const [netWorthFilter, setNetWorthFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFeaturedOnly, setIsFeaturedOnly] = useState(false);

  // Quick Wink Action Modal/States
  const [selectedMember, setSelectedMember] = useState(null);
  const [winkMessage, setWinkMessage] = useState('');
  const [winkSending, setWinkSending] = useState(false);
  const [winkSuccess, setWinkSuccess] = useState(false);
  const [winkError, setWinkError] = useState('');

  // Default VIP status simulated current user
  const clientUser = {
    id: "premium_member_999",
    name: "Viscount Charles"
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get('/api/members');
      setMembers(response.data || []);
    } catch (err) {
      console.error("Error fetching high-society profiles:", err);
      setError("Unable to summon the elite roster at this moment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Pre-populate Database Utility directly via client action if empty
  const populateVipGallery = async () => {
    try {
      setLoading(true);
      const sampleVIPs = [
        {
          fullName: "Lady Anastasia Romanov",
          age: 28,
          gender: "Female",
          occupation: "Fine Art Curator & Philanthropist",
          netWorth: "$45M - $100M",
          bio: "Deep appreciation for Neo-Expressionism, classical polo tournaments, and vintage Bollinger. Seeking an intellectual partner who navigates Monaco as gracefully as a boardroom.",
          avatarUrl: "https://picsum.photos/800/500?random=11",
          location: "Monaco & London",
          isFeatured: true,
          hobbies: "Yachting, Art Collecting, Opera, Equine Breeding"
        },
        {
          fullName: "Sir Maximilian Sterling",
          age: 36,
          gender: "Male",
          occupation: "Hedge Fund Principal & Private Pilot",
          netWorth: "$250M+",
          bio: "Devoted to legacy, design, and high-altitude exploration. I split my seasons between Gstaad chalets and Manhattan penthouses.",
          avatarUrl: "https://picsum.photos/800/500?random=12",
          location: "St. Moritz & New York",
          isFeatured: true,
          hobbies: "Aviation, Sailing, Vintage Horology, Wine Tasting"
        },
        {
          fullName: "Duchess Genevieve de Clermont",
          age: 31,
          gender: "Female",
          occupation: "Couture Fashion House Heiress",
          netWorth: "$120M",
          bio: "Curating a life defined by bespoke design, modern philosophy, and Michelin-starred culinary adventures. Looking for uncompromised ambition.",
          avatarUrl: "https://picsum.photos/800/500?random=13",
          location: "Paris, France",
          isFeatured: true,
          hobbies: "Haute Couture, Polo, Contemporary Art, Archery"
        },
        {
          fullName: "Marcus Vanderbilt III",
          age: 42,
          gender: "Male",
          occupation: "Real Estate Yacht-Port Developer",
          netWorth: "$500M+",
          bio: "Architecting coastal masterworks by day, savoring rare Islay malts by night. True elegance is found in the unspoken codes of loyalty and high standards.",
          avatarUrl: "https://picsum.photos/800/500?random=14",
          location: "Geneva & Palm Beach",
          isFeatured: false,
          hobbies: "Regatta Racing, Offshore Powerboats, Fine Dining"
        },
        {
          fullName: "Amara Al-Sayed",
          age: 29,
          gender: "Female",
          occupation: "Superyacht Designer & Oceanographer",
          netWorth: "$80M",
          bio: "Bringing dynamic spatial harmony to ocean vessels. I seek a peer of unmatched intellect, poise, and curiosity for the deep seas.",
          avatarUrl: "https://picsum.photos/800/500?random=15",
          location: "Dubai & Capri",
          isFeatured: true,
          hobbies: "Scuba Diving, Piano, Yacht Racing, Classic Literature"
        },
        {
          fullName: "Julian Sterling-Cross",
          age: 34,
          gender: "Male",
          occupation: "Quantum Computing Venture Capitalist",
          netWorth: "$150M",
          bio: "Investing in the horizon of technological sovereignty. Unwinding in secluded mountain spas. Seeking a partner to co-author an extraordinary future.",
          avatarUrl: "https://picsum.photos/800/500?random=16",
          location: "Zurich & San Francisco",
          isFeatured: false,
          hobbies: "Skiing, Chess, Modern Architecture, Classical Concertos"
        }
      ];

      for (const vip of sampleVIPs) {
        await axios.post('/api/members', vip);
      }
      fetchMembers();
    } catch (err) {
      console.error("Error seeding members:", err);
      setError("Failed to automatically generate VIP database. Try seeding from the /admin route.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenWinkModal = (member) => {
    setSelectedMember(member);
    setWinkMessage(`Salutations ${member.fullName.split(' ')[0]}. I found your exquisite gallery profile absolutely enchanting. Would you care for an introduction?`);
    setWinkSuccess(false);
    setWinkError('');
  };

  const handleSendWink = async (e) => {
    e.preventDefault();
    if (!winkMessage.trim()) {
      setWinkError('Please compose a sophisticated message to initiate contact.');
      return;
    }

    try {
      setWinkSending(true);
      setWinkError('');

      await axios.post('/api/winks', {
        senderId: clientUser.id,
        receiverId: selectedMember._id,
        message: winkMessage,
        status: "Pending VIP Review",
        timestamp: new Date()
      });

      setWinkSuccess(true);
      setTimeout(() => {
        setSelectedMember(null);
        setWinkSuccess(false);
      }, 2500);
    } catch (err) {
      console.error("Failed to send elite wink:", err);
      setWinkError("We could not deliver your request at this high level. Please try again.");
    } finally {
      setWinkSending(false);
    }
  };

  // Client filtering
  const filteredMembers = members.filter(member => {
    const matchesGender = genderFilter === 'All' || member.gender === genderFilter;
    const matchesFeatured = !isFeaturedOnly || member.isFeatured;
    
    // Simple net worth tier matching
    let matchesNetWorth = true;
    if (netWorthFilter !== 'All') {
      if (netWorthFilter === 'Ultra ($100M+)') {
        matchesNetWorth = member.netWorth?.includes('100M') || member.netWorth?.includes('250M') || member.netWorth?.includes('500M');
      } else {
        matchesNetWorth = !member.netWorth?.includes('100M') && !member.netWorth?.includes('250M') && !member.netWorth?.includes('500M');
      }
    }

    const matchesSearch = !searchQuery ? true : (
      member.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.occupation?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.location?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return matchesGender && matchesFeatured && matchesNetWorth && matchesSearch;
  });

  return (
    <div className="flex-1 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      
      {/* Decorative Ornaments */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-500/5 rounded-full blur-[90px] pointer-events-none" />
      
      {/* Hero Brand Section */}
      <section className="relative pt-16 pb-20 px-4 sm:px-6 lg:px-8 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-[0.2em] mb-6 animate-pulse">
          ✦ Invitation Only ✦
        </div>
        
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-100 leading-none">
          Where <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent">Sovereignty</span> <br className="hidden sm:inline"/>
          Meets Deep Affection
        </h1>
        
        <p className="mt-6 text-sm sm:text-lg text-amber-100/70 max-w-2xl mx-auto font-light leading-relaxed">
          Welcome to <strong className="text-amber-200">Aurelia</strong>, the sovereign social registry of global leaders, high-society heirs, and visionary founders. Browse our strictly vetted, curated profiles.
        </p>

        {/* Dynamic DB Seed Callout if empty */}
        {!loading && members.length === 0 && (
          <div className="mt-12 p-8 rounded-2xl bg-amber-950/40 border border-amber-500/20 max-w-xl mx-auto backdrop-blur-md">
            <h3 className="font-serif text-xl text-amber-200 font-semibold mb-2">No VIP profiles found in current registry</h3>
            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
              To instantly simulate a lush, high-society catalog for your evaluation, click below to seed premium profiles directly.
            </p>
            <button
              onClick={populateVipGallery}
              className="px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-slate-950 text-xs font-bold uppercase tracking-widest rounded-lg shadow-lg shadow-amber-500/20 transition-all duration-300"
            >
              ✦ Instantly Populate Gallery ✦
            </button>
          </div>
        )}
      </section>

      {/* Elegant Filter Registry Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-amber-900/30 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            
            {/* Search Bar */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase tracking-widest text-amber-400/80">Search Directory</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. Monaco, Curator, Yacht..."
                  className="w-full bg-slate-950 border border-amber-950 text-slate-200 placeholder-slate-500 text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Gender Identity */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase tracking-widest text-amber-400/80">Preferred Identity</label>
              <select 
                value={genderFilter} 
                onChange={(e) => setGenderFilter(e.target.value)}
                className="w-full bg-slate-950 border border-amber-950 text-slate-200 text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="All">All Identities</option>
                <option value="Female">Female Members</option>
                <option value="Male">Male Members</option>
                <option value="Non-binary">Non-binary Members</option>
              </select>
            </div>

            {/* Net Worth Tier */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase tracking-widest text-amber-400/80">Sovereign Asset Tier</label>
              <select 
                value={netWorthFilter} 
                onChange={(e) => setNetWorthFilter(e.target.value)}
                className="w-full bg-slate-950 border border-amber-950 text-slate-200 text-sm rounded-lg px-4 py-2.5 focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="All">All Affluent Tiers</option>
                <option value="Luxury ($10M - $100M)">Estates ($10M - $100M)</option>
                <option value="Ultra ($100M+)">Ultra High Net Worth ($100M+)</option>
              </select>
            </div>

            {/* Featured Only Filter Toggle */}
            <div className="flex items-center justify-between h-[46px] bg-slate-950/50 rounded-lg px-4 border border-amber-950/40">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-300">Featured Laureates</span>
              <button 
                onClick={() => setIsFeaturedOnly(!isFeaturedOnly)}
                className={`w-10 h-6 rounded-full p-1 transition-all duration-300 ${isFeaturedOnly ? 'bg-amber-500' : 'bg-slate-800'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-slate-950 transition-all duration-300 ${isFeaturedOnly ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Main Premium Members Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 relative z-10">
        
        {loading && (
          <div className="py-20 text-center space-y-4">
            <div className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-400 rounded-full animate-spin mx-auto" />
            <p className="text-xs font-mono text-amber-400/80 uppercase tracking-widest">Unlocking secure high-society vaults...</p>
          </div>
        )}

        {error && (
          <div className="py-12 bg-red-950/20 border border-red-500/30 rounded-xl p-6 text-center max-w-lg mx-auto">
            <p className="text-red-400 text-sm font-semibold">{error}</p>
            <button 
              onClick={fetchMembers}
              className="mt-4 px-4 py-2 bg-slate-900 border border-amber-500/30 rounded text-xs text-amber-300 hover:bg-slate-800"
            >
              Retry Protocol
            </button>
          </div>
        )}

        {!loading && !error && filteredMembers.length === 0 && members.length > 0 && (
          <div className="py-20 text-center">
            <p className="font-serif text-xl text-amber-200">No Premium Members Match Your Criteria</p>
            <p className="text-xs text-slate-400 mt-2">Try relaxing your ultra-high-net-worth filter options or clear the search field.</p>
            <button 
              onClick={() => { setGenderFilter('All'); setNetWorthFilter('All'); setSearchQuery(''); setIsFeaturedOnly(false); }}
              className="mt-6 text-xs text-amber-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {!loading && !error && filteredMembers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMembers.map((member) => (
              <div 
                key={member._id}
                className="group relative rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-950/50 overflow-hidden shadow-xl hover:shadow-amber-500/5 hover:border-amber-500/30 transition-all duration-500 flex flex-col"
              >
                
                {/* Premium Banner Badge */}
                {member.isFeatured && (
                  <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded bg-slate-950/90 border border-amber-400/40 text-[9px] font-mono uppercase tracking-[0.2em] text-amber-300">
                    ✦ Curated VIP
                  </div>
                )}

                {/* Profile Image Viewport */}
                <div className="relative h-72 w-full overflow-hidden bg-slate-950">
                  <img 
                    src={member.avatarUrl || "https://picsum.photos/800/500?random=20"} 
                    alt={member.fullName}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                  
                  {/* Subtle Name & Location Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-xs font-mono text-amber-400 tracking-wider block mb-1">
                      {member.location}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-slate-100 group-hover:text-amber-200 transition-colors">
                      {member.fullName}
                    </h3>
                  </div>
                </div>

                {/* Profile Meta details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-amber-950/40 pb-2">
                      <span>Age: <strong className="text-slate-200">{member.age}</strong></span>
                      <span>Asset: <strong className="text-amber-300">{member.netWorth || "Classified"}</strong></span>
                    </div>

                    <p className="text-xs text-amber-400/90 font-semibold tracking-wide italic">
                      {member.occupation}
                    </p>

                    <p className="text-slate-300 text-xs line-clamp-3 leading-relaxed">
                      {member.bio || "No biography provided by this high-class member."}
                    </p>

                    {member.hobbies && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {member.hobbies.split(',').slice(0, 3).map((hob, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-amber-900/30 text-amber-100/70 font-mono">
                            {hob.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Connect and Interact Buttons */}
                  <div className="pt-4 grid grid-cols-2 gap-3">
                    <Link 
                      to={`/member/${member._id}`}
                      className="text-center py-2.5 rounded-lg text-xs font-mono uppercase tracking-widest bg-slate-900 hover:bg-slate-800 text-amber-200 border border-amber-900/40 transition-colors"
                    >
                      View Profile
                    </Link>
                    <button 
                      onClick={() => handleOpenWinkModal(member)}
                      className="py-2.5 rounded-lg text-xs font-mono uppercase tracking-widest bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-bold transition-all duration-300"
                    >
                      Send Wink ✦
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Wink Invitation Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-slate-900 rounded-2xl border border-amber-500/30 shadow-2xl p-6 relative overflow-hidden">
            
            <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />
            
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 text-xl font-mono"
            >
              &times;
            </button>

            {winkSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto border border-amber-500/40">
                  <span className="text-amber-400 text-2xl">✦</span>
                </div>
                <h3 className="font-serif text-xl text-amber-200 font-bold">Wink Dispatched Eleganty</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Your luxury introduction request has been registered in the Aurelia security ledger. We will notify you upon positive matching.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendWink} className="space-y-4 pt-4">
                <div className="text-center">
                  <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block mb-1">
                    Initiate Premium Connection
                  </span>
                  <h3 className="font-serif text-2xl text-slate-100 font-bold">
                    To {selectedMember.fullName}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Send a customized bespoke message along with your exclusive credentials.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-amber-300">Bespoke Message</label>
                  <textarea
                    rows={4}
                    value={winkMessage}
                    onChange={(e) => setWinkMessage(e.target.value)}
                    className="w-full bg-slate-950 border border-amber-950 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500 placeholder-slate-600"
                    placeholder="Express your sincere intentions..."
                  />
                  {winkError && <p className="text-red-400 text-xs font-mono">{winkError}</p>}
                </div>

                <div className="bg-slate-950 p-3 rounded-lg border border-amber-900/20 text-[11px] text-slate-400 leading-relaxed">
                  <strong>VIP Privilege:</strong> Your verified high-society net-worth index will be attached as proof of mutual compatibility status.
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMember(null)}
                    className="flex-1 py-3 rounded-lg text-xs font-mono uppercase tracking-widest bg-slate-950 text-slate-300 hover:text-slate-100 border border-slate-800 transition-colors"
                  >
                    Withdraw
                  </button>
                  <button
                    type="submit"
                    disabled={winkSending}
                    className="flex-1 py-3 rounded-lg text-xs font-mono uppercase tracking-widest bg-gradient-to-r from-amber-600 to-amber-400 text-slate-950 font-bold hover:from-amber-500 hover:to-amber-300 transition-all duration-300"
                  >
                    {winkSending ? 'Transmitting...' : 'Send Gold Wink ✦'}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}