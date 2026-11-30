
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import advertisements from '../../data/advertisements';

const popupThemes = {
    4: {
        overlay: 'bg-black/65',
        container: 'border-2 border-[#E9B96D] bg-gradient-to-br from-[#FFF4DE] to-[#F8D7A5]',
        label: 'text-[#A45B18]',
        title: 'text-[#713C12]',
        description: 'text-[#8C5426]',
        button: 'bg-[#B96520] text-white hover:bg-[#944A17]',
        visual: '🎁 EXCLUSIVE GIVEAWAY',
        visualStyle: 'bg-[#FFE1AD] text-[#A45B18]',
        buttonText: 'Claim Your Reward',
    },
    5: {
        overlay: 'bg-black/75',
        container: 'border border-[#8B2525] bg-[#202020]',
        label: 'text-[#FF7777]',
        title: 'text-white',
        description: 'text-[#D0D0D0]',
        button: 'bg-[#B91C1C] text-white hover:bg-[#991B1B]',
        visual: '⚠ SECURITY ALERT',
        visualStyle: 'bg-[#501D1D] text-[#FF9999]',
        buttonText: 'Check Your Account',
    },
    8: {
        overlay: 'bg-black/65',
        container: 'border border-[#A78BFA] bg-gradient-to-br from-[#2E1B50] to-[#6841A5]',
        label: 'text-[#D8C5FF]',
        title: 'text-white',
        description: 'text-[#E2D8F5]',
        button: 'bg-[#E9D5FF] text-[#4C1D95] hover:bg-white',
        visual: '✨ MYSTERY REWARD',
        visualStyle: 'bg-[#8056B8] text-white',
        buttonText: 'Reveal Your Surprise',
    },
};

function AdPopup() {
    const [activeAd, setActiveAd] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const sessionKey = 'vaultify_ad_popup_shown';

        if (sessionStorage.getItem(sessionKey)) return;

        const popupAds = advertisements.filter(
            (ad) => ad.type === 'popup'
        );

        if (popupAds.length === 0) return;

        const selectedAd =
            popupAds[Math.floor(Math.random() * popupAds.length)];

        const timeout = setTimeout(() => {
            setActiveAd(selectedAd);
            setIsVisible(true);
            sessionStorage.setItem(sessionKey, 'true');
        }, 5000);

        return () => clearTimeout(timeout);
    }, []);

    const closePopup = () => {
        setIsVisible(false);

        setTimeout(() => {
            setActiveAd(null);
        }, 250);
    };

    if (!activeAd) return null;

    const theme = popupThemes[activeAd.id] || popupThemes[4];

    const popupContent = (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ad-popup-title"
            className={`relative w-full max-w-md rounded-2xl p-7 shadow-2xl transition-all duration-300 ease-out ${
                theme.container
            } ${
                isVisible
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'translate-y-3 scale-95 opacity-0'
            }`}
        >
            <button
                type="button"
                onClick={closePopup}
                aria-label="Close advertisement"
                className={`absolute right-4 top-4 text-2xl leading-none transition hover:opacity-70 ${theme.description}`}
            >
                &times;
            </button>

            <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${theme.visualStyle}`}>
                {theme.visual}
            </span>

            <p className={`mt-5 text-xs font-bold uppercase tracking-[0.18em] ${theme.label}`}>
                Sponsored
            </p>

            <h2
                id="ad-popup-title"
                className={`mt-4 text-2xl font-bold leading-tight ${theme.title}`}
            >
                {activeAd.title}
            </h2>

            <p className={`mt-3 text-sm leading-relaxed ${theme.description}`}>
                {activeAd.description}
            </p>

            {activeAd.destinationType === 'external' ? (
                <a
                    href={activeAd.destination}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 block rounded-lg px-5 py-3 text-center text-sm font-bold transition ${theme.button}`}
                >
                    {theme.buttonText}
                </a>
            ) : (
                <Link
                    to={activeAd.destination}
                    onClick={closePopup}
                    className={`mt-6 block rounded-lg px-5 py-3 text-center text-sm font-bold transition ${theme.button}`}
                >
                    {theme.buttonText}
                </Link>
            )}

            <button
                type="button"
                onClick={closePopup}
                className={`mt-4 w-full text-sm transition hover:opacity-70 ${theme.description}`}
            >
                Maybe later
            </button>
        </div>
    );

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${
                isVisible ? 'opacity-100' : 'opacity-0'
            } ${theme.overlay}`}
        >
            {popupContent}
        </div>
    );
}

export default AdPopup;
