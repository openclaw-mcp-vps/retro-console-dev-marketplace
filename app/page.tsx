export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#30363d] px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">RetroForge</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-md text-sm hover:bg-[#79b8ff] transition-colors">
          Get Access
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Homebrew Retro Gaming Marketplace
        </div>
        <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
          Build, Share &amp; Sell<br />
          <span className="text-[#58a6ff]">Retro Gaming Projects</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          The dedicated marketplace connecting homebrew hardware builders with indie game developers and retro enthusiasts. List your custom consoles, ROMs, schematics, and more.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded-md text-base hover:bg-[#79b8ff] transition-colors">
            Start for $19/mo
          </a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-3 rounded-md text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
            Learn More
          </a>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-14">
          {["Hardware Schematics", "ROM Listings", "Builder Profiles", "Dev Collaboration", "Media Galleries", "Secure Messaging"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
          <h3 className="text-xl font-bold text-white mb-1">Pro Builder</h3>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to sell and collaborate</p>
          <div className="mb-6">
            <span className="text-5xl font-extrabold text-white">$19</span>
            <span className="text-[#8b949e] text-sm">/month</span>
          </div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited project listings",
              "Hardware schematic & ROM uploads",
              "Media gallery per project",
              "Direct messaging with buyers",
              "Builder & developer profiles",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-md hover:bg-[#79b8ff] transition-colors text-center">
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Who is RetroForge for?</h3>
            <p className="text-[#8b949e] text-sm">RetroForge is built for homebrew hardware developers building custom retro consoles, indie game developers creating ROMs and software, and retro gaming enthusiasts looking to discover and buy unique projects.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">What can I list on the marketplace?</h3>
            <p className="text-[#8b949e] text-sm">You can list custom hardware builds, PCB schematics, ROMs, game software, development tools, and any retro gaming related project. Each listing supports media galleries and file attachments.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes, you can cancel at any time with no questions asked. Your access continues until the end of your current billing period. Payments are handled securely via Lemon Squeezy.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>&copy; {new Date().getFullYear()} RetroForge. All rights reserved.</p>
      </footer>
    </main>
  );
}
