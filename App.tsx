import React, { useState, useEffect } from 'react';
import { ViewState, UserProfile } from './types';
import { Layout } from './components/Layout';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { ChatInterface } from './components/ChatInterface';
import { Synastry } from './components/Synastry';

const App = () => {
  const [view, setView] = useState<ViewState>('onboarding');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Load profile from local storage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('sw_profile');
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
      setView('dashboard');
    }
  }, []);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('sw_profile', JSON.stringify(profile));
    setView('dashboard');
  };

  const handleChangeView = (newView: ViewState) => {
    if (newView === 'onboarding') {
        // Confirm before resetting
        if (confirm("确定要重置你的星盘档案吗？历史记录将被清除。")) {
            localStorage.removeItem('sw_profile');
            setUserProfile(null);
            setView('onboarding');
        }
    } else {
        setView(newView);
    }
  };

  if (!userProfile || view === 'onboarding') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <Layout currentView={view} onChangeView={handleChangeView}>
      {view === 'dashboard' && <Dashboard userProfile={userProfile} />}
      {view === 'chat' && <ChatInterface userProfile={userProfile} />}
      {view === 'synastry' && <Synastry userProfile={userProfile} />}
    </Layout>
  );
};

export default App;