export default function SellerPage() {
  return (
    <main className="min-h-screen bg-[#fff8d6] text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="text-4xl font-semibold text-slate-900">Seller dashboard</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Upload apps, manage analytics, grow your sales, and keep buyers informed with direct support.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total listings</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">12</p>
          </div>
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Sales</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">₹1,24,500</p>
          </div>
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending payouts</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">₹18,900</p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Recent orders</h2>
            <div className="mt-4 space-y-3">
              {[
                ['PulseCart Ecommerce Suite', 'Ananya Shah', 'Completed'],
                ['EduFlow School Management', 'Rohan Mehta', 'Processing'],
                ['CareHive Hospital System', 'Sarah Khan', 'Pending'],
              ].map(([app, buyer, status]) => (
                <div key={app} className="flex items-center justify-between rounded-xl bg-[#fffaf0] px-4 py-3">
                  <div>
                    <p className="font-medium text-slate-900">{app}</p>
                    <p className="text-sm text-slate-500">{buyer}</p>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-800">{status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-yellow-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Quick actions</h2>
            <div className="mt-4 space-y-3">
              <button className="w-full rounded-xl bg-yellow-500 px-4 py-3 font-medium text-slate-900">Add new product</button>
              <button className="w-full rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-800">Update pricing</button>
              <button className="w-full rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-800">View analytics</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}