import { useEffect, useState } from "react";
import type { FormEvent } from "react";

type ComingSoonModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

function formatPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function ComingSoonModal({
  isOpen,
  onClose,
}: ComingSoonModalProps) {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setPhone("");
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) return;

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl shadow-slate-900/15 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
          aria-label="Close modal"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Coming soon
            </p>

            <h2 className="max-w-sm text-3xl font-semibold tracking-tight text-slate-950">
              We&apos;re opening access in Texas soon.
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Enter your phone number to get first access.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Mobile number
                </label>
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Enter your mobile number"
                  value={phone}
                  onChange={(event) =>
                    setPhone(formatPhoneNumber(event.target.value))
                  }
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700"
              >
                Get first access
              </button>
            </form>
          </>
        ) : (
          <div className="py-8 pr-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              You&apos;re in
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              You&apos;re on the list.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              We&apos;ll text you as soon as access opens.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}