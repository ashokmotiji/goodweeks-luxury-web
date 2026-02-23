export default function Loader({ text = 'Loading...' }: { text?: string }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
            <div className="spinner" />
            <p className="text-[0.9375rem] text-muted">{text}</p>
        </div>
    );
}
