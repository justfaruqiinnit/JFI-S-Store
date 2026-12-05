"use client";

/**
 * ADMIN PRODUCTS. Add/edit/delete products, prices, sale prices, stock, visibility and photos.
 * Photos upload to the private 'product-images' storage bucket; extra angle/colour shots go in products.gallery.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { categories, formatGBP, productsQuery, type GalleryImage, type Product } from "@/lib/catalog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";


const field = "h-11 w-full rounded-md border bg-card px-3 text-sm outline-hidden focus:ring-2 focus:ring-ring";
const toPence = (v: string) => Math.round(parseFloat(v || "0") * 100);
const list = (v: string) => v.split(",").map((x) => x.trim()).filter(Boolean);
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function AdminProducts() {
  const qc = useQueryClient();
  const { data: products = [], isLoading } = useQuery(productsQuery());
  const [editing, setEditing] = useState<Product | "new" | null>(null);

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Product deleted"); void qc.invalidateQueries({ queryKey: ["products"] }); },
    onError: () => toast.error("Couldn't delete product"),
  });

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{products.length} products</p>
        <button onClick={() => setEditing("new")} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground"><Plus className="size-4" /> Add product</button>
      </div>
      {isLoading ? <p className="mt-6 text-sm text-muted-foreground">Loading…</p> : (
        <div className="mt-4 overflow-x-auto rounded-md bg-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left text-xs uppercase tracking-wider text-muted-foreground"><th className="p-3">Product</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3">Status</th><th className="p-3" /></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="p-3"><div className="flex items-center gap-3"><img src={p.image} alt="" className="size-12 rounded object-cover" /><span className="font-semibold">{p.name}</span></div></td>
                  <td className="p-3 capitalize">{p.category}</td>
                  <td className="p-3">{p.salePrice != null ? <><span className="text-brand">{formatGBP(p.salePrice)}</span> <s className="text-xs text-muted-foreground">{formatGBP(p.price)}</s></> : formatGBP(p.price)}</td>
                  <td className={`p-3 font-semibold ${p.stock <= 5 ? "text-destructive" : ""}`}>{p.stock}</td>
                  <td className="p-3">{p.published ? "Live" : "Hidden"}</td>
                  <td className="p-3 text-right">
                    <button aria-label={`Edit ${p.name}`} onClick={() => setEditing(p)} className="p-2"><Pencil className="size-4" /></button>
                    <button aria-label={`Delete ${p.name}`} onClick={() => { if (confirm(`Delete ${p.name}?`)) remove.mutate(p.id); }} className="p-2 text-destructive"><Trash2 className="size-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Dialog open={editing !== null} onOpenChange={(o) => { if (!o) setEditing(null); }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader><DialogTitle>{editing === "new" ? "Add product" : "Edit product"}</DialogTitle></DialogHeader>
          {editing !== null && <ProductForm product={editing === "new" ? null : editing} onDone={() => setEditing(null)} />}
        </DialogContent>
      </Dialog>
    </>
  );
}

function ProductForm({ product, onDone }: { product: Product | null; onDone: () => void }) {
  const qc = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [gallery, setGallery] = useState<GalleryImage[]>(product?.gallery ?? []);
  const [pending, setPending] = useState<{ file: File; colour: string; angle: string }[]>([]);
  const [newColour, setNewColour] = useState("");
  const [newAngle, setNewAngle] = useState("Front");
  const uploadFile = async (f: File) => {
    const path = `${crypto.randomUUID()}-${f.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
    const up = await supabase.storage.from("product-images").upload(path, f, { contentType: f.type });
    if (up.error) throw up.error;
    const signed = await supabase.storage.from("product-images").createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    if (signed.error) throw signed.error;
    return signed.data.signedUrl;
  };
  const save = useMutation({
    mutationFn: async (f: FormData) => {
      let image_url = product?.image ?? "";
      if (file) image_url = await uploadFile(file);
      const uploaded: GalleryImage[] = [];
      for (const g of pending) uploaded.push({ url: await uploadFile(g.file), colour: g.colour, angle: g.angle });
      if (!file && image_url.startsWith("/__l5e/")) image_url = ""; // keep bundled fallback photo
      const name = String(f.get("name"));
      const sale = String(f.get("sale") ?? "");
      const row = {
        name,
        slug: product?.slug ?? slugify(name),
        category: String(f.get("category")),
        price_pence: toPence(String(f.get("price"))),
        sale_price_pence: sale ? toPence(sale) : null,
        stock: Math.max(0, parseInt(String(f.get("stock")) || "0", 10)),
        colours: list(String(f.get("colours"))),
        sizes: list(String(f.get("sizes"))),
        description: String(f.get("description")),
        is_new: f.get("is_new") === "on",
        published: f.get("published") === "on",
        image_url,
        gallery: [...gallery, ...uploaded],
        updated_at: new Date().toISOString(),
      };
      const { error } = product
        ? await supabase.from("products").update(row).eq("id", product.id)
        : await supabase.from("products").insert(row);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Product saved"); void qc.invalidateQueries({ queryKey: ["products"] }); onDone(); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Couldn't save product"),
  });

  const p = product;
  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); save.mutate(new FormData(e.currentTarget)); }}>
      <label className="block text-xs font-bold">Name<input name="name" required defaultValue={p?.name} className={`${field} mt-1`} /></label>
      <label className="block text-xs font-bold">Category
        <select name="category" defaultValue={p?.category ?? "hoodies"} className={`${field} mt-1`}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
      </label>
      <div className="grid grid-cols-3 gap-3">
        <label className="block text-xs font-bold">Price (£)<input name="price" type="number" step="0.01" min="0" required defaultValue={p ? (p.price / 100).toFixed(2) : ""} className={`${field} mt-1`} /></label>
        <label className="block text-xs font-bold">Sale price (£)<input name="sale" type="number" step="0.01" min="0" defaultValue={p?.salePrice != null ? (p.salePrice / 100).toFixed(2) : ""} className={`${field} mt-1`} /></label>
        <label className="block text-xs font-bold">Stock<input name="stock" type="number" min="0" required defaultValue={p?.stock ?? 0} className={`${field} mt-1`} /></label>
      </div>
      <label className="block text-xs font-bold">Colours (comma separated)<input name="colours" defaultValue={p?.colours.join(", ") ?? "Black"} className={`${field} mt-1`} /></label>
      <label className="block text-xs font-bold">Sizes (comma separated)<input name="sizes" defaultValue={p?.sizes.join(", ") ?? "XS, S, M, L, XL, XXL"} className={`${field} mt-1`} /></label>
      <label className="block text-xs font-bold">Description<textarea name="description" rows={3} defaultValue={p?.description} className={`${field} mt-1 h-auto py-2`} /></label>
      <label className="block text-xs font-bold">Photo
        <div className="mt-1 flex items-center gap-3">
          {p && !file && <img src={p.image} alt="" className="size-14 rounded object-cover" />}
          {file && <img src={URL.createObjectURL(file)} alt="" className="size-14 rounded object-cover" />}
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm" />
        </div>
      </label>
      <div className="rounded-md border p-3">
        <p className="text-xs font-bold">Extra photos (angles &amp; colours)</p>
        <p className="mt-1 text-xs text-muted-foreground">Tag each photo with a colour so shoppers see it when they pick that colour. Leave colour blank to show it for all colours.</p>
        {(gallery.length > 0 || pending.length > 0) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {gallery.map((g, n) => (
              <div key={g.url + n} className="relative">
                <img src={g.url} alt="" className="size-16 rounded object-cover" />
                <span className="block w-16 truncate text-[10px]">{g.colour || "All"} · {g.angle}</span>
                <button type="button" aria-label="Remove photo" onClick={() => setGallery((x) => x.filter((_, i) => i !== n))} className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-destructive text-xs text-destructive-foreground">×</button>
              </div>
            ))}
            {pending.map((g, n) => (
              <div key={n} className="relative">
                <img src={URL.createObjectURL(g.file)} alt="" className="size-16 rounded object-cover opacity-80" />
                <span className="block w-16 truncate text-[10px]">{g.colour || "All"} · {g.angle}</span>
                <button type="button" aria-label="Remove photo" onClick={() => setPending((x) => x.filter((_, i) => i !== n))} className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-destructive text-xs text-destructive-foreground">×</button>
              </div>
            ))}
          </div>
        )}
        <div className="mt-2 grid grid-cols-2 gap-2">
          <input aria-label="Photo colour" placeholder="Colour e.g. Black" value={newColour} onChange={(e) => setNewColour(e.target.value)} className={field} />
          <select aria-label="Photo angle" value={newAngle} onChange={(e) => setNewAngle(e.target.value)} className={field}>
            {["Front", "Back", "Side", "Detail", "On model"].map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <input type="file" accept="image/*" multiple aria-label="Add extra photos" className="mt-2 text-sm"
          onChange={(e) => { const fs = Array.from(e.target.files ?? []); setPending((x) => [...x, ...fs.map((f) => ({ file: f, colour: newColour.trim(), angle: newAngle }))]); e.target.value = ""; }} />
      </div>
      <div className="flex gap-6 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="is_new" defaultChecked={p?.isNew ?? true} /> New arrival</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="published" defaultChecked={p?.published ?? true} /> Visible in shop</label>
      </div>
      <button disabled={save.isPending} className="h-11 w-full rounded-full bg-ink text-sm font-bold text-ink-foreground hover:bg-brand disabled:opacity-60">{save.isPending ? "Saving…" : "Save product"}</button>
    </form>
  );
}
