import React from 'react';
import { ProfileId, User } from '../types';
import HeartIcon from './icons/HeartIcon';
import HowToUseCard from './HowToUseCard';

interface LoginScreenProps {
  profiles: Record<ProfileId, User>;
  onProfileSelect: (profileId: ProfileId) => void;
}

interface ProfileCardProps {
  profile: User;
  onClick: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onClick }) => (
  <div
    onClick={onClick}
    className="w-48 h-56 bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 cursor-pointer group transform transition-all duration-300 hover:scale-105 hover:border-purple-400/50"
  >
    <img
      src={profile.avatar}
      alt={profile.name}
      className="w-24 h-24 rounded-full object-cover border-4 border-transparent group-hover:border-purple-300 transition-all duration-300 shadow-lg"
    />
    <h2 className="text-xl font-semibold text-gray-200 group-hover:text-white transition-colors duration-300">{profile.name}</h2>
  </div>
);

const LoginScreen: React.FC<LoginScreenProps> = ({ profiles, onProfileSelect }) => {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center p-4 text-white space-y-12">
      <div className="flex flex-col items-center justify-center">
        <div className="w-24 h-24 mb-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-lg">
          <HeartIcon className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Bugün Modun Nasıl?</h1>
        <h2 className="text-lg md:text-xl text-gray-400 mb-12 font-light">Profilini seç ve başla 💖</h2>
        <div className="flex flex-col md:flex-row gap-8">
          <ProfileCard profile={profiles.sekerliKola} onClick={() => onProfileSelect('sekerliKola')} />
          <ProfileCard profile={profiles.ardagorsoyy} onClick={() => onProfileSelect('ardagorsoyy')} />
        </div>
      </div>
      <div className="w-full max-w-2xl">
        <HowToUseCard />
      </div>
    </div>
  );
};

export default LoginScreen;