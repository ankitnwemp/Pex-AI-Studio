
import React from 'react';

interface LandingProps {
  onLogin: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="text-4xl font-bold tracking-tighter text-[#004526]">
            BCG <span className="font-light text-slate-400">| PEx AI</span>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Your GenAI Assistant for crafting winning proposal
          </h1>
          <p className="text-gray-600 text-sm leading-relaxed">
            Discussing costs with a client can be complex. But with your GenAI Assistant, equipped with top-notch data and a reliable strategy, you'll be ready to create winning proposals in no time.
          </p>
        </div>

        <button
          onClick={onLogin}
          className="w-full flex items-center justify-center bg-[#004526] text-white font-semibold py-3 px-6 rounded-md hover:bg-[#00351d] transition-colors shadow-lg shadow-green-900/10"
        >
          <span className="mr-2">➔</span> Sign in with SSO
        </button>

        <div className="pt-12 text-xs text-gray-400 border-t border-gray-100">
          © 2024 Boston Consulting Group. All Rights Reserved.
        </div>
      </div>
    </div>
  );
};
