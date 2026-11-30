
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import advertisements from '../../data/advertisements';

const bannerAds = advertisements.filter(
    (ad) => ad.type === 'banner'
);

const bannerThemes = {
    1: {
        container: 'bg-gradient-to-r from-[#29251C] to-[#66502B] border-[#A88A50]',
        label: 'text-[#E9C878]',
        title: 'text-white',
        description: 'text-[#E8DCC5]',
        accent: 'bg-[#D6B66B] text-[#29251C]',
        visual: 'INVEST SMART',
    },
    2: {
        container: 'bg-[#F3EFE8] border-[#D6CBB9]',
        label: 'text-[#8B7355]',
        title: 'text-[#29251C]',
        description: 'text-[#716657]',
        accent: 'bg-[#29251C] text-white',
        visual: 'THE AD EDITION',
    },
    3: {
        container: 'bg-gradient-to-r from-[#FFF0D6] to-[#F8D7A5] border-[#E9B96D]',
        label: 'text-[#A45B18]',
        title: 'text-[#713C12]',
        description: 'text-[#8C5426]',
        accent: 'bg-[#B96520] text-white',
        visual: 'SPECIAL REWARD',
    },
    6: {
        container: 'bg-gradient-to-r from-[#8B0000] to-[#E62117] border-[#B91C1C]',
        label: 'text-[#FFD9D9]',
        title: 'text-white',
        description: 'text-[#FFE5E5]',
        accent: 'bg-white text-[#C00000]',
        visual: '▶ NOW TRENDING',
    },
    7: {
        container: 'bg-gradient-to-r from-[#171717] to-[#444444] border-[#777777]',
        label: 'text-[#C0C0C0]',
        title: 'text-white',
        description: 'text-[#D0D0D0]',
        accent: 'bg-[#C0C0C0] text-[#171717]',
        visual: 'DEVICE PROTECTION',
    },
    9: {
        container: 'bg-[#EAF1F8] border-[#A9BED5]',
        label: 'text-[#42617E]',
        title: 'text-[#1D344A]',
        description: 'text-[#536C82]',
        accent: 'bg-[#315D85] text-white',
        visual: 'LINK CHECK',
    },
};

function AdBanner() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const initialTimeout = setTimeout(() => {
            setIsVisible(true);
        }, 20);

        if (bannerAds.length <= 1) {
            return () => clearTimeout(initialTimeout);
        }

        let fadeTimeout;

        const interval = setInterval(() => {
            setIsVisible(false);

            fadeTimeout = setTimeout(() => {
                setActiveIndex((current) => (
                    (current + 1) % bannerAds.length
                ));

                setIsVisible(true);
            }, 300);
        }, 12000);

        return () => {
            clearTimeout(initialTimeout);
            clearInterval(interval);
            clearTimeout(fadeTimeout);
        };
    }, []);

    if (bannerAds.length === 0) return null;

    const activeAd = bannerAds[activeIndex];
    const theme = bannerThemes[activeAd.id] || bannerThemes[2];

    const content = (
        <div
            className={`relative overflow-hidden rounded-xl border p-6 shadow-sm transition-opacity duration-300 ease-in-out hover:shadow-md ${theme.container} ${
                isVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <span className={`text-xs font-bold uppercase tracking-[0.18em] ${theme.label}`}>
                    Sponsored
                </span>

                <span className={`rounded-full px-3 py-1 text-xs font-bold ${theme.accent}`}>
                    {theme.visual}
                </span>
            </div>

            <div className="relative mt-5">
                <h3 className={`text-xl font-bold ${theme.title}`}>
                    {activeAd.title}
                </h3>

                <p className={`mt-2 max-w-2xl text-sm leading-relaxed ${theme.description}`}>
                    {activeAd.description}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">
                    <span className={`text-sm font-semibold ${theme.title}`}>
                        Discover more →
                    </span>

                    <span className={`text-xs ${theme.label}`}>
                        {activeIndex + 1} / {bannerAds.length}
                    </span>
                </div>
            </div>
        </div>
    );

    return activeAd.destinationType === 'external' ? (
        <a
            href={activeAd.destination}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
        >
            {content}
        </a>
    ) : (
        <Link to={activeAd.destination} className="block">
            {content}
        </Link>
    );
}

export default AdBanner;
