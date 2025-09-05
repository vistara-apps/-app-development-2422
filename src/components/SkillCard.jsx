import React, { useState } from 'react';
import { BookOpen, Lock, Unlock, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SkillCard = ({ guide, onContentAccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [hasAccess, setHasAccess] = useState(!guide.isPremium);
  const { createSession } = usePaymentContext();

  const handleAccess = async () => {
    if (!guide.isPremium) {
      onContentAccess(guide);
      return;
    }

    if (hasAccess) {
      onContentAccess(guide);
      return;
    }

    setIsLoading(true);
    try {
      await createSession(`$${guide.price.toFixed(2)}`);
      setHasAccess(true);
      onContentAccess(guide);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6 hover:bg-white/15 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-blue-300" />
          <h3 className="text-lg font-semibold text-white">{guide.title}</h3>
        </div>
        
        {guide.isPremium ? (
          hasAccess ? <Unlock className="w-5 h-5 text-green-400" /> : <Lock className="w-5 h-5 text-yellow-400" />
        ) : (
          <span className="px-2 py-1 bg-green-500/30 rounded-full text-green-200 text-xs">
            FREE
          </span>
        )}
      </div>

      <p className="text-white/70 text-sm mb-4 leading-relaxed">
        {guide.content}
      </p>

      <div className="flex items-center justify-between">
        <span className="px-2 py-1 bg-white/20 rounded-full text-white/80 text-xs">
          {guide.skillTag}
        </span>

        <div className="flex items-center space-x-3">
          {guide.isPremium && (
            <div className="flex items-center space-x-1 text-green-300">
              <DollarSign className="w-4 h-4" />
              <span className="text-sm">{guide.price.toFixed(2)}</span>
            </div>
          )}
          
          <button
            onClick={handleAccess}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white rounded-md text-sm font-medium transition-colors"
          >
            {isLoading ? 'Processing...' : hasAccess ? 'Read Guide' : 'Purchase Access'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;