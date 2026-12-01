import { ListingRoute, listingParams, listingRouteMetadata } from '@/components/ListingRoutes';

// Univers paginé (/actualites/financer/2) ou thème (/actualites/financer/credit-immobilier).
// Rafraîchies à chaque publication depuis le CRM (revalidatePath dans /api/articles) : la régénération
// périodique ne sert que de filet de sécurité.
export const revalidate = 86400;
export const generateStaticParams = () => listingParams('actualite', 2);
export const generateMetadata = async ({ params }) => listingRouteMetadata('actualite', await params);
export default async function Page({ params }) { return <ListingRoute type="actualite" {...await params} />; }
