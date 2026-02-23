// import { Metadata } from 'next';
// import { getServicesPage } from '@/services/service.service';
// import { buildMetadata } from '@/components/common/SEO';
// import Container from '@/components/ui/Container';
// import ServicesSection from '@/components/sections/ServicesSection';
// import ErrorState from '@/components/common/ErrorState';

// export async function generateMetadata(): Promise<Metadata> {
//     try {
//         const data = await getServicesPage();
//         return buildMetadata(data.seo, '/services');
//     } catch {
//         return { title: 'Our Services' };
//     }
// }

// export default async function ServicesPage() {
//     try {
//         const data = await getServicesPage();

//         return (
//             <>
//                 <div className="bg-bg-dark text-inverse py-16 md:py-24 text-center">
//                     <Container>
//                         <h1 className="text-4xl font-bold text-inverse mb-2">
//                             {data.title || 'Our Services'}
//                         </h1>
//                         {data.description && (
//                             <p className="text-lg text-inverse/70 max-w-[580px] mx-auto">
//                                 {data.description}
//                             </p>
//                         )}
//                     </Container>
//                 </div>

//                 <ServicesSection title="" subtitle={data.subtitle} services={data.services} />
//             </>
//         );
//     } catch {
//         return (
//             <ErrorState
//                 title="Unable to load services"
//                 message="Our services page could not be loaded. Please try again later."
//             />
//         );
//     }
// }
