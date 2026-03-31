// ── Shared sub-components used inside auth modals ──────────────────────────//

export function LegalText() {
    return (
        <p className="mt-11 text-center text-[14px] leading-[18px] text-[#999999] leading-relaxed">
            By proceeding, you agree to Goodweeks&apos;{" "}
            <a href="privacy" className="text-[#0A0A0A] font-semibold hover:underline">Privacy Policy</a>,{" "}
            <a href="" className="text-[#0A0A0A] font-semibold hover:underline">User Agreement</a>, and{" "}
            <a href="terms" className="text-[#0A0A0A] font-semibold hover:underline">Terms &amp; Conditions</a>.
        </p>
    );
}

