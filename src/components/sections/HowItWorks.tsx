export default function HowItWorks() {
    return (
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              A simple way to turn gas price changes into cash.
            </p>
          </div>
  
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="rounded-3xl border border-slate-200 p-6">
              <div className="text-sm font-semibold text-slate-400">01</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                Start with $10/month
              </h3>
              <p className="mt-3 text-base text-slate-600">
                You pay a simple monthly amount to participate.
              </p>
            </div>
  
            {/* Step 2 */}
            <div className="rounded-3xl border border-slate-200 p-6">
              <div className="text-sm font-semibold text-slate-400">02</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                Track gas prices
              </h3>
              <p className="mt-3 text-base text-slate-600">
                We invest your $10 into contracts that track the national gas prices and how they move over time.
              </p>
            </div>
  
            {/* Step 3 */}
            <div className="rounded-3xl border border-slate-200 p-6">
              <div className="text-sm font-semibold text-slate-400">03</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                You get cash
              </h3>
              <p className="mt-3 text-base text-slate-600">
                When prices move, you receive payouts — with bigger moves leading
                to bigger payouts.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }