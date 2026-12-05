import { pageMetadata } from "@/lib/metadata";
import Community from "@/views/Community";

export const metadata = pageMetadata("Community — JFI", "The JFI community: customer photos and campaign shots. Tag #WearYourIdentity.", { path: '/community' });

export default function Page() {
  return <Community />;
}
