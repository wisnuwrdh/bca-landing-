import { WHATSAPP_URL, FACEBOOK_URL } from "@/lib/constants";

const AREAS = [
  "Perumahan warga",
  "Proyek konstruksi",
  "Sekolah dasar",
  "Lingkungan RT/RW",
];

export default function AreaJualan() {
  return (
    <section id="lokasi" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Map illustration */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative w-full max-w-md">
              {/* Decorative map illustration */}
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-secondary to-cream-dark border border-border-light p-8 sm:p-12 flex items-center justify-center overflow-hidden">
                {/* Map dots and lines */}
                <svg viewBox="0 0 300 300" className="w-full h-full" aria-hidden="true">
                  {/* Location pins */}
                  <g>
                    {/* Main pin - center */}
                    <circle cx="150" cy="150" r="24" fill="#C62828" opacity="0.15" />
                    <circle cx="150" cy="150" r="16" fill="#C62828" opacity="0.25" />
                    <circle cx="150" cy="150" r="8" fill="#C62828" />
                    <circle cx="150" cy="150" r="3" fill="white" />
                  </g>

                  {/* Area dots */}
                  <circle cx="100" cy="100" r="5" fill="#EF5350" opacity="0.5" />
                  <circle cx="200" cy="90" r="4" fill="#EF5350" opacity="0.5" />
                  <circle cx="80" cy="200" r="6" fill="#EF5350" opacity="0.5" />
                  <circle cx="220" cy="200" r="5" fill="#EF5350" opacity="0.5" />
                  <circle cx="170" cy="70" r="4" fill="#EF5350" opacity="0.5" />
                  <circle cx="60" cy="140" r="4" fill="#EF5350" opacity="0.5" />
                  <circle cx="240" cy="140" r="5" fill="#EF5350" opacity="0.5" />

                  {/* Connection lines */}
                  <line x1="150" y1="150" x2="100" y2="100" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />
                  <line x1="150" y1="150" x2="200" y2="90" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />
                  <line x1="150" y1="150" x2="80" y2="200" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />
                  <line x1="150" y1="150" x2="220" y2="200" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />
                  <line x1="150" y1="150" x2="170" y2="70" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />
                  <line x1="150" y1="150" x2="60" y2="140" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />
                  <line x1="150" y1="150" x2="240" y2="140" stroke="#C62828" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.3" />

                  {/* Cross streets */}
                  <line x1="30" y1="150" x2="270" y2="150" stroke="#D0C8B0" strokeWidth="1" opacity="0.4" />
                  <line x1="150" y1="30" x2="150" y2="270" stroke="#D0C8B0" strokeWidth="1" opacity="0.4" />
                  <line x1="60" y1="70" x2="240" y2="230" stroke="#D0C8B0" strokeWidth="1" opacity="0.3" />
                  <line x1="240" y1="70" x2="60" y2="230" stroke="#D0C8B0" strokeWidth="1" opacity="0.3" />

                  {/* Small building blocks */}
                  <rect x="40" y="40" width="15" height="15" rx="2" fill="#F0E0D0" opacity="0.5" />
                  <rect x="180" y="40" width="20" height="15" rx="2" fill="#F0E0D0" opacity="0.5" />
                  <rect x="40" y="220" width="18" height="12" rx="2" fill="#F0E0D0" opacity="0.5" />
                  <rect x="200" y="220" width="15" height="18" rx="2" fill="#F0E0D0" opacity="0.5" />
                  <rect x="100" y="230" width="20" height="12" rx="2" fill="#F0E0D0" opacity="0.5" />
                  <rect x="220" y="120" width="15" height="15" rx="2" fill="#F0E0D0" opacity="0.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Area Jualan
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
              Berkeliling di{" "}
              <span className="text-primary">Area Kamu</span>
            </h2>
            <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-8">
              BCA berkeliling setiap hari di area perumahan, proyek,
              sekolah, dan lingkungan sekitar. Cari tahu lokasi gerobak
              kami sekarang!
            </p>

            {/* Area list */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {AREAS.map((area, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-cream border border-border-light">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  <span className="text-sm font-medium text-text-dark">{area}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 sm:px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg shadow-accent/25"
                aria-label="Tanya lokasi via WhatsApp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Tanya Lokasi via WhatsApp
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary/30 hover:border-primary text-primary px-6 sm:px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-200 hover:bg-primary/5 active:scale-95"
                aria-label="Kunjungi Facebook BCA"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook BCA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
