import React, { useState } from 'react';
import { User } from '../types';
import { useSharedData } from '../hooks/useSharedData';

interface ProfileCustomizationModalProps {
  currentUser: User;
  onClose: () => void;
}

const ProfileCustomizationModal: React.FC<ProfileCustomizationModalProps> = ({ currentUser, onClose }) => {
  const { profiles, updateProfile } = useSharedData();
  const userProfile = profiles[currentUser.id];
  
  const [name, setName] = useState(userProfile.name);

  const generateNewAvatar = () => {
    const seed = Math.random().toString(36).substring(7);
    const isMale = currentUser.id === 'ardagorsoyy';
    const style = isMale ? 'adventurer-neutral' : 'adventurer';
    const backgroundColors = isMale 
      ? 'bbf7d0,bae6fd,d1d4f9,f3e2c6' 
      : 'f0abfc,ffdfbf,ffd5dc,c0aede,d1d4f9';
    const newAvatarUrl = `https://api.dicebear.com/8.x/${style}/svg?seed=${seed}&backgroundColor=${backgroundColors}`;
    updateProfile(currentUser.id, { avatar: newAvatarUrl });
  };

  const handleSave = () => {
    if (name.trim()) {
      updateProfile(currentUser.id, { name: name.trim() });
      onClose();
    }
  };
  
  const commonInputClasses = "mt-1 block w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-white";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-6 shadow-2xl w-full max-w-sm">
        <h2 className="text-2xl font-bold text-gray-200 mb-6 text-center">Profili Düzenle</h2>
        
        <div className="flex flex-col items-center gap-4 mb-6">
            <img src={userProfile.avatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover border-4 border-purple-400" />
            <button onClick={generateNewAvatar} className="bg-gray-700 text-gray-200 font-semibold py-2 px-4 rounded-lg hover:bg-gray-600 transition-all text-sm">
                Yeni Avatar Üret
            </button>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-400">Görünür Ad</label>
            <input 
              type="text" 
              id="name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className={commonInputClasses}
            />
          </div>
        </div>

        <div className="flex gap-4 pt-6">
          <button type="button" onClick={onClose} className="w-full justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-gray-700 text-base font-medium text-white hover:bg-gray-600">
            İptal
          </button>
          <button type="button" onClick={handleSave} className="w-full justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-purple-600 text-base font-medium text-white hover:bg-purple-700">
            Kaydet
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCustomizationModal;