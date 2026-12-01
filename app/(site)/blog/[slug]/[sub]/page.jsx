import { ListingRoute, listingParams, listingRouteMetadata } from '@/components/ListingRoutes';

// Univers paginé (/blog/financer/2) ou thème (/blog/financer/credit-immobilier).
// Rafraîchies à chaque publication depuis le CRM (revalidatePath dans /api/articles) : la régénération
// périodique ne sert que de filet de sécurité.
export const revalidate = 86400;
export const generateStaticParams = () => listingParams('blog', 2);
export const generateMetadata = async ({ params }) => listingRouteMetadata('blog', await params);
export default async function Page({ params }) { return <ListingRoute type="blog" {...await params} />; }
