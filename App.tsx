
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import PasswordModal from './components/PasswordModal';
import { User, ProfileId } from './types';
import { PROFILES } from './constants';
import { SharedDataProvider } from './context/SharedDataContext';

const LOCAL_STORAGE_KEY_PROFILES = 'couple-mood-app-profiles';

function App() {
  const [profiles, setProfiles] = useState<Record<ProfileId, User>>(() => {
     try {
      const storedProfiles = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILES);
      if (storedProfiles) {
        const parsedProfiles = JSON.parse(storedProfiles);
        // Ensure the base data from constants is merged with stored data
        return {
            sekerliKola: { ...PROFILES.sekerliKola, ...parsedProfiles.sekerliKola },
            ardagorsoyy: { ...PROFILES.ardagorsoyy, ...parsedProfiles.ardagorsoyy },
        };
      }
    } catch (error) {
      console.error("Failed to load profiles from localStorage", error);
    }
    return PROFILES;
  });
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<User | null>(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const handleProfileSelect = useCallback((profileId: ProfileId) => {
    const profile = profiles[profileId];
    if (profile) {
      setSelectedProfile(profile);
      setIsPasswordModalOpen(true);
    }
  }, [profiles]);

  const handleLoginSuccess = useCallback(() => {
    setCurrentUser(selectedProfile);
    setIsPasswordModalOpen(false);
  }, [selectedProfile]);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setSelectedProfile(null);
  }, []);
  
  const handlePasswordReset = (profileId: ProfileId, newPassword: string) => {
    const updatedProfiles = {
      ...profiles,
      [profileId]: {
        ...profiles[profileId],
        password: newPassword
      }
    };
    setProfiles(updatedProfiles);
    localStorage.setItem(LOCAL_STORAGE_KEY_PROFILES, JSON.stringify(updatedProfiles));
    setIsPasswordModalOpen(false);
  };


  const partner = useMemo(() => {
    if (!currentUser) return null;
    const partnerId = currentUser.id === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola';
    return profiles[partnerId];
  }, [currentUser, profiles]);

  if (!currentUser || !partner) {
    return (
      <>
        <LoginScreen profiles={profiles} onProfileSelect={handleProfileSelect} />
        {isPasswordModalOpen && selectedProfile && (
          <PasswordModal
            profile={selectedProfile}
            onClose={() => setIsPasswordModalOpen(false)}
            onSuccess={handleLoginSuccess}
            onPasswordReset={handlePasswordReset}
          />
        )}
      </>
    );
  }

  return (
    <SharedDataProvider initialProfiles={profiles}>
      <Dashboard currentUser={currentUser} partner={partner} onLogout={handleLogout} />
    </SharedDataProvider>
  );
}

export default App;