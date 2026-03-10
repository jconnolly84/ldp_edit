export default function LDPEditBrochureSite() {
  const treatments = [
    {
      title: "Lashes & Brows",
      description:
        "Enhance your natural look with precision brow shaping, tinting, and lash treatments tailored to you.",
      icon: "✨",
    },
    {
      title: "Facials & Skin Care",
      description:
        "Relaxing, glow-boosting facial treatments designed to refresh, hydrate, and brighten your skin.",
      icon: "🌸",
    },
    {
      title: "Beauty Essentials",
      description:
        "Professional beauty treatments delivered in a calm, welcoming setting with attention to detail.",
      icon: "💆‍♀️",
    },
  ];

  const reviews = [
    {
      name: "Sophie",
      text: "Lovely atmosphere and such a professional service. I left feeling amazing.",
    },
    {
      name: "Chloe",
      text: "Beautiful results and really friendly. I will definitely be booking again.",
    },
    {
      name: "Emma",
      text: "A gorgeous local beauty space with treatments that feel personal and high quality.",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-50 border-b border-rose-100/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-2xl font-semibold tracking-wide text-rose-700">LDP Edit</div>
            <div className="text-sm text-neutral-500">Beauty & Beauty Treatments</div>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#about" className="transition hover:text-rose-700">About</a>
            <a href="#treatments" className="transition hover:text-rose-700">Treatments</a>
            <a href="#reviews" className="transition hover:text-rose-700">Reviews</a>
            <a href="#contact" className="transition hover:text-rose-700">Contact</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-100">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-rose-200 blur-3xl" />
          <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-pink-200 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-fuchsia-100 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-rose-200 bg-white/80 px-4 py-2 text-sm text-rose-700 shadow-sm">
              Based on Carlton Lane, Mansfield
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-neutral-900 md:text-6xl">
              Beauty treatments with a polished, personal touch.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-600">
              LDP Edit offers a calm, welcoming beauty experience focused on confidence, self-care,
              and professional results. Discover treatments designed to help you look and feel your best.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-rose-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-rose-700"
              >
                Book / Enquire
              </a>
              <a
                href="#treatments"
                className="rounded-2xl border border-rose-200 bg-white px-6 py-3 text-sm font-medium text-rose-700 transition hover:-translate-y-0.5 hover:border-rose-300"
              >
                View Treatments
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-rose-100 ring-1 ring-rose-100">
              <div className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-rose-500">Why clients love it</div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-rose-50 p-4">
                  <div className="text-2xl">🌷</div>
                  <div className="mt-2 font-medium">Relaxing experience</div>
                  <p className="mt-1 text-sm text-neutral-600">A warm, friendly setting where every appointment feels personal.</p>
                </div>
                <div className="rounded-2xl bg-pink-50 p-4">
                  <div className="text-2xl">💖</div>
                  <div className="mt-2 font-medium">Results-focused</div>
                  <p className="mt-1 text-sm text-neutral-600">Treatments tailored to help you leave feeling confident and refreshed.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-rose-100 bg-white/80 p-5 shadow-lg shadow-rose-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-neutral-500">Local beauty studio</div>
                  <div className="text-xl font-semibold text-neutral-900">LDP Edit</div>
                </div>
                <div className="rounded-2xl bg-rose-100 px-3 py-2 text-sm font-medium text-rose-700">Mansfield</div>
              </div>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Perfect for clients looking for quality beauty treatments in a stylish and welcoming local setting.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">About LDP Edit</div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">A modern beauty brand built around confidence and care.</h2>
            <p className="mt-5 leading-8 text-neutral-600">
              At LDP Edit, the focus is on helping every client feel comfortable, looked after, and confident in their look.
              Whether you are booking for a regular treatment, a special event, or a self-care reset, the experience is designed
              to be professional, relaxing, and tailored to you.
            </p>
            <p className="mt-4 leading-8 text-neutral-600">
              Based on Carlton Lane in Mansfield, LDP Edit combines a stylish feel with approachable local service.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-rose-600 p-6 text-white shadow-xl">
              <div className="text-sm uppercase tracking-[0.2em] text-rose-100">Location</div>
              <div className="mt-3 text-2xl font-semibold">Carlton Lane</div>
              <div className="mt-1 text-rose-100">Mansfield</div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-neutral-100">
              <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">Style</div>
              <div className="mt-3 text-2xl font-semibold">Elegant</div>
              <div className="mt-1 text-neutral-500">Clean, warm, modern branding</div>
            </div>
            <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-neutral-100 sm:col-span-2">
              <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">Experience</div>
              <div className="mt-3 grid gap-4 sm:grid-cols-3">
                <div>
                  <div className="text-lg font-semibold">Personal</div>
                  <p className="mt-1 text-sm text-neutral-500">Treatments tailored to the individual.</p>
                </div>
                <div>
                  <div className="text-lg font-semibold">Professional</div>
                  <p className="mt-1 text-sm text-neutral-500">Detail-focused appointments and polished results.</p>
                </div>
                <div>
                  <div className="text-lg font-semibold">Welcoming</div>
                  <p className="mt-1 text-sm text-neutral-500">A comfortable space for every client.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="treatments" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 text-center">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">Treatments</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Beauty services designed around you</h2>
            <p className="mx-auto mt-4 max-w-2xl text-neutral-600 leading-8">
              Highlight your key services here. These sections can easily be edited later to match your full treatment list and prices.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {treatments.map((item) => (
              <div
                key={item.title}
                className="group rounded-[2rem] border border-rose-100 bg-gradient-to-b from-white to-rose-50 p-6 shadow-lg shadow-rose-100 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="text-4xl">{item.icon}</div>
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{item.description}</p>
                <div className="mt-5 text-sm font-medium text-rose-700">Enquire about this treatment →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 text-center">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">Client reviews</div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Kind words from happy clients</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-[2rem] bg-white p-6 shadow-lg ring-1 ring-neutral-100">
              <div className="text-3xl text-rose-400">“</div>
              <p className="mt-2 leading-7 text-neutral-600">{review.text}</p>
              <div className="mt-5 font-semibold text-neutral-900">{review.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-gradient-to-br from-neutral-900 via-rose-950 to-neutral-900 py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr,1.1fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">Contact</div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Book an appointment or send an enquiry</h2>
            <p className="mt-5 max-w-lg leading-8 text-rose-100/90">
              Use the form to ask about availability, treatments, pricing, or appointments. This section can be connected
              to your email, Formspree, or a backend service when you are ready to launch.
            </p>

            <div className="mt-8 space-y-4 text-sm text-rose-100/90">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-medium text-white">Location</div>
                <div className="mt-1">Carlton Lane, Mansfield</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-medium text-white">Business hours</div>
                <div className="mt-1">Add your opening days and appointment hours here</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-medium text-white">Socials</div>
                <div className="mt-1">Add Instagram, Facebook, TikTok or WhatsApp booking links</div>
              </div>
            </div>
          </div>

          <form className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-rose-100">First name</span>
                <input
                  type="text"
                  placeholder="First name"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-rose-100/50 outline-none transition focus:border-rose-300"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm text-rose-100">Last name</span>
                <input
                  type="text"
                  placeholder="Last name"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-rose-100/50 outline-none transition focus:border-rose-300"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-rose-100">Email address</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-rose-100/50 outline-none transition focus:border-rose-300"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-rose-100">Phone number</span>
                <input
                  type="tel"
                  placeholder="Optional"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-rose-100/50 outline-none transition focus:border-rose-300"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-rose-100">Treatment / enquiry</span>
                <select className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-rose-300">
                  <option className="text-black">Choose an option</option>
                  <option className="text-black">Lashes & Brows</option>
                  <option className="text-black">Facials & Skin Care</option>
                  <option className="text-black">Beauty Treatment</option>
                  <option className="text-black">General Enquiry</option>
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm text-rose-100">Message</span>
                <textarea
                  rows={5}
                  placeholder="Tell us what you'd like to book or ask about"
                  className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-rose-100/50 outline-none transition focus:border-rose-300"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex rounded-2xl bg-white px-6 py-3 font-medium text-rose-700 transition hover:-translate-y-0.5 hover:bg-rose-50"
            >
              Send enquiry
            </button>

            <p className="mt-4 text-xs leading-6 text-rose-100/70">
              Demo contact form. Connect this to Formspree, Netlify Forms, Resend, or your own backend to receive messages.
            </p>
          </form>
        </div>
      </section>

      <footer className="border-t border-rose-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-neutral-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} LDP Edit. All rights reserved.</div>
          <div>Beauty & beauty treatments in Mansfield.</div>
        </div>
      </footer>
    </div>
  );
}
