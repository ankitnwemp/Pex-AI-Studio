
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Upload, ArrowRight, UserPlus, X } from 'lucide-react';
import { dbService } from '../services/dbService';
import { CURRENT_USER } from '../constants';

export const CreateProjectWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    client: '',
    title: '',
    tags: '',
    proposalContext: '',
    dueDate: '2025-11-11'
  });

  const steps = [
    { number: 1, label: 'Upload RFP, Draft Proposal, or Context' },
    { number: 2, label: 'Confirm & Additional Information' },
    { number: 3, label: 'Share & Invite Teammembers' }
  ];

  const handleNext = async () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      setLoading(true);
      const newProject = await dbService.createProject({
        client: formData.client || 'New Client',
        title: formData.title || 'Untitled Proposal',
        tags: formData.tags.split(',').map(t => t.trim()),
        proposalContext: formData.proposalContext,
        dueDate: formData.dueDate,
        members: [CURRENT_USER]
      });
      setTimeout(() => {
        setLoading(false);
        navigate(`/project/${newProject.id}`);
      }, 1000);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Create Proposal</h1>
        <p className="text-gray-500">Add details to your proposal toolkit</p>
      </div>

      {/* Stepper */}
      <div className="relative flex justify-between items-center px-4">
        {/* Connection Lines */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
        <div className={`absolute top-1/2 left-0 h-0.5 bg-green-600 -z-10 -translate-y-1/2 transition-all duration-300`} style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}></div>

        {steps.map((s) => (
          <div key={s.number} className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-colors ${
              step >= s.number ? 'bg-green-600 border-green-200 text-white' : 'bg-white border-gray-100 text-gray-400'
            }`}>
              {step > s.number ? <Check className="w-5 h-5" /> : s.number}
            </div>
            <div className="mt-4 text-[10px] font-semibold uppercase tracking-widest text-gray-500 text-center max-w-[150px]">
              Step {s.number}<br/>
              <span className={`text-[11px] normal-case font-medium ${step === s.number ? 'text-gray-900' : 'text-gray-400'}`}>
                {s.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white border border-gray-200 rounded-2xl p-10 min-h-[400px]">
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <p className="text-sm text-gray-600">Step 1: Upload your Request for Proposal (RFP), Draft Proposal, or any relevant context documents. Make sure the files are in PDF or Word format for compatibility.</p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Upload RFP</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 text-gray-300 mb-2" />
                  <span className="text-sm text-gray-500">Choose file or drag here</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Client Name</label>
                  <input 
                    type="text" 
                    value={formData.client}
                    onChange={(e) => setFormData({...formData, client: e.target.value})}
                    placeholder="Input Client" 
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Proposal Context</label>
                  <input 
                    type="text" 
                    value={formData.proposalContext}
                    onChange={(e) => setFormData({...formData, proposalContext: e.target.value})}
                    placeholder="Describe the proposal" 
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-300">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Proposal Title</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. ERP Digital Transformation" 
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Tags (comma separated)</label>
                <input 
                  type="text" 
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  placeholder="e.g. ERP, Retail, Strategy" 
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-300">
             <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Invite Team Members</label>
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    placeholder="Email address" 
                    className="flex-1 border border-gray-200 rounded-lg p-3 text-sm"
                  />
                  <button className="bg-[#004526] text-white px-6 rounded-lg text-sm font-semibold">Invite</button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Current Team</h4>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <img src={CURRENT_USER.avatar} className="w-10 h-10 rounded-full" />
                    <div>
                      <div className="text-sm font-bold">{CURRENT_USER.name}</div>
                      <div className="text-xs text-gray-500">{CURRENT_USER.email}</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-green-700">Owner</span>
                </div>
              </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center pt-8">
        <button 
          onClick={() => step > 1 ? setStep(step - 1) : navigate('/dashboard')}
          className="px-6 py-2 text-sm font-semibold text-gray-500 hover:text-gray-800 transition-colors"
        >
          {step === 1 ? 'Cancel' : 'Back'}
        </button>
        <button 
          onClick={handleNext}
          disabled={loading}
          className="bg-[#004526] text-white px-10 py-3 rounded-lg font-semibold shadow-lg shadow-green-900/10 hover:bg-[#00351d] transition-all flex items-center disabled:opacity-50"
        >
          {loading ? 'Creating...' : step === 3 ? 'Finish & Create' : 'Next'}
          {!loading && step < 3 && <ArrowRight className="w-4 h-4 ml-2" />}
        </button>
      </div>
    </div>
  );
};
