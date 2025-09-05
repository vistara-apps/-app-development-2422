import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import SkillCard from './SkillCard';
import { mockSkillGuides } from '../data/mockData';

const SkillsView = () => {
  const [selectedGuide, setSelectedGuide] = useState(null);

  const handleContentAccess = (guide) => {
    setSelectedGuide(guide);
  };

  if (selectedGuide) {
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedGuide(null)}
          className="text-blue-300 hover:text-blue-200 underline mb-4"
        >
          ← Back to Skill Guides
        </button>
        
        <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <BookOpen className="w-6 h-6 text-blue-300" />
            <h1 className="text-2xl font-bold text-white">{selectedGuide.title}</h1>
          </div>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-white/90 leading-relaxed">
              {selectedGuide.content}
            </p>
            
            {selectedGuide.isPremium && (
              <div className="mt-8 p-4 bg-purple-500/20 rounded-lg border border-purple-400/30">
                <h3 className="text-lg font-semibold text-purple-200 mb-2">Premium Content</h3>
                <p className="text-purple-100/80 text-sm">
                  This is a preview of the premium guide content. The full guide includes:
                </p>
                <ul className="mt-2 text-purple-100/80 text-sm space-y-1">
                  <li>• Step-by-step tutorials</li>
                  <li>• Real-world examples</li>
                  <li>• Templates and resources</li>
                  <li>• Community access</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Micro-Skill Guides</h1>
        <p className="text-white/70">Learn in-demand skills to start earning online</p>
      </div>

      {/* Guides Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {mockSkillGuides.map(guide => (
          <SkillCard 
            key={guide.guideId} 
            guide={guide} 
            onContentAccess={handleContentAccess}
          />
        ))}
      </div>

      {/* Info Box */}
      <div className="bg-blue-500/20 backdrop-blur-md rounded-lg border border-blue-400/30 p-6">
        <h3 className="text-lg font-semibold text-blue-200 mb-2">Why Micro-Skills?</h3>
        <p className="text-blue-100/80 text-sm leading-relaxed">
          Our micro-skill guides are designed to get you earning quickly. Each guide focuses on one specific, 
          actionable skill that you can master and monetize within days, not months.
        </p>
      </div>
    </div>
  );
};

export default SkillsView;