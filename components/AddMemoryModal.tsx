import React, { useState, useRef } from 'react';
import { useSharedData } from '../hooks/useSharedData';
import { fileToBase64 } from '../utils/fileUtils';
import { EMOJI_OPTIONS } from '../constants';

interface AddMemoryModalProps {
  onClose: () => void;
}

const AddMemoryModal: React.FC<AddMemoryModalProps> = ({ onClose }) => {
  const { addMemory } = useSharedData();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [emoji, setEmoji] = useState(EMOJI_OPTIONS[0]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhoto(file);
      const base64 = await fileToBase64(file);
      setPhotoPreview(base64);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !photo) {
      setError('Lütfen bir başlık ve fotoğraf ekleyin.');
      return;
    }
    const photoBase64 = await fileToBase64(photo);
    addMemory({ title, description, date, emoji, photoBase64 });
    onClose();
  };
  
  const commonInputClasses = "mt-1 block w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-white";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-900 border border-purple-500/30 rounded-2xl p-6 shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold text-purple-300 mb-6 text-center">Yeni Bir Anı Ekle</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400">Fotoğraf</label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-purple-400"
            >
              {photoPreview ? (
                <img src={photoPreview} alt="Preview" className="h-40 object-contain rounded-md" />
              ) : (
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 4v.01M28 8l4-4h8a4 4 0 014 4v12M20 32h16a4 4 0 004-4V16a4 4 0 00-4-4H20a4 4 0 00-4 4v12a4 4 0 004 4z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-sm text-gray-400">Bir resim seçmek için tıkla</p>
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-400">Başlık</label>
            <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className={commonInputClasses} required />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-400">Açıklama</label>
            <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className={commonInputClasses} />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-400">Tarih</label>
              <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} className={commonInputClasses} required />
            </div>
             <div>
              <label htmlFor="emoji" className="block text-sm font-medium text-gray-400">Emoji</label>
               <select id="emoji" value={emoji} onChange={(e) => setEmoji(e.target.value)} className={commonInputClasses}>
                 {EMOJI_OPTIONS.map(e => <option key={e} className="bg-gray-800">{e}</option>)}
               </select>
            </div>
          </div>
         
          {error && <p className="text-red-500 text-sm">{error}</p>}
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

export default AddMemoryModal;