import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Send, 
  Search, 
  FileText, 
  Layers, 
  Globe, 
  Database,
  Download,
  MoreVertical,
  CheckCircle2,
  // Added missing Zap icon
  Zap
} from 'lucide-react';
import { dbService } from '../services/dbService';
import { gemini } from '../services/geminiService';
import { KnowledgeItem, Project } from '../types';

export const BuildProposal: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'research' | 'ip' | 'storyline'>('research');
  const [project, setProject] = useState<Project | null>(null);
  const [researchData, setResearchData] = useState<string>('');
  const [knowledge, setKnowledge] = useState<KnowledgeItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'assistant', content: string}[]>([]);

  useEffect(() => {
    if (id) {
      dbService.getProject(id).then(setProject);
      dbService.getKnowledge(id).then(setKnowledge);
    }
  }, [id]);

  const handleRunResearch = async () => {
    setLoading(true);
    try {
      const res = await gemini.generateResearch(project?.proposalContext || 'New Consulting Project');
      setResearchData(res || '');
      setActiveTab('research');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!chatMessage.trim()) return;
    const userMsg = chatMessage;
    setChatMessage('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    
    // Call Gemini using the singleton service
    const response = await gemini.chat(userMsg, []);
    setChatHistory(prev => [...prev, { role: 'assistant', content: response || '' }]);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8F9FA]">
      {/* Sub-Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => navigate(`/project/${id}`)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Build Proposal</h1>
            <div className="flex items-center space-x-4 mt-1">
              <button 
                onClick={() => setActiveTab('research')}
                className={`text-xs font-semibold py-1 border-b-2 transition-colors ${activeTab === 'research' ? 'border-[#004526] text-[#004526]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Client Research
              </button>
              <button 
                onClick={() => setActiveTab('ip')}
                className={`text-xs font-semibold py-1 border-b-2 transition-colors ${activeTab === 'ip' ? 'border-[#004526] text-[#004526]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Key Points (IP Finder)
              </button>
              <button 
                onClick={() => setActiveTab('storyline')}
                className={`text-xs font-semibold py-1 border-b-2 transition-colors ${activeTab === 'storyline' ? 'border-[#004526] text-[#004526]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                Finalized Storyline
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
           <div className="text-right">
             <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">{project?.client}</div>
             <div className="text-[10px] text-gray-500">Updated 11/11/2025</div>
           </div>
           <button className="bg-white border border-gray-200 text-gray-700 px-4 py-1.5 rounded-lg text-xs font-bold flex items-center shadow-sm hover:bg-gray-50 transition-all">
             <FileText className="w-3.5 h-3.5 mr-2 text-red-500" />
             Draft Proposal
           </button>
        </div>
      </div>

      {/* Main Content Split View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Inputs / Forms */}
        <div className="w-1/3 bg-white border-r border-gray-200 overflow-auto p-8 space-y-8">
          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 text-sm">Review the Knowledge Panel for your draft proposal storyline and Improve the Best Practices BCG Proposal Sections to support the PEx AI.</h3>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Hypothesis & Perspectives</label>
                <textarea 
                  placeholder="Add details" 
                  className="w-full h-32 border border-gray-100 bg-gray-50 rounded-lg p-3 text-sm focus:ring-1 focus:ring-green-500"
                ></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Why BCG & Value</label>
                <textarea 
                  placeholder="Add details" 
                  className="w-full h-32 border border-gray-100 bg-gray-50 rounded-lg p-3 text-sm focus:ring-1 focus:ring-green-500"
                ></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Project Approach</label>
                <textarea 
                  placeholder="Add details" 
                  className="w-full h-32 border border-gray-100 bg-gray-50 rounded-lg p-3 text-sm focus:ring-1 focus:ring-green-500"
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: AI Output / Discovery */}
        <div className="flex-1 bg-gray-50 overflow-auto flex flex-col">
          {activeTab === 'research' && (
            <div className="p-8 space-y-6 flex-1">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Research & Context</h2>
                <button 
                  onClick={handleRunResearch}
                  disabled={loading}
                  className="bg-[#004526] text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center shadow-lg shadow-green-900/10 hover:bg-[#00351d] transition-all disabled:opacity-50"
                >
                  <Search className="w-4 h-4 mr-2" />
                  {loading ? 'Analyzing...' : 'Deep Client Research'}
                </button>
              </div>

              {researchData ? (
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm prose prose-sm max-w-none">
                  <div className="whitespace-pre-wrap font-sans text-gray-700 leading-relaxed">
                    {researchData}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-gray-400 space-y-4">
                  <Globe className="w-16 h-16 opacity-10" />
                  <p className="text-sm">Click "Deep Client Research" to generate autonomous intelligence across 7 categories.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'ip' && (
            <div className="p-8 space-y-6 flex-1">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900">Knowledge Discovery</h2>
                <div className="flex space-x-2">
                  <button className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-md font-semibold text-gray-600 hover:bg-gray-50">Filter</button>
                  <button className="text-xs bg-[#004526] text-white px-3 py-1.5 rounded-md font-semibold hover:bg-[#00351d]">Save Selected</button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-4 font-bold text-gray-500 uppercase text-[10px]">Title</th>
                      <th className="px-6 py-4 font-bold text-gray-500 uppercase text-[10px]">Module</th>
                      <th className="px-6 py-4 font-bold text-gray-500 uppercase text-[10px]">Proposal Section</th>
                      <th className="px-6 py-4 font-bold text-gray-500 uppercase text-[10px]">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {knowledge.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 flex items-center">
                          <FileText className="w-4 h-4 mr-3 text-red-500" />
                          <span className="font-semibold text-gray-900">{item.title}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-500">{item.module}</td>
                        <td className="px-6 py-4 text-gray-500">
                          <span className="bg-green-50 text-green-700 px-2 py-0.5 rounded-full text-[10px] font-bold">
                            {item.proposalSection}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-gray-300 hover:text-gray-600">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'storyline' && (
            <div className="flex-1 flex flex-col h-full bg-white border-l border-gray-100">
               {/* Chat Header */}
               <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                 <div className="flex items-center space-x-2">
                   <div className="w-8 h-8 rounded-full bg-[#004526] flex items-center justify-center text-white text-xs font-bold">PX</div>
                   <div>
                     <div className="text-sm font-bold text-gray-900">PEx AI Assistant</div>
                     <div className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Always Learning</div>
                   </div>
                 </div>
               </div>

               {/* Chat Messages */}
               <div className="flex-1 overflow-auto p-6 space-y-6">
                 {chatHistory.length === 0 && (
                   <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-sm text-blue-800 space-y-4">
                     <h4 className="font-bold flex items-center">
                       <Zap className="w-4 h-4 mr-2" />
                       Build Your Proposal Storyline
                     </h4>
                     <p>Let's get started on your proposal. Use the form to the left to generate a compelling storyline. I'll help you:</p>
                     <ul className="list-disc pl-5 space-y-1 font-medium">
                       <li>Align with BCG best practices</li>
                       <li>Frame hypotheses clearly</li>
                       <li>Prepare a structured draft for slides</li>
                     </ul>
                   </div>
                 )}

                 {chatHistory.map((msg, i) => (
                   <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                       msg.role === 'user' 
                       ? 'bg-[#004526] text-white shadow-lg shadow-green-900/5' 
                       : 'bg-white border border-gray-100 text-gray-800 shadow-sm'
                     }`}>
                       <div className="whitespace-pre-wrap">{msg.content}</div>
                     </div>
                   </div>
                 ))}
               </div>

               {/* Chat Input */}
               <div className="p-4 border-t border-gray-100 bg-white">
                 <div className="relative flex items-center">
                   <input 
                     type="text" 
                     value={chatMessage}
                     onChange={(e) => setChatMessage(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                     placeholder="Ask anything about your proposal..."
                     className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 text-sm"
                   />
                   <button 
                     onClick={handleSendMessage}
                     className="absolute right-2 p-2 bg-[#004526] text-white rounded-lg hover:bg-[#00351d] transition-colors shadow-sm"
                   >
                     <Send className="w-4 h-4" />
                   </button>
                 </div>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Persistent Footer */}
      <div className="bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between shadow-lg z-20">
        <button 
          onClick={() => setActiveTab('research')}
          className="text-gray-400 text-sm font-semibold hover:text-gray-700 transition-colors"
        >
          Save & Continue Later
        </button>
        <div className="flex space-x-4">
          <button className="px-6 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50">Cancel</button>
          <button 
            onClick={() => navigate(`/project/${id}/review`)}
            className="px-10 py-2 bg-[#004526] text-white rounded-lg text-sm font-bold hover:bg-[#00351d] shadow-lg shadow-green-900/10 transition-all"
          >
            Review & Strengthen
          </button>
        </div>
      </div>
    </div>
  );
};