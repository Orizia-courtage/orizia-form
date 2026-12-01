import { ListingRoute, listingParams, listingRouteMetadata } from '@/components/ListingRoutes';

// Thème paginé : /actualites/financer/credit-immobilier/2.
// Rafraîchies à chaque publication depuis le CRM (revalidatePath dans /api/articles) : la régénération
// périodique ne sert que de filet de sécurité.
export const revalidate = 86400;
export const generateStaticParams = () => listingParams('actualite', 3);
export const generateMetadata = async ({ params }) => listingRouteMetadata('actualite', await params);
export default async function Page({ params }) { return <ListingRoute type="actualite" {...await params} />; }
