import { Link } from "@/components/site/Link";
export default function ProductNotFound() {
  return <div className="py-32 text-center"><p className="font-semibold">Product not found.</p><Link href="/shop" className="mt-4 inline-block text-brand">Back to shop</Link></div>;
}
