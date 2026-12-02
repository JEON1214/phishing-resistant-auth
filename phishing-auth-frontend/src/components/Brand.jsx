
function Brand({
    compact = false,
    logoClassName = 'h-11 w-11',
    textClassName = 'text-[#171717]',
}) {
    return (
        <div className="flex shrink-0 items-center gap-3">
            {/* Logo with Christmas Hat */}
            <div className="relative shrink-0">
                <img
                    src="/vault.svg"
                    alt="Vaultify logo"
                    className={`${logoClassName} shrink-0 object-contain`}
                />

                {/* Christmas Santa Hat */}
                <div
                    className="absolute -right-1 -top-2 h-5 w-5 rotate-[25deg]"
                    aria-hidden="true"
                >
                    {/* Red hat */}
                    <div className="absolute bottom-0 left-0 h-0 w-0 border-b-[15px] border-l-[8px] border-r-[8px] border-b-[#C62828] border-l-transparent border-r-transparent" />

                    {/* White brim */}
                    <div className="absolute -bottom-0.5 left-[-2px] h-1.5 w-5 rounded-full bg-white shadow-sm" />

                    {/* White pom-pom */}
                    <div className="absolute right-[-2px] top-0 h-2 w-2 rounded-full bg-white shadow-sm" />
                </div>
            </div>

            {/* Brand Name */}
            {!compact && (
                <span
                    className={`text-2xl tracking-wide ${textClassName}`}
                    style={{ fontFamily: 'Audiowide, sans-serif' }}
                >
                    VAULTIFY
                </span>
            )}
        </div>
    );
}

export default Brand;
