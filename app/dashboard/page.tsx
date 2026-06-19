export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#fff8d6] px-6 py-16">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-yellow-700">Dashboard</p>
          <h1 className="mt-2 text-4xl font-semibold text-slate-900">Buyer Overview</h1>
        </div>
        <div className="grid gap-6 md:grid-cols-4">
          {[
            ['Total purchases', '18'],
            ['Saved items', '7'],
            ['Active subscriptions', '3'],
            ['Spent this month', '₹48,900'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Recent downloads</h2>
            <div className="mt-4 space-y-3">
              {[
                ['PulseCart Ecommerce Suite', 'Downloaded today'],
                ['CareHive Hospital System', 'Downloaded 3 days ago'],
                ['EduFlow School Management', 'Downloaded 1 week ago'],
              ].map(([product, note]) => (
                <div key={product} className="flex items-center justify-between rounded-xl bg-[#fffaf0] px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-900">{product}</p>
                    <p className="text-sm text-slate-500">{note}</p>
                  </div>
                  <button className="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-medium text-slate-900">Open</button>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Recommended</h2>
            <div className="mt-4 space-y-3">
              {['RetailPilot Inventory', 'InvoiceFlow Billing'].map((item) => (
                <div key={item} className="rounded-xl bg-[#fffaf0] px-4 py-3 text-sm text-slate-700">{item}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
