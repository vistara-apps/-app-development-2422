import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import GigsView from './components/GigsView';
import SkillsView from './components/SkillsView';
import PitchGenerator from './components/PitchGenerator';

function App() {
  const [activeTab, setActiveTab] = useState('gigs');
  const { isConnected } = useAccount();

  const renderContent = () => {
    switch (activeTab) {
      case 'gigs':
        return <GigsView />;
      case 'skills':
        return <SkillsView />;
      case 'profile':
        return <PitchGenerator />;
      default:
        return <GigsView />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {!isConnected && (
        <div className="mb-6 bg-yellow-500/20 backdrop-blur-md rounded-lg border border-yellow-400/30 p-4">
          <p className="text-yellow-100 text-sm">
            👆 Connect your wallet to unlock premium features and make payments for skill guides.
          </p>
        </div>
      )}
      
      {renderContent()}
    </AppShell>
  );
}

export default App;