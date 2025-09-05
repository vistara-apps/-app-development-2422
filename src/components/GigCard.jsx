import React from 'react';
import { ExternalLink, Calendar, DollarSign, CheckCircle } from 'lucide-react';

const GigCard = ({ gig }) => {
  const handleGigClick = () => {
    window.open(gig.url, '_blank');
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6 hover:bg-white/15 transition-all duration-200 cursor-pointer group"
         onClick={handleGigClick}>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-white group-hover:text-blue-200 transition-colors">
              {gig.title}
            </h3>
            {gig.vetted && (
              <CheckCircle className="w-5 h-5 text-green-400" />
            )}
          </div>
          
          <p className="text-white/70 text-sm mb-3 leading-relaxed">
            {gig.description}
          </p>
        </div>
        
        <ExternalLink className="w-5 h-5 text-white/50 group-hover:text-white transition-colors mt-2 sm:mt-0 sm:ml-4 flex-shrink-0" />
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm">
        <div className="flex items-center space-x-1 text-green-300">
          <DollarSign className="w-4 h-4" />
          <span>{gig.payRate}</span>
        </div>
        
        <div className="flex items-center space-x-1 text-white/60">
          <Calendar className="w-4 h-4" />
          <span>{new Date(gig.postedDate).toLocaleDateString()}</span>
        </div>
        
        <span className="px-2 py-1 bg-white/20 rounded-full text-white/80 text-xs">
          {gig.category}
        </span>
        
        <span className="px-2 py-1 bg-blue-500/30 rounded-full text-blue-200 text-xs">
          {gig.source}
        </span>
      </div>
    </div>
  );
};

export default GigCard;