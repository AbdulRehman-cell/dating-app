import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function WinksInbox() {
  const [winks, setWinks] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('received'); // 'received', 'sent', 'accepted'
  
  // Custom response state
  const [replyText, setReplyText] = useState('');
  const [replyingToId, setReplyingToId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch both winks and members to correlate names, locations, and images
      const [winksRes, membersRes] = await Promise.all([
        axios.get('/api/winks'),
        axios.get('/api/members')
      ]);

      setWinks(winksRes.data || []);
      setMembers(membersRes.data || []);
    } catch (err) {
      console.error('Error loading inbox data:', err);
      setError('An elegant network delay occurred. Please try again to refresh your high-society inbox.');
    } finally {
      setLoading(false);
    }
  };

  // Helper to find a member details
  const getMemberDetails = (memberId) => {
    const found = members.find(m => m._id === memberId || m.id === memberId);
    if (found) return found;
    
    // Fallback Mock/Placeholder for arbitrary simulated data
    return {
      fullName: 'Anonymous Elite',
      avatarUrl: 'https://picsum.photos/150/150?random=99',
      occupation: 'Global Sovereign Member',
      netWorth: '$50M+',
      location: 'Monaco / Geneva'
    };
  };

  // Update status of a Wink (Accept, Decline, Delete)
  const handleUpdateStatus = async (winkId, newStatus) => {
    try {
      const targetWink = winks.find(w => w._id === winkId);
      if (!targetWink) return;

      const updatedWink = {
        ...targetWink,
        status: newStatus,
        // If they left a response message
        message: replyText ? `${targetWink.message || ''} \n\nResponse: "${replyText}"` : targetWink.message
      };

      await axios.put(`/api/winks/${winkId}`, updatedWink);
      
      // Reset inputs
      setReplyText('');
      setReplyingToId(null);
      
      // Refresh local data
      fetchData();
    } catch (err) {
      console.error('Failed to update interaction:', err);
      alert('Could not update the invitation status. Please try again.');
    }
  };

  // Delete/Rescind a Wink
  const handleDeleteWink = async (winkId) => {
    if (!window.confirm('Are you sure you want to dismiss this elegant connection?')) return;
    try {
      await axios.delete(`/api/winks/${winkId}`);
      fetchData();
    } catch (err) {
      console.error('Failed to delete wink:', err);
    }
  };

  // Filter winks based on active tab
  // (In our simulated system, we assume client is 'Receiver' for received, 'Sender' for sent, and anything status: 'Accepted' as accepted connections)
  const filteredWinks = winks.filter(wink => {
    // Treat 'senderId' as matching a hardcoded client representation "current-user" or simulator,
    // and others as received. Let's make it intuitive for simulated user experience:
    const isSentBySimulator = wink.senderId === 'simulator' || wink.senderId === 'me';
    
    if (activeTab === 'received') {
      return !isSentBySimulator && wink.status !== 'Accepted';
    } else if (activeTab === 'sent') {
      return isSentBySimulator;
    } else if (activeTab === 'accepted') {
      return wink.status === 'Accepted';
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1">
      
      {/* Page Header */}
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-[0.35em] text-amber-500 font-semibold block mb-2">
          Private Communications
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl text-amber-100 tracking-wide font-light mb-4">
          The <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">Aurelia Salon</span>
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-light leading-relaxed">
          Review exquisite invitations, answer confidential proposals, and keep track of your growing circle of high-society connections.
        </p>
      </div>

      {/* Tabs / Filter Navigation */}
      <div className="flex justify-center mb-10">
        <div className="inline-flex p-1 bg-slate-900 border border-amber-900/30 rounded-xl max-w-lg w-full">
          <button
            onClick={() => setActiveTab('received')}
            className={`flex-1 py-3 text-xs sm:text-sm font-medium tracking-wider rounded-lg transition-all duration-300 ${
              activeTab === 'received'
                ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-amber-50 shadow-md shadow-amber-950/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40'
            }`}
          >
            Invitations ({winks.filter(w => w.senderId !== 'simulator' && w.senderId !== 'me' && w.status !== 'Accepted').length})
          </button>
          
          <button
            onClick={() => setActiveTab('sent')}
            className={`flex-1 py-3 text-xs sm:text-sm font-medium tracking-wider rounded-lg transition-all duration-300 ${
              activeTab === 'sent'
                ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-amber-50 shadow-md shadow-amber-950/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40'
            }`}
          >
            My Proposals ({winks.filter(w => w.senderId === 'simulator' || w.senderId === 'me').length})
          </button>

          <button
            onClick={() => setActiveTab('accepted')}
            className={`flex-1 py-3 text-xs sm:text-sm font-medium tracking-wider rounded-lg transition-all duration-300 ${
              activeTab === 'accepted'
                ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-amber-50 shadow-md shadow-amber-950/40 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40'
            }`}
          >
            Connections ({winks.filter(w => w.status === 'Accepted').length})
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-400"></div>
          <p className="mt-4 text-amber-500/80 font-mono text-xs tracking-widest">DECRYPTING ENCRYPTED INTERACTS...</p>
        </div>
      ) : error ? (
        <div className="max-w-md mx-auto text-center p-6 bg-slate-900/60 border border-red-900/40 rounded-xl">
          <p className="text-red-400 text-sm mb-4">{error}</p>
          <button 
            onClick={fetchData}
            className="px-4 py-2 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-lg text-xs hover:bg-amber-500/20"
          >
            Retry Connection
          </button>
        </div>
      ) : filteredWinks.length === 0 ? (
        <div className="max-w-md mx-auto text-center py-16 px-6 bg-slate-900/40 border border-amber-900/20 rounded-2xl">
          <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
            <svg className="w-8 h-8 text-amber-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <h3 className="font-serif text-amber-100 text-lg mb-2">Salon is Quiet</h3>
          <p className="text-slate-400 text-xs font-light mb-6">
            {activeTab === 'received' && "No pending introductions currently. Browse elite society members to start a conversation."}
            {activeTab === 'sent' && "You haven't initiated any proposals yet. Make your first bold move on the gallery."}
            {activeTab === 'accepted' && "No confirmed high-level matches yet. When you or another member accepts a wink, it will appear here."}
          </p>
          <Link 
            to="/" 
            className="inline-block px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg transition-all"
          >
            Browse Members
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {filteredWinks.map((wink) => {
            // Find who this message is with. 
            // If we sent it, display the receiver details. If received, display the sender details.
            const targetId = (wink.senderId === 'simulator' || wink.senderId === 'me') ? wink.receiverId : wink.senderId;
            const targetMember = getMemberDetails(targetId);

            return (
              <div 
                key={wink._id || wink.id} 
                className="bg-slate-900/60 border border-amber-900/25 rounded-2xl p-6 hover:border-amber-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-amber-950/5 flex flex-col justify-between"
              >
                <div>
                  {/* Member Mini-Header */}
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={targetMember.avatarUrl || 'https://picsum.photos/150/150?random=12'} 
                      alt={targetMember.fullName} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/40"
                    />
                    <div>
                      <h3 className="font-serif text-amber-200 text-lg font-semibold tracking-wide">
                        {targetMember.fullName}
                      </h3>
                      <p className="text-amber-500/80 text-[11px] font-mono tracking-wider -mt-0.5">
                        {targetMember.occupation} &bull; {targetMember.netWorth}
                      </p>
                      <p className="text-slate-400 text-xs">
                        {targetMember.location}
                      </p>
                    </div>
                  </div>

                  {/* Message Container */}
                  <div className="bg-slate-950/70 border border-slate-900 rounded-xl p-4 mb-4">
                    <span className="text-[9px] uppercase tracking-wider text-amber-500/60 font-semibold block mb-1">
                      {wink.senderId === 'simulator' || wink.senderId === 'me' ? 'Your proposal:' : 'Received Message:'}
                    </span>
                    <p className="text-slate-300 text-sm italic font-light whitespace-pre-line leading-relaxed">
                      "{wink.message || 'Sent an elegant wink to ignite a connection.'}"
                    </p>
                    {wink.timestamp && (
                      <span className="text-[10px] text-slate-500 block mt-2 font-mono">
                        Sent {new Date(wink.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                </div>

                {/* Status Badge & Actions */}
                <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-light">Status:</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase ${
                      wink.status === 'Accepted' 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                        : wink.status === 'Declined'
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {wink.status || 'Pending'}
                    </span>
                  </div>

                  {/* Dynamic actions based on tab & status */}
                  <div className="flex items-center gap-2">
                    {/* For received pending invitations */}
                    {activeTab === 'received' && wink.status !== 'Accepted' && replyingToId !== wink._id && (
                      <>
                        <button
                          onClick={() => setReplyingToId(wink._id)}
                          className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-semibold text-xs rounded-lg transition-all"
                        >
                          Accept & Reply
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(wink._id, 'Declined')}
                          className="px-3 py-1.5 bg-slate-950 border border-red-900/40 text-red-400 hover:bg-red-500/10 text-xs rounded-lg transition-all"
                        >
                          Decline
                        </button>
                      </>
                    )}

                    {/* For sent invitations */}
                    {activeTab === 'sent' && (
                      <button
                        onClick={() => handleDeleteWink(wink._id)}
                        className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 hover:underline"
                      >
                        Rescind Proposal
                      </button>
                    )}

                    {/* Connection page links */}
                    {wink.status === 'Accepted' && (
                      <div className="flex items-center gap-2">
                        <Link 
                          to={`/member/${targetId}`}
                          className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs transition-all"
                        >
                          View Elite Profile
                        </Link>
                        <button
                          onClick={() => handleDeleteWink(wink._id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                          title="Remove Connection"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Inline response message form */}
                {replyingToId === wink._id && (
                  <div className="mt-4 p-4 bg-slate-950 rounded-xl border border-amber-500/30 animate-fadeIn">
                    <label className="block text-xs text-amber-400 font-medium mb-1.5">
                      Write your reply message:
                    </label>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="e.g., I would be absolutely delighted to schedule a rendezvous at the yacht club..."
                      rows="3"
                      className="w-full bg-slate-900 border border-amber-900/40 rounded-lg p-2 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors mb-3"
                    ></textarea>
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => {
                          setReplyingToId(null);
                          setReplyText('');
                        }}
                        className="px-3 py-1 bg-slate-800 text-slate-400 text-xs rounded-md hover:text-slate-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(wink._id, 'Accepted')}
                        className="px-4 py-1 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs rounded-md hover:from-amber-600 hover:to-amber-700"
                      >
                        Send & Confirm Match
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Luxury Footer Note */}
      <div className="mt-20 border-t border-amber-900/20 pt-8 text-center">
        <p className="text-[10px] tracking-[0.2em] text-amber-500/40 uppercase">
          Aurelia Encryption Protocols &bull; End-to-End Elite Privacy Assured
        </p>
      </div>
    </div>
  );
}