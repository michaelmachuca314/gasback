type PricingProps = {
    onOpenModal: () => void;
  };
  
  export default function Pricing({ onOpenModal }: PricingProps) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Simple, flat pricing
            </h2>
          </div>
  
          <div className="mt-12 rounded-[2rem] border border-slate-200 p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-slate-500">Monthly plan</p>
  
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-5xl font-semibold text-slate-950">$10</span>
              <span className="text-slate-500">/month</span>
            </div>
  
            <p className="mt-4 text-base text-slate-600">
              Start receiving payouts when gas prices move.
            </p>
  
            <button
              onClick={onOpenModal}
              className="mt-8 w-full rounded-2xl bg-blue-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-blue-700"
            >
              Get started
            </button>
  
            <p className="mt-4 text-sm text-slate-500">
              Cancel anytime. No long-term commitment.
            </p>
  
            <div className="mt-8 border-t border-slate-100 pt-6 text-sm text-slate-600">
              <p>Typical outcomes vary based on gas price movement.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }