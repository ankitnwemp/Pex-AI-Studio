
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter, MoreVertical, Clock, Users } from 'lucide-react';
import { dbService } from '../services/dbService';
import { Project } from '../types';

export const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dbService.getProjects().then(data => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="p-10 text-center text-gray-500">Loading projects...</div>;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Proposals</h1>
          <p className="text-sm text-gray-500">Manage and create your proposal projects.</p>
        </div>
        <Link 
          to="/create-project"
          className="bg-[#004526] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#00351d] transition-colors font-medium shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Create New Project
        </Link>
      </div>

      <div className="flex space-x-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/20"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center text-sm font-medium hover:bg-gray-50">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <Link 
            key={project.id}
            to={`/project/${project.id}`}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group relative"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-wider rounded">
                {project.client}
              </span>
              <button className="text-gray-300 hover:text-gray-600">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-2">
              {project.title}
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                Updated {project.lastUpdated}
              </div>
              <div className="flex items-center">
                <Users className="w-3 h-3 mr-1" />
                {project.members.length} Members
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
