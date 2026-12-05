import { Link } from "./Link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4 md:px-8">
        <div className="space-y-4">
          <Logo inverted />
          <p className="text-sm opacity-70">Wear Your Identity. Streetwear designed in the UK for real people.</p>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-bold uppercase tracking-widest">Shop</h3>
          <Link to="/shop" className="block opacity-70 hover:opacity-100">All products</Link>
          <Link to="/shop" search={{ category: "hoodies" }} className="block opacity-70 hover:opacity-100">Hoodies</Link>
          <Link to="/shop" search={{ category: "new" }} className="block opacity-70 hover:opacity-100">New arrivals</Link>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-bold uppercase tracking-widest">Help</h3>
          <Link to="/contact" className="block opacity-70 hover:opacity-100">Contact us</Link>
          <Link to="/faq" className="block opacity-70 hover:opacity-100">FAQ</Link>
          <Link to="/size-guide" className="block opacity-70 hover:opacity-100">Size guide</Link>
          <Link to="/delivery" className="block opacity-70 hover:opacity-100">Delivery</Link>
          <Link to="/returns" className="block opacity-70 hover:opacity-100">Returns & refunds</Link>
          <Link to="/about" className="block opacity-70 hover:opacity-100">About JFI</Link>
        </div>
        <div className="space-y-3 text-sm">
          <h3 className="font-bold uppercase tracking-widest">Follow</h3>
          <p className="opacity-70">Instagram · TikTok</p>
          <p className="opacity-70">Visa · Mastercard · Apple Pay</p>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 border-t border-ink-foreground/10 py-6 text-xs opacity-60">
        <Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms & conditions</Link><Link to="/cookies">Cookie policy</Link>
        <span>© {new Date().getFullYear()} JUSTFARUQINNIT. All rights reserved.</span>
      </div>
    </footer>
  );
}
