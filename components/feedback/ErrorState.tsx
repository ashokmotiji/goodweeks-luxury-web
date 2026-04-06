import Container from '@/components/ui/Container';

interface ErrorStateProps {
    title?: string;
    message?: string;
}

export default function ErrorState({
    title = 'Something went wrong',
    message = 'We encountered an error while loading this page. Please try again later.',
}: ErrorStateProps) {
    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <Container>
                <div className="text-center">
                    <div className="text-5xl mb-6">⚠</div>
                    <h2 className="text-2xl font-bold text-secondary mb-2">{title}</h2>
                    <p className="text-[0.9375rem] leading-[19px] text-muted mb-8 max-w-[400px] mx-auto">
                        {message}
                    </p>
                    <a
                        href="/"
                        className="inline-flex items-center justify-center px-6 py-2.5 text-[0.9375rem] leading-[19px] font-semibold bg-primary text-white border-2 border-primary rounded-xl transition-all duration-150 hover:bg-primary-dark hover:border-primary-dark"
                    >
                        Go Home
                    </a>
                </div>
            </Container>
        </div>
    );
}
