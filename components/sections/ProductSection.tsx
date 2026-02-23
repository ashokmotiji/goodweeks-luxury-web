import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Section from '@/components/ui/Section';
import { Product } from '@/types/product.types';

interface ProductSectionProps {
    title: string;
    subtitle?: string;
    products: Product[];
}

export default function ProductSection({ title, subtitle, products }: ProductSectionProps) {
    return (
        <Section>
            <Container>
                {title && (
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-secondary mb-2">{title}</h2>
                        {subtitle && (
                            <p className="text-lg text-muted max-w-[600px] mx-auto">{subtitle}</p>
                        )}
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <Card
                            key={product.id}
                            title={product.name}
                            description={product.description}
                            image={product.image}
                            link={product.link}
                        >
                            {product.price && (
                                <span className="inline-block mt-4 font-bold text-lg text-primary">
                                    {product.price}
                                </span>
                            )}
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
