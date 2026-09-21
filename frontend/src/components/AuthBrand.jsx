function AuthBrand({ kicker, highlight, rest }) {
  return (
    <aside className="relative hidden min-h-screen overflow-hidden bg-navy px-10 py-10 text-white lg:flex lg:w-[46%] xl:w-[48%] xl:px-16">
      <div className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-16 top-24 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute bottom-16 left-10 right-10 h-px bg-white/10" />

      <div className="relative z-10 flex w-full max-w-lg flex-col">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy shadow-[0_8px_20px_rgba(226,174,74,0.35)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M5 12.5 10 17l9-10"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight">stride / prep</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">
              Interview prep tracker
            </p>
          </div>
        </div>

        <div className="mt-auto pb-8 pt-24">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            {kicker}
          </p>
          <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight xl:text-6xl">
            Your next <span className="text-gold">{highlight}</span> {rest}
          </h1>
          <p className="mt-8 max-w-md text-sm leading-7 text-white/70">
            One focused desk for the problems, plans, and conversations that move your placement season forward.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default AuthBrand;
