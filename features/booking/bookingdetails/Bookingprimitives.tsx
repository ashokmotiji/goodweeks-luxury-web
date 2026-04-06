// ─── DetailRow ────────────────────────────────────────────────────────────────

export const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex items-start py-2 border-b border-gray-100 last:border-0">
        <span className="text-sm text-gray-500 w-52 shrink-0">{label}</span>
        <span className="text-sm text-gray-900">{value}</span>
    </div>
);

// ─── SectionLabel ─────────────────────────────────────────────────────────────

export const SectionLabel = ({
    icon: Icon,
    title,
}: {
    icon: React.ElementType;
    title: string;
}) => (
    <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-gray-500" />
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{title}</span>
    </div>
);