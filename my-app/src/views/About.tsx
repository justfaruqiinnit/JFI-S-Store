import look from "@/assets/look.jpg";


const values = ["Authenticity", "Individuality", "Quality", "Creativity", "Inclusivity", "Self-expression"];

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">About JFI</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight">Wear Your Identity.</h1>
          <p className="mt-6 text-muted-foreground">JUSTFARUQINNIT is a UK streetwear brand for style-conscious people who want clothes that feel like their own. We design modern, comfortable essentials that celebrate individuality and real life.</p>
        </div>
        <img src={look.src} alt="Friends wearing JFI" className="aspect-[4/5] w-full rounded-md object-cover" />
      </div>
      <h2 className="mt-20 text-3xl font-extrabold">What we stand for</h2>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {values.map((v) => <div key={v} className="rounded-md bg-card p-6 text-lg font-bold">{v}</div>)}
      </div>
    </div>
  );
}
