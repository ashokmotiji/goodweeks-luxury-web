// ── Shared sub-components used inside auth modals ──────────────────────────

export function ModalHeader({ title, onClose, onBack }: any) {
    return (
        <div className="flex items-center justify-between mb-7">
            {onBack ? (
                <button
                    onClick={onBack}
                    className="text-sm font-medium text-gray-700 hover:opacity-60 transition-opacity"
                >
                    ← Back
                </button>
            ) : (
                <h2 className="text-[22px] font-bold text-gray-900 tracking-tight">{title}</h2>
            )}

            {onBack && (
                <h2 className="text-[22px] font-bold text-gray-900 tracking-tight absolute left-1/2 -translate-x-1/2">
                    {title}
                </h2>
            )}

            <button
                onClick={onClose}
                aria-label="Close"
                className="text-xl text-gray-500 hover:text-gray-900 transition-colors leading-none"
            >
                ✕
            </button>
        </div>
    );
}

export function FieldLabel({ htmlFor, children }: any) {
    return (
        <label htmlFor={htmlFor} className="block text-[13px] font-medium text-gray-600 mb-1.5">
            {children}
        </label>
    );
}

export function TextInput({ id, name, type = "text", placeholder, icon: Icon, required, ...rest }: any) {
    return (
        <div className="flex items-center border border-gray-200 rounded-xl px-3.5 gap-2.5 bg-white focus-within:border-gray-900 transition-colors">
            {Icon && <Icon className="w-4 h-4 text-gray-400 shrink-0" />}
            <input
                id={id}
                name={name}
                type={type}
                placeholder={placeholder}
                required={required}
                className="h-[46px] w-full border-none outline-none bg-transparent text-sm text-gray-900 placeholder-gray-300"
                {...rest}
            />
        </div>
    );
}

export function PhoneInput({ id, name, required }: any) {
    return (
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white focus-within:border-gray-900 transition-colors">
            {/* Country selector */}
            <div className="flex items-center gap-1.5 px-3 border-r border-gray-200 h-[46px] shrink-0">
                <span className="text-lg">🇮🇳</span>
                <select
                    defaultValue="+91"
                    aria-label="Country code"
                    className="border-none outline-none bg-transparent text-[13px] text-gray-900 cursor-pointer"
                >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+971">+971</option>
                    <option value="+61">+61</option>
                </select>
            </div>
            <input
                id={id}
                name={name}
                type="tel"
                placeholder="Enter Mobile Number"
                required={required}
                maxLength={15}
                className="h-[46px] w-full px-3.5 border-none outline-none bg-transparent text-sm text-gray-900 placeholder-gray-300"
            />
        </div>
    );
}

export function CtaButton({ children, type = "submit" }: any) {
    return (
        <button
            type={type}
            className="w-full mt-6 py-[14px] bg-gray-900 text-white font-semibold text-[15px] rounded-full hover:opacity-80 active:scale-[0.99] transition-all"
        >
            {children}
        </button>
    );
}

export function LegalText() {
    return (
        <p className="mt-11 text-center text-[14px] text-[#999999] leading-relaxed">
            By proceeding, you agree to Goodweeks&apos;{" "}
            <a href="#" className="text-[#0A0A0A] font-semibold hover:underline">Privacy Policy</a>,{" "}
            <a href="#" className="text-[#0A0A0A] font-semibold hover:underline">User Agreement</a>, and{" "}
            <a href="#" className="text-[#0A0A0A] font-semibold hover:underline">Terms &amp; Conditions</a>.
        </p>
    );
}

// Inline SVG icons (no extra deps)
export const PersonIcon = ({ className }: any) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

export const MailIcon = ({ className }: any) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
);