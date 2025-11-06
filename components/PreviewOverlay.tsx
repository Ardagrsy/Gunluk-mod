import React, { useState, useEffect } from 'react';
import CloseIcon from './icons/CloseIcon';
import OpenInNewIcon from './icons/OpenInNewIcon';

const PreviewOverlay: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if running in an iframe and if the user hasn't dismissed this before
    if (window.self !== window.top && !sessionStorage.getItem('dismissedPreviewOverlay')) {
      setIsVisible(true);
    }
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem('dismissedPreviewOverlay', 'true');
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex justify-center items-center z-[100] p-4">
      <div className="card-bg rounded-2xl p-6 md:p-8 shadow-2xl w-full max-w-md text-center relative border-2 border-purple-500/50">
        <button onClick={handleDismiss} className="absolute top-3 right-3 p-2 rounded-full hover:bg-white/10 transition-colors">
          <CloseIcon className="w-6 h-6 text-gray-400" />
        </button>
        
        <div className="w-16 h-16 mb-5 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg mx-auto">
            <OpenInNewIcon className="w-8 h-8 text-white" />
        </div>

        <h2 className="text-2xl font-bold text-white mb-3">Uygulamayı Yüklemek İçin</h2>
        <p className="text-gray-300 mb-6">
          Bu bir önizleme penceresi. Uygulamayı telefonuna kurmak için, lütfen önizleme çerçevesinin köşesindeki **"Yeni sekmede aç"** düğmesini kullanın.
        </p>

        <div className="bg-black/20 p-4 rounded-lg border border-white/10 mb-6">
            <p className="text-sm text-gray-400 mb-3">Genellikle sağ üst köşede bulunur:</p>
            <div className="h-20 w-full bg-gray-800/50 rounded-lg flex justify-end items-start p-2.5 relative border border-gray-600 ring-2 ring-purple-500/50 ring-offset-2 ring-offset-gray-900">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-500 text-sm italic opacity-60">...uygulama ekranı...</div>
                <div className="bg-purple-600 p-2 rounded-md text-white flex items-center gap-1 animate-pulse shadow-lg shadow-purple-600/50">
                    <OpenInNewIcon className="w-5 h-5" />
                </div>
                <div className="absolute -top-5 -right-3 text-yellow-300 animate-bounce">
                    <svg className="w-8 h-8 transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </div>
            </div>
        </div>

        <button 
          onClick={handleDismiss} 
          className="w-full bg-gray-600 text-gray-200 font-bold py-3 px-4 rounded-lg hover:bg-gray-700 transition-all"
        >
          Anladım
        </button>
      </div>
    </div>
  );
};

export default PreviewOverlay;