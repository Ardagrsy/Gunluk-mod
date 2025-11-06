import React, { useState, useEffect, useRef } from 'react';
import { User, ProfileId } from '../types';

interface PasswordModalProps {
  profile: User;
  onClose: () => void;
  onSuccess: () => void;
  onPasswordReset: (profileId: ProfileId, newPassword: string) => void;
}

type View = 'login' | 'enterCode' | 'resetPassword';

const RESET_CODE = '0000';

const PasswordModal: React.FC<PasswordModalProps> = ({ profile, onClose, onSuccess, onPasswordReset }) => {
  const [view, setView] = useState<View>('login');
  const [password, setPassword] = useState('');
  const [resetCodeInput, setResetCodeInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [view]);
  
  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === profile.password) {
      onSuccess();
    } else {
      setError('Yanlış şifre, tekrar dene!');
      setPassword('');
      triggerShake();
    }
  };
  
  const handleResetCodeSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(resetCodeInput === RESET_CODE) {
          setView('resetPassword');
          setError('');
      } else {
          setError('Sıfırlama kodu yanlış.');
          setResetCodeInput('');
          triggerShake();
      }
  };
  
  const handleNewPasswordSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if(newPassword.length < 4) {
          setError('Şifre en az 4 karakter olmalı.');
          return;
      }
      if(newPassword !== confirmPassword) {
          setError('Şifreler eşleşmiyor.');
          return;
      }
      onPasswordReset(profile.id, newPassword);
  }
  
  const commonInputClasses = "w-full text-center bg-gray-800 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition text-white px-4 py-3";

  const renderContent = () => {
    switch (view) {
      case 'enterCode':
        return (
          <>
            <h3 className="text-xl font-bold text-gray-200">Şifre Sıfırlama</h3>
            <p className="text-sm text-gray-400 text-center mb-2">Lütfen sıfırlama kodunu girin.</p>
            <form onSubmit={handleResetCodeSubmit} className="w-full flex flex-col gap-4">
              <input ref={inputRef} type="password" value={resetCodeInput} onChange={e => {setResetCodeInput(e.target.value); setError('')}} placeholder="Sıfırlama Kodu" className={commonInputClasses} />
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <div className="flex gap-4">
                <button type="button" onClick={() => setView('login')} className="w-full bg-gray-600 text-gray-200 font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition-all">Geri</button>
                <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-all">Onayla</button>
              </div>
            </form>
          </>
        );
      case 'resetPassword':
        return (
          <>
            <h3 className="text-xl font-bold text-gray-200">Yeni Şifre Belirle</h3>
            <form onSubmit={handleNewPasswordSubmit} className="w-full flex flex-col gap-4">
              <input ref={inputRef} type="password" value={newPassword} onChange={e => {setNewPassword(e.target.value); setError('')}} placeholder="Yeni Şifre" className={commonInputClasses} />
              <input type="password" value={confirmPassword} onChange={e => {setConfirmPassword(e.target.value); setError('')}} placeholder="Yeni Şifreyi Onayla" className={commonInputClasses} />
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-all">Şifreyi Kaydet</button>
            </form>
          </>
        );
      case 'login':
      default:
        return (
          <>
            <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
            <form onSubmit={handleLoginSubmit} className="w-full flex flex-col gap-4">
              <input ref={inputRef} type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} placeholder="Şifreni gir" className={commonInputClasses} />
              {error && <p className="text-red-400 text-sm text-center">{error}</p>}
              <div className="flex gap-4">
                <button type="button" onClick={onClose} className="w-full bg-gray-600 text-gray-200 font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition-all">İptal</button>
                <button type="submit" className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-all">Giriş</button>
              </div>
            </form>
            <button onClick={() => { setView('enterCode'); setError(''); }} className="text-sm text-gray-400 hover:text-purple-300 transition-colors mt-2">Şifremi Unuttum</button>
          </>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 backdrop-blur-sm p-4">
      <div className={`bg-gray-900 border border-purple-500/30 rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-4 w-80 transform transition-transform duration-300 ${shake ? 'animate-shake' : ''}`}>
        <img src={profile.avatar} alt={profile.name} className="w-24 h-24 rounded-full object-cover border-4 border-purple-400 mb-2" />
        {renderContent()}
      </div>
      <style>{`
        @keyframes shake { 10%, 90% { transform: translate3d(-1px, 0, 0); } 20%, 80% { transform: translate3d(2px, 0, 0); } 30%, 50%, 70% { transform: translate3d(-4px, 0, 0); } 40%, 60% { transform: translate3d(4px, 0, 0); } }
        .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
      `}</style>
    </div>
  );
};

export default PasswordModal;