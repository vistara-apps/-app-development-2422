import React, { useState } from 'react';
import { Wand2, Copy, CheckCircle } from 'lucide-react';
import { mockPitchTemplates } from '../data/mockData';

const PitchGenerator = () => {
  const [selectedSkill, setSelectedSkill] = useState('');
  const [userDetails, setUserDetails] = useState('');
  const [generatedPitch, setGeneratedPitch] = useState('');
  const [copied, setCopied] = useState(false);

  const skills = ['Writing', 'Marketing', 'Design', 'Admin'];

  const generatePitch = () => {
    const template = mockPitchTemplates.find(t => t.skillTag === selectedSkill);
    if (!template) return;

    // Simple template replacement - in production, this would use OpenAI
    let pitch = template.content;
    if (userDetails) {
      pitch = pitch.replace('[YOUR_NICHE]', userDetails || 'your field');
      pitch += `\n\nAdditional details: ${userDetails}`;
    }
    
    setGeneratedPitch(pitch);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPitch);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Profile & Pitch Builder</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Select Your Skill Category
            </label>
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="w-full px-3 py-2 bg-white/20 border border-white/30 rounded-md text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" className="text-gray-800">Choose a skill...</option>
              {skills.map(skill => (
                <option key={skill} value={skill} className="text-gray-800">{skill}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Your Experience & Skills
            </label>
            <textarea
              value={userDetails}
              onChange={(e) => setUserDetails(e.target.value)}
              placeholder="Describe your experience, skills, and what makes you unique..."
              className="w-full px-3 py-2 h-24 bg-white/20 border border-white/30 rounded-md text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <button
            onClick={generatePitch}
            disabled={!selectedSkill}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 text-white rounded-md font-medium transition-colors"
          >
            <Wand2 className="w-4 h-4" />
            <span>Generate Pitch</span>
          </button>
        </div>
      </div>

      {generatedPitch && (
        <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Your Generated Pitch</h3>
            <button
              onClick={copyToClipboard}
              className="flex items-center space-x-2 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm transition-colors"
            >
              {copied ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
          
          <div className="bg-white/10 rounded-md p-4 border border-white/20">
            <p className="text-white/90 text-sm leading-relaxed whitespace-pre-line">
              {generatedPitch}
            </p>
          </div>
          
          <p className="text-white/60 text-xs mt-3">
            Tip: Customize this pitch for each job application to increase your success rate.
          </p>
        </div>
      )}
    </div>
  );
};

export default PitchGenerator;