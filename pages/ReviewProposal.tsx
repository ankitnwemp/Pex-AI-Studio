
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, ShieldCheck, Zap, Send, FileText, Download } from 'lucide-react';
import { dbService } from '../services/dbService';

export const ReviewProposal: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [chatMessage, setChatMessage] = useState('');
  const [history, setHistory] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { 
      role: 'assistant', 
      content: "Welcome! Let's review your proposal together.\n\nI'll assess it using two key benchmarks:\n1. Proposal Evaluation Rubric -> Structured criteria for clarity, storyline, and framing.\n2. Proposal Building Blocks -> BCG's best practices for crafting winning proposals."
    }
  ]);

  const handleSend = () => {
    if (!chatMessage.trim()) return;
    const msg = chatMessage;
    setChatMessage('');
    setHistory(prev => [...prev, { role: 'user', content: msg }]);
    
    // Simulating response
    setTimeout(() => {
      setHistory(prev => [...prev, { role: 'assistant', content: "I've analyzed that section. Your argumentation is strong, but we could improve the differentiation in the 'Why BCG' section by referencing more recent digital retail transformations. Would you like me to pull some relevant benchmarks?" }]);
    }, 1000);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8F9FA]">
      <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button onClick={() => navigate(`/project/${id}`)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Review & Strengthen Proposal</h1>
            <p className="text-xs text-gray-500">Evaluate your proposal against BCG excellence standards</p>
          </div>
        </div>
        <button className="flex items-center bg-[#004526] text-white px-6 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-[#00351d]">
          <Download className="w-4 h-4 mr-2" />
          Export to PPT
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Evaluation Rubric */}
        <div className="w-1/3 bg-white border-r border-gray-200 p-8 overflow-auto space-y-8">
           <div className="space-y-4">
             <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest text-gray-400">Quality Checklist</h3>
             <div className="space-y-4">
               {[
                 { label: 'Strategic Alignment', score: 85, status: 'Strong' },
                 { label: 'Storyline Continuity', score: 62, status: 'Needs Improvement' },
                 { label: 'Client Value Framing', score: 90, status: 'Excellent' },
                 { label: 'Evidence & Proof Points', score: 45, status: 'Critical Gap' }
               ].map(item => (
                 <div key={item.label} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                   <div className="flex justify-between items-center mb-2">
                     <span className="text-sm font-bold text-gray-700">{item.label}</span>
                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                       item.score > 80 ? 'bg-green-100 text-green-700' : 
                       item.score > 60 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                     }`}>
                       {item.status}
                     </span>
                   </div>
                   <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                     <div className="bg-green-600 h-full" style={{ width: `${item.score}%` }}></div>
                   </div>
                 </div>
               ))}
             </div>
           </div>
        </div>

        {/* Right Side: Chat Assistant */}
        <div className="flex-1 flex flex-col bg-gray-50/50">
          <div className="flex-1 overflow-auto p-8 space-y-6">
            {history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-5 rounded-2xl shadow-sm border ${
                  msg.role === 'user' 
                  ? 'bg-[#004526] text-white border-transparent' 
                  : 'bg-white text-gray-800 border-gray-100'
                }`}>
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-white border-t border-gray-100">
            <div className="max-w-3xl mx-auto relative">
              <input 
                type="text" 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask PEx AI to review a specific section..."
                className="w-full pl-6 pr-14 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-green-500/10 text-sm shadow-inner"
              />
              <button 
                onClick={handleSend}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#004526] text-white rounded-xl hover:bg-[#00351d] transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
