import CilokIllustration from "./CilokIllustration";
import TahuIllustration from "./TahuIllustration";

const PRODUCTS = [
  {
    name: "Bakso Cilok Ayam",
    description: "Cilok ayam kenyal dengan kuah hangat yang gurih.",
    illustration: <CilokIllustration />,
  },
  {
    name: "Tahu Putih",
    description: "Tahu putih lembut, cocok dicampur dengan cilok.",
    illustration: <TahuIllustration type="putih" />,
  },
  {
    name: "Tahu Kuning",
    description: "Tahu kuning gurih, tambah nikmat dalam kuah hangat.",
    illustration: <TahuIllustration type="kuning" />,
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-16 sm:py-20 lg:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Menu Kami
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-dark mb-4">
            Rp1.000{" "}
            <span className="text-primary">Per Biji</span>
          </h2>
          <p className="text-base sm:text-lg text-text-muted leading-relaxed">
            Pilih dan campur sesuai keinginanmu. Bayar sesuai jumlah yang diambil.
          </p>
        </div>

        {/* Product cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
          {PRODUCTS.map((product, index) => (
            <div
              key={index}
              className="group p-6 sm:p-8 rounded-2xl bg-white border border-border-light hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 text-center"
            >
              <div className="w-28 h-28 mx-auto mb-5">
                {product.illustration}
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-2">{product.name}</h3>
              <p className="text-sm text-text-muted mb-4">{product.description}</p>
              <div className="inline-flex items-center gap-1.5 bg-accent/10 text-accent-dark px-4 py-2 rounded-full text-sm font-bold">
                <span className="text-lg">Rp</span>1.000 / biji
              </div>
            </div>
          ))}
        </div>

        {/* Highlight card */}
        <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-primary text-white text-center">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-lg sm:text-xl font-semibold leading-relaxed">
            &ldquo;Ambil sesukamu, campur sesukamu, bayar sesuai jumlah yang diambil.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
