
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Edit3, 
  Calendar, 
  Database, 
  ExternalLink, 
  FileText, 
  MessageSquare, 
  Zap, 
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  FileSearch
} from 'lucide-react';
import { dbService } from '../services/dbService';
import { Project } from '../types';

export const ProjectDashboard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (id) dbService.getProject(id).then(setProject);
  }, [id]);

  if (!project) return <div className="p-10">Project not found.</div>;

  const modules = [
    { 
      title: 'Build proposal', 
      desc: 'Gather input, adapt frameworks, and refine pricing.',
      icon: Database,
      path: 'build',
      status: 'In Progress',
      color: 'blue'
    },
    { 
      title: 'Review & strengthen proposal', 
      desc: 'Check best practices and storyline clarity.',
      icon: ShieldCheck,
      path: 'review',
      status: 'Not Started',
      color: 'green'
    },
    { 
      title: 'Refine & practice pitch', 
      desc: 'Write script, assign roles, and rehearse.',
      icon: TrendingUp,
      path: 'refine',
      status: 'Not Started',
      color: 'purple'
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10">
      {/* Hero Header */}
      <div className="flex justify-between items-start">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="text-[#004526] font-bold text-lg">{project.client}</span>
            <span className="text-gray-300 font-light">|</span>
            <span className="text-gray-500 font-medium">#{id}</span>
          </div>
          <div className="flex items-center space-x-4">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{project.title}</h1>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <Edit3 className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Due: {project.dueDate}
            </div>
            <div className="flex items-center">
              <div className={`w-2 h-2 rounded-full mr-2 ${project.status === 'In Progress' ? 'bg-orange-400' : 'bg-green-400'}`} />
              Status: {project.status}
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
           <Link 
            to={`/project/${id}/build`}
            className="bg-[#004526] text-white px-6 py-2 rounded-lg font-semibold flex items-center shadow-md hover:bg-[#00351d] transition-all"
           >
             <Zap className="w-4 h-4 mr-2" />
             Auto Run
           </Link>
           <button className="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-lg font-semibold flex items-center shadow-sm hover:bg-gray-50 transition-all">
             <FileText className="w-4 h-4 mr-2 text-red-500" />
             Draft Proposal
             <ExternalLink className="w-3 h-3 ml-2 text-gray-400" />
           </button>
        </div>
      </div>

      {/* Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modules.map((m) => (
          <Link 
            key={m.title}
            to={`/project/${id}/${m.path}`}
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
          >
            <div>
              <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-6 transition-colors group-hover:bg-[#004526] group-hover:text-white`}>
                <m.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{m.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{m.desc}</p>
            </div>
            
            <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex -space-x-2 mr-3">
                  {project.members.map((mem, idx) => (
                    <img key={idx} src={mem.avatar} className="w-6 h-6 rounded-full border-2 border-white" />
                  ))}
                </div>
                <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                  {m.status}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-green-600 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* Knowledge & Saved Content Section */}
      <div className="pt-10 space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          Knowledge & Saved Content
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
             <div className="flex justify-between items-center mb-6">
               <h4 className="font-bold text-gray-900 flex items-center">
                 <FileSearch className="w-5 h-5 mr-2 text-green-600" />
                 Reference Materials
               </h4>
               <span className="text-xs text-gray-400">Select target company and up to 5 peers</span>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Last Updated</div>
                  <div className="text-sm font-semibold">11/11/11</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Number of Files</div>
                  <div className="text-sm font-semibold">24</div>
                </div>
             </div>
           </div>

           <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
             <div className="flex justify-between items-center mb-6">
               <h4 className="font-bold text-gray-900 flex items-center">
                 <Zap className="w-5 h-5 mr-2 text-orange-500" />
                 Saved Content
               </h4>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Last Generated</div>
                  <div className="text-sm font-semibold">11/11/11</div>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="text-[10px] uppercase font-bold text-gray-400 mb-1">Number of Saves</div>
                  <div className="text-sm font-semibold">24</div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
