import React, { useState, useEffect } from 'react';
import ExternalLinkIcon from './icons/ExternalLinkIcon';
import CopyIcon from './icons/CopyIcon';

const FramebreakBanner: React.FC = () => {
  const [isInFrame, setIsInFrame] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (window.self !== window.top) {
      setIsInFrame(true);
    }
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }).catch(err => {
      console.error('URL kopyalanamadı: ', err);
      alert('Otomatik kopyalama başarısız oldu. Lütfen adresi manuel olarak kopyalayın.');
    });
  };

  if (!isInFrame) {
    return null;
  }

  const url = window.location.href;

  return (
    <div className="absolute top-0 left-0 right-0 bg-purple-800/90 backdrop-blur-sm text-white p-4 text-center shadow-lg z-50 space-y-3">
      <h3 className="font-bold">Uygulamayı Ana Ekrana Ekleyin</h3>
      <p className="text-sm max-w-lg mx-auto">
        Uygulamayı telefonunuza kurmak için aşağıdaki adresi kopyalayıp tarayıcınızda yeni bir sekmede açmanız gerekmektedir.
      </p>
      
      <div className="flex items-center justify-center max-w-sm mx-auto bg-black/30 rounded-full p-1 shadow-inner">
        <input 
          type="text" 
          value={url} 
          readOnly 
          className="flex-grow bg-transparent text-white text-xs px-3 focus:outline-none"
        />
        <button
          onClick={handleCopy}
          className={`flex items-center gap-2 ${isCopied ? 'bg-green-600' : 'bg-purple-600 hover:bg-purple-700'} text-white font-bold py-1.5 px-4 rounded-full transition-all text-sm whitespace-nowrap`}
        >
          <CopyIcon className="w-4 h-4" />
          <span>{isCopied ? 'Kopyalandı!' : 'Kopyala'}</span>
        </button>
      </div>
      <a
          href={url}
          target="_top"
          className="text-xs text-purple-200 hover:underline mt-2 inline-block"
        >
          Veya doğrudan açmayı deneyin ↗
      </a>
    </div>
  );
};

export default FramebreakBanner;
