import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function MemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [winking, setWinking] = useState(false);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/members/${id}`);
        setMember(data);
      } catch (err) {
        setError('The profile you seek is currently unavailable or restricted.');
      } finally {
        setLoading(false);
      }
    };
    fetchMember();
  }, [id]);

  const handleWink = async () => {
    setWinking(true);
    try {
      await axios.post('/api/winks', {
        receiverId: id,
        message: `An elegant invitation from a fellow elite member.`,
        status: 'pending',
        timestamp: new Date()
      });
      alert('Your presence has been noted. A wink has been sent.');
    } catch (err) {
      alert('Connection failed. Perhaps the elite are busy.');
    } finally {
      setWinking(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-amber-500 animate-pulse font-serif">Awaiting refinement...</div>;
  if (error) return <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-400">{error} <button onClick={() => navigate('/')} className="text-amber-500 border-b border-amber-500">Return to Gallery</button></div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Visuals */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 to-amber-900 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <img 
            src={member.avatarUrl || 'https://picsum.photos/800/500?random=1'} 
            alt={member.fullName}
            className="relative w-full h-[600px] object-cover rounded-2xl shadow-2xl border border-amber-900/30"
          />
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div>
            <h1 className="text-5xl font-serif text-slate-100 mb-2">{member.fullName}</h1>
            <p className="text-amber-500 font-medium tracking-[0.2em] uppercase text-sm">{member.occupation} • {member.location}</p>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 mb-4">The Persona</h3>
            <p className="text-slate-300 leading-relaxed font-light text-lg">{member.bio}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
              <span className="block text-slate-500 text-xs uppercase tracking-widest">Net Worth</span>
              <span className="text-xl text-amber-200">{member.netWorth}</span>
            </div>
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
              <span className="block text-slate-500 text-xs uppercase tracking-widest">Age</span>
              <span className="text-xl text-amber-200">{member.age}</span>
            </div>
          </div>

          <div className="pt-8 flex gap-4">
            <button 
              onClick={handleWink}
              disabled={winking}
              className="flex-1 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold py-4 rounded-lg transition-all shadow-[0_0_20px_rgba(217,119,6,0.3)] disabled:opacity-50"
            >
              {winking ? 'Sending...' : 'Send Exclusive Wink'}
            </button>
            <button 
              onClick={() => navigate('/')}
              className="px-8 border border-slate-700 hover:border-slate-500 rounded-lg text-slate-400 transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}