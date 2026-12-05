import { Link } from "./Link";
import { WishlistButton } from "./WishlistButton";
import { formatGBP, type Product } from "@/lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        {product.stock <= 0 && <span className="absolute inset-x-0 bottom-0 bg-ink/80 py-1.5 text-center text-[10px] font-bold uppercase tracking-widest text-ink-foreground">Sold out</span>}
        {product.isNew && <span className="absolute left-3 top-3 rounded-sm bg-card px-2 py-1 text-[10px] font-bold uppercase tracking-widest">New</span>}
        <WishlistButton slug={product.slug} className="absolute bottom-3 right-3" />
        {product.salePrice && <span className="absolute right-3 top-3 rounded-sm bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-foreground">Sale</span>}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold">{product.name}</h3>
          <p className="text-xs text-muted-foreground">{product.colours.join(" · ")}</p>
        </div>
        <div className="shrink-0 text-right text-sm font-semibold">
          {product.salePrice ? (<><span className="text-brand">{formatGBP(product.salePrice)}</span> <s className="text-xs text-muted-foreground">{formatGBP(product.price)}</s></>) : formatGBP(product.price)}
        </div>
      </div>
    </Link>
  );
}
