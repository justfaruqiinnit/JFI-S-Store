import { pageMetadata } from "@/lib/metadata";
import SizeGuide from "@/views/SizeGuide";

export const metadata = pageMetadata("Size guide — JFI", "Find your JFI size for hoodies, tees, sweatshirts, joggers and jackets.", { path: '/size-guide' });

export default function Page() {
  return <SizeGuide />;
}
