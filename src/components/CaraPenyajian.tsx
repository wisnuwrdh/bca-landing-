const STEPS = [
  {
    number: "1",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    title: "Pilih Isi",
    description: "Pilih cilok, tahu putih, atau tahu kuning sesuai selera.",
  },
  {
    number: "2",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Disiram Kuah Hangat",
    description: "Kuah hangat gurih disiram langsung di atas pilihanmu.",
  },
  {
    number: "3",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Siap Dinikmati",
    description: "Langit-langitmu akan berterima kasih. Nikmati selagi hangat!",
  },
];

export default function CaraPenyajian() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Cara Penyajian
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark">
            Cara Kami{" "}
            <span className="text-primary">Menyajikan</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-center gap-8 lg:gap-0">
          {STEPS.map((step, index) => (
            <div key={index} className="relative flex-1 w-full max-w-xs mx-auto">
              <div className="relative p-6 sm:p-8 rounded-2xl bg-cream border border-border-light text-center hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group">
                {/* Step number */}
                <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold shadow-md">
                  {step.number}
                </div>
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-text-dark mb-2">{step.title}</h3>
                <p className="text-sm text-text-muted">{step.description}</p>
              </div>

              {/* Arrow between steps (desktop) */}
              {index < STEPS.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 z-10">
                  <svg className="w-6 h-6 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              )}

              {/* Arrow between steps (mobile) */}
              {index < STEPS.length - 1 && (
                <div className="flex lg:hidden justify-center mt-4">
                  <svg className="w-6 h-6 text-primary/40 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
