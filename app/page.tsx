export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 py-24 max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] bg-[#58a6ff]/10 px-3 py-1 rounded-full mb-6">
          Education Tech
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track study patterns that{" "}
          <span className="text-[#58a6ff]">correlate with grades</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mb-8">
          StudyTrack analyzes your study time, locations, and methods to surface the habits that actually move your GPA.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $5 / month
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Features strip */}
      <section className="border-y border-[#21262d] py-10 px-4">
        <ul className="flex flex-wrap justify-center gap-8 max-w-3xl mx-auto text-sm text-[#8b949e]">
          {["Session Logging", "Grade Correlation", "Location Insights", "Method Analysis", "Weekly Reports"].map((f) => (
            <li key={f} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#58a6ff] inline-block"></span>
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center px-4 py-20">
        <h2 className="text-2xl font-bold text-white mb-10">Simple pricing</h2>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#30363d] rounded-2xl p-8 flex flex-col items-center text-center">
          <span className="text-sm font-medium text-[#58a6ff] mb-2">Pro Plan</span>
          <div className="text-5xl font-extrabold text-white mb-1">$5</div>
          <div className="text-sm text-[#8b949e] mb-6">per month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left w-full">
            {[
              "Unlimited study session tracking",
              "Grade correlation dashboard",
              "Location & method analytics",
              "Weekly performance reports",
              "Export data as CSV"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="w-full block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does grade correlation work?</h3>
            <p className="text-sm text-[#8b949e]">You log your study sessions and enter your grades. Our analytics engine compares patterns—time of day, duration, location—against your results to highlight what's working.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Is my data private?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Your study data is stored securely and never shared or sold. You can export or delete it at any time.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription?</h3>
            <p className="text-sm text-[#8b949e]">Absolutely. Cancel anytime from your account settings with no fees or penalties. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} StudyTrack. All rights reserved.
      </footer>
    </main>
  );
}
