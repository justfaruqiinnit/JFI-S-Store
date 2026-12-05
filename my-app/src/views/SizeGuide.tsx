

const tops = [["XS", "86–91", "34–36"], ["S", "91–97", "36–38"], ["M", "97–104", "38–41"], ["L", "104–112", "41–44"], ["XL", "112–120", "44–47"], ["XXL", "120–128", "47–50"]];
const bottoms = [["XS", "66–71", "26–28"], ["S", "71–76", "28–30"], ["M", "76–84", "30–33"], ["L", "84–91", "33–36"], ["XL", "91–99", "36–39"], ["XXL", "99–107", "39–42"]];

function Table({ title, label, rows }: { title: string; label: string; rows: string[][] }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-extrabold">{title}</h2>
      <div className="mt-3 overflow-x-auto rounded-md bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">Size</th><th className="p-3">{label} (cm)</th><th className="p-3">{label} (in)</th></tr></thead>
          <tbody>{rows.map(([s, cm, inch]) => <tr key={s} className="border-b last:border-0"><td className="p-3 font-bold">{s}</td><td className="p-3">{cm}</td><td className="p-3">{inch}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
  );
}

export default function SizeGuide() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Help</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Size guide</h1>
      <p className="mt-5 text-muted-foreground">Our pieces are cut for a relaxed fit. Measure around the fullest part of your chest, or your natural waist, and pick the size that matches. Between sizes? Size down for a closer fit.</p>
      <Table title="Hoodies, sweatshirts, tees & jackets" label="Chest" rows={tops} />
      <Table title="Joggers" label="Waist" rows={bottoms} />
      <p className="mt-6 text-xs text-muted-foreground">Caps and accessories are one size. Caps have an adjustable strap.</p>
    </div>
  );
}
