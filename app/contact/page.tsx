import { Metadata } from 'next';
import { getContactPage } from '@/services/page.service';
import { buildMetadata } from '@/components/common/SEO';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import ErrorState from '@/components/common/ErrorState';

export async function generateMetadata(): Promise<Metadata> {
    try {
        const data = await getContactPage();
        return buildMetadata(data.seo, '/contact');
    } catch {
        return { title: 'Contact Us' };
    }
}

export default async function ContactPage() {
    try {
        const data = await getContactPage();

        return (
            <>
                <div className="bg-bg-dark text-inverse py-16 md:py-24 text-center">
                    <Container>
                        <h1 className="text-4xl font-bold text-inverse mb-2">
                            {data.seo.title || 'Contact Us'}
                        </h1>
                        {data.seo.description && (
                            <p className="text-lg text-inverse/70 max-w-[580px] mx-auto">
                                {data.seo.description}
                            </p>
                        )}
                    </Container>
                </div>

                <Section>
                    <Container narrow>
                        {data.sections.map((section) => (
                            <div key={section.id} className="mb-10">
                                <h2 className="text-2xl font-bold text-secondary mb-4">{section.title}</h2>
                                {section.description && (
                                    <p className="text-muted leading-relaxed">{section.description}</p>
                                )}
                            </div>
                        ))}

                        {/* Contact form */}
                        <div className="max-w-[640px] mx-auto">
                            <form>
                                <div className="mb-6">
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-semibold text-text-default mb-2"
                                    >
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Your full name"
                                        required
                                        className="w-full px-4 py-3 text-[0.9375rem] text-text-default bg-bg border-[1.5px] border-border-default rounded-xl transition-all duration-150 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/10"
                                    />
                                </div>
                                <div className="mb-6">
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-semibold text-text-default mb-2"
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        required
                                        className="w-full px-4 py-3 text-[0.9375rem] text-text-default bg-bg border-[1.5px] border-border-default rounded-xl transition-all duration-150 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/10"
                                    />
                                </div>
                                <div className="mb-6">
                                    <label
                                        htmlFor="subject"
                                        className="block text-sm font-semibold text-text-default mb-2"
                                    >
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="How can we help?"
                                        required
                                        className="w-full px-4 py-3 text-[0.9375rem] text-text-default bg-bg border-[1.5px] border-border-default rounded-xl transition-all duration-150 focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/10"
                                    />
                                </div>
                                <div className="mb-6">
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-semibold text-text-default mb-2"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Tell us more about your inquiry..."
                                        required
                                        className="w-full px-4 py-3 text-[0.9375rem] text-text-default bg-bg border-[1.5px] border-border-default rounded-xl transition-all duration-150 min-h-[140px] resize-y focus:outline-none focus:border-primary focus:ring-[3px] focus:ring-primary/10"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold bg-primary text-white border-2 border-primary rounded-xl cursor-pointer transition-all duration-150 hover:bg-primary-dark hover:border-primary-dark hover:-translate-y-0.5 hover:shadow-card"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </Container>
                </Section>
            </>
        );
    } catch {
        return (
            <ErrorState
                title="Unable to load page"
                message="The contact page could not be loaded. Please try again later."
            />
        );
    }
}
