import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center text-center">
            <Container>
                <div className="text-[8rem] font-extrabold text-primary leading-none mb-4">404</div>
                <h1 className="text-3xl font-bold text-secondary mb-2">Page Not Found</h1>
                <p className="text-base text-muted mb-8">
                    The page you are looking for does not exist or has been moved.
                </p>
                <Button variant="primary" size="lg" href="/">
                    Back to Home
                </Button>
            </Container>
        </div>
    );
}
