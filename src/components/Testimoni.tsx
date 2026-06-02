const TESTIMONIALS = [
  {
    text: "Murah meriah tapi rasanya juara. Ciloknya kenyal, kuahnya gurih. Cocok buat temen hujan-hujanan!",
    author: "— Rina",
    badge: "Pelanggan Setia",
  },
  {
    text: "Ciloknya enak, kuahnya gurih. Anak saya doyan banget, tiap lewat pasti beli.",
    author: "— Bu Dewi",
    badge: "Ibu Rumah Tangga",
  },
  {
    text: "Langganan dari dulu sampai sekarang. Rasanya konsisten, harganya juga masih Rp1.000. Mantul!",
    author: "— Adi",
    badge: "Pelanggan Lama",
  },
  {
    text: "Pas lagi proyek, gerobak BCA lewat. Langsung beli buat temen istirahat. Hangat dan murah!",
    author: "— Pak Slamet",
    badge: "Pekerja Proyek",
  },
];

export default function Testimoni() {
  return (
    <section id="testimoni" className="py-16 sm:py-20 lg:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Testimoni
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Kata{" "}
            <span className="text-primary">Mereka</span>
          </h2>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            Ini yang pelanggan katakan tentang BCA.
          </p>
        </div>

        {/* Testimonial grid */}
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-border-light hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Quote icon */}
              <div className="mb-4">
                <svg className="w-8 h-8 text-primary/20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-text-dark">{testimonial.author}</span>
                <span className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent-dark font-medium">
                  {testimonial.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
