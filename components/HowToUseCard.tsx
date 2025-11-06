import React from 'react';
import InfoIcon from './icons/InfoIcon';
import InstallIcon from './icons/InstallIcon';

const HowToUseCard: React.FC = () => {
    const steps = [
        "Her gün uygulamaya gir ve günlük modu seç.",
        "Moduna göre özel mesajlar ve espriler al.",
        "\"Seni Özledim\" butonu bas ve ona kalp gönder ❤️.",
        "Anılarını biriktir ve oyunlar oyna."
    ];

    const installationSteps = [
        "Bu ekranın sağ üst köşesindeki <b>'Yeni sekmede aç' ↗</b> düğmesini bul.",
        "Bu düğmeye tıkla. Uygulama, tarayıcıda tam ekran açılacak.",
        "Yeni sayfada, tarayıcı menüsünden (üç nokta) <b>'Ana Ekrana Ekle'</b> veya <b>'Uygulamayı Yükle'</b> seçeneğini bul.",
        "Artık uygulama telefonunda! 🎉"
    ];

    return (
        <div className="card-bg rounded-2xl p-5 space-y-6">
            <div>
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <InfoIcon className="w-6 h-6 text-purple-300" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold">✨ Nasıl Kullanılır?</h2>
                    </div>
                </div>
                <ul className="space-y-2">
                    {steps.map((step, index) => (
                        <li key={index} className="flex items-start">
                            <span className="text-purple-300 font-bold mr-3">{index + 1}.</span>
                            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: step }} />
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="border-t border-white/10 pt-5">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <InstallIcon className="w-6 h-6 text-green-300" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold">📲 Uygulamayı Yükle</h2>
                    </div>
                </div>
                 <ul className="space-y-2">
                    {installationSteps.map((step, index) => (
                        <li key={index} className="flex items-start">
                            <span className="text-green-300 font-bold mr-3">{index + 1}.</span>
                            <span className="text-gray-300" dangerouslySetInnerHTML={{ __html: step.replace("↗", "<span class='font-sans'>↗</span>") }} />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default HowToUseCard;