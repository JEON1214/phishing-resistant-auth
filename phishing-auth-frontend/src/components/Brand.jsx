
function Brand({
    compact = false,
    logoClassName = 'h-11 w-11',
    textClassName = 'text-[#171717]',
}) {
    return (
        <div className="flex shrink-0 items-center gap-3">
            <img
                src="/vault.svg"
                alt="Vaultify logo"
                className={`${logoClassName} shrink-0 object-contain`}
            />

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
