type HeroProps = {
    onOpenModal: () => void;
  };
  
  function BrandMark() {
    return (
      <span className="text-2xl font-semibold tracking-tight">
        <span className="text-blue-600">Gas</span>
        <span className="text-black-600">Back</span>
      </span>
    );
  }
  
  export default function Hero({ onOpenModal }: HeroProps) {
    return (
      <section className="border-b border-slate-100">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
          
          {/* Optional brand */}
          <BrandMark />
  
          <h1 className="mt-8 text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
            Turn gas price spikes into cash deposits.
          </h1>
  
          <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-xl">
            $10/month. Cash deposits when gas prices jump.
          </p>
  
          <p className="mt-3 text-sm text-slate-500">
            Built for rideshare drivers. 
          </p>
  
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-blue-700"
            >
              Get started
            </button>
          </div>
  
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <span>Bank-level encryption</span>
            <span>No confusing pricing</span>
            <span>Cancel anytime</span>
          </div>
  
          {/* subtle visual background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-20 h-40 w-40 -translate-x-1/2 rounded-full bg-yellow-200/40 blur-3xl" />
            <div className="absolute bottom-10 right-1/3 h-40 w-40 rounded-full bg-blue-200/40 blur-3xl" />
          </div>
  
        </div>
      </section>
    );
  }