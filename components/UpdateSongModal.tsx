import React, { useState } from 'react';
import { User } from '../types';
import { useSharedData } from '../hooks/useSharedData';

interface UpdateSongModalProps {
  currentUser: User;
  onClose: () => void;
}

const UpdateSongModal: React.FC<UpdateSongModalProps> = ({ currentUser, onClose }) => {
  const { data, setSharedSong } = useSharedData();
  const [title, setTitle] = useState(data.sharedSong.title || '');
  const [artist, setArtist] = useState(data.sharedSong.artist || '');
  const [url, setUrl] = useState(data.sharedSong.url || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && artist.trim() && url.trim()) {
      setSharedSong({ title, artist, url, addedBy: currentUser.id });
      onClose();
    }
  };
  
  const commonInputClasses = "mt-1 block w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-white";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-6 shadow-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-purple-300 mb-6 text-center">Günün Şarkısını Güncelle</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-400">Şarkı Adı</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className={commonInputClasses} placeholder="Sıfırdan Zirveye" required />
          </div>
          <div>
            <label htmlFor="artist" className="block text-sm font-medium text-gray-400">Sanatçı</label>
            <input type="text" id="artist" value={artist} onChange={(e) => setArtist(e.target.value)} className={commonInputClasses} placeholder="Ati" required />
          </div>
          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-400">URL (Spotify, YouTube, vb.)</label>
            <input type="url" id="url" value={url} onChange={(e) => setUrl(e.target.value)} className={commonInputClasses} placeholder="https://..." required />
          </div>
          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="w-full justify-center rounded-md border border-gray-600 shadow-sm px-4 py-2 bg-gray-700 text-base font-medium text-white hover:bg-gray-600">
              İptal
            </button>
            <button type="submit" className="w-full justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-purple-600 text-base font-medium text-white hover:bg-purple-700">
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateSongModal;