// Ilustrasi Neo-Wayang Kulit untuk 12 tokoh spinner (urutan W1–W12).
// Setiap tokoh memakai atribut khas (mahkota, gelung, sanggul, senjata/simbol) agar mudah dibedakan tanpa teks.

const WAYANG_FIGURES = Object.freeze([
  // 0: Yudhistira — mahkota jamang & kalung ulur tenang
  `<path d="M22 18c4-7 16-7 20 0l-3 5H25z" fill="#F5D061"/>
   <path d="M25 23h14l-1 10c-3 3-9 3-12 0z" fill="#E8C27A"/>
   <path d="M20 35c5-3 19-3 24 0l3 18H17z" fill="#3B82F6" stroke="#F5D061" stroke-width="1.5"/>
   <path d="M25 36l7 7 7-7" fill="none" stroke="#FFE680" stroke-width="2"/>`,

  // 1: Bima — gelung besar, kuku Pancanaka & gada Rujakpala
  `<path d="M20 19c2-9 22-9 24 0-3 4-21 4-24 0z" fill="#F5D061"/>
   <circle cx="32" cy="25" r="7" fill="#D99B52"/>
   <path d="M16 34c6-3 26-3 32 0l2 19H14z" fill="#DC2626" stroke="#F5D061" stroke-width="1.5"/>
   <path d="M49 16l4 24" stroke="#FFE680" stroke-width="3.5" stroke-linecap="round"/>
   <circle cx="49" cy="15" r="4" fill="#F5D061"/>`,

  // 2: Arjuna — gelung supit urang & busur panah
  `<path d="M25 18c-5-6 3-12 9-8 4 2 2 7-2 8" fill="none" stroke="#FFE680" stroke-width="3" stroke-linecap="round"/>
   <path d="M26 20h12l-1 10c-3 3-7 3-10 0z" fill="#F2C894"/>
   <path d="M21 34c5-3 17-3 22 0l2 19H19z" fill="#0EA5E9" stroke="#FFE680" stroke-width="1.5"/>
   <path d="M13 18c-5 9-5 21 0 30" fill="none" stroke="#F5D061" stroke-width="2.2" stroke-linecap="round"/>
   <path d="M10 33h12" stroke="#FFE680" stroke-width="1.6"/>`,

  // 3: Nakula — gelung kembar & keris kiri
  `<path d="M24 18c2-6 14-6 16 0l-2 4H26z" fill="#FFE680"/>
   <path d="M26 22h12l-1 9c-3 3-7 3-10 0z" fill="#F2C894"/>
   <path d="M21 34c5-2 17-2 22 0l2 19H19z" fill="#10B981" stroke="#F5D061" stroke-width="1.5"/>
   <path d="M16 34l-3 16" stroke="#FFE680" stroke-width="2.4" stroke-linecap="round"/>`,

  // 4: Sadewa — gelung kembar & lontar bintang
  `<path d="M24 18c2-6 14-6 16 0l-2 4H26z" fill="#F5D061"/>
   <path d="M26 22h12l-1 9c-3 3-7 3-10 0z" fill="#E8C27A"/>
   <path d="M21 34c5-2 17-2 22 0l2 19H19z" fill="#14B8A6" stroke="#FFE680" stroke-width="1.5"/>
   <rect x="44" y="28" width="8" height="12" rx="2" fill="#FFF4B8" stroke="#D4AF37" stroke-width="1.2"/>`,

  // 5: Dewi Kunti — sanggul agung ratu & melati
  `<circle cx="24" cy="18" r="6" fill="#1F2937" stroke="#F5D061" stroke-width="1.5"/>
   <circle cx="21" cy="15" r="2.2" fill="#FFF4B8"/>
   <path d="M27 20h10l-1 10c-2 3-6 3-8 0z" fill="#FAD7B0"/>
   <path d="M21 34c5-3 17-3 22 0l3 19H18z" fill="#8B5CF6" stroke="#FFE680" stroke-width="1.5"/>`,

  // 6: Dewi Drupadi — sanggul tinggi & permata merah
  `<path d="M22 19c1-8 19-8 20 0z" fill="#1F2937" stroke="#F5D061" stroke-width="1.5"/>
   <circle cx="32" cy="14" r="2.5" fill="#F43F5E"/>
   <path d="M26 21h12l-1 10c-3 3-7 3-10 0z" fill="#FAD7B0"/>
   <path d="M20 35c5-3 19-3 24 0l2 18H18z" fill="#E11D48" stroke="#FFE680" stroke-width="1.5"/>`,

  // 7: Krisna — mahkota raja & senjata Cakra bersinar
  `<path d="M23 19l3-8 6 4 6-4 3 8z" fill="#FFE680"/>
   <path d="M26 21h12l-1 10c-3 3-7 3-10 0z" fill="#60A5FA" stroke="#FFE680" stroke-width="1"/>
   <path d="M20 35c5-3 19-3 24 0l2 18H18z" fill="#F59E0B" stroke="#FFF4B8" stroke-width="1.5"/>
   <circle cx="50" cy="24" r="6" fill="none" stroke="#FFE680" stroke-width="2" stroke-dasharray="2.5 2"/>
   <circle cx="50" cy="24" r="2" fill="#FFF4B8"/>`,

  // 8: Abimanyu — gelung ksatria muda & tameng kecil
  `<path d="M25 18c2-6 12-6 14 0l-2 4H27z" fill="#F5D061"/>
   <path d="M26 22h12l-1 9c-3 3-7 3-10 0z" fill="#FAD7B0"/>
   <path d="M21 34c5-3 17-3 22 0l2 19H19z" fill="#F97316" stroke="#FFE680" stroke-width="1.5"/>
   <circle cx="48" cy="39" r="6" fill="#1E293B" stroke="#FFE680" stroke-width="2"/>`,

  // 9: Dewi Srikandi — sanggul pejuang & busur panah
  `<circle cx="24" cy="18" r="5.5" fill="#1F2937" stroke="#FFE680" stroke-width="1.5"/>
   <path d="M26 20h12l-1 10c-3 3-7 3-10 0z" fill="#FAD7B0"/>
   <path d="M21 34c5-3 17-3 22 0l2 19H19z" fill="#EC4899" stroke="#FFE680" stroke-width="1.5"/>
   <path d="M49 17c5 9 5 21 0 30" fill="none" stroke="#FFE680" stroke-width="2.2" stroke-linecap="round"/>
   <path d="M41 32h13" stroke="#FFF4B8" stroke-width="1.6"/>`,

  // 10: Dewi Sinta — mahkota putri & teratai
  `<path d="M24 19l4-7 4 4 4-4 4 7z" fill="#FFF4B8"/>
   <path d="M26 21h12l-1 10c-3 3-7 3-10 0z" fill="#FAD7B0"/>
   <path d="M20 35c5-3 19-3 24 0l2 18H18z" fill="#A855F7" stroke="#FFE680" stroke-width="1.5"/>
   <path d="M14 38c0-4 4-6 4-6s4 2 4 6-4 5-4 5-4-1-4-5z" fill="#F472B6"/>`,

  // 11: Raden Rama — mahkota raja Ayodya & panah Wijaya
  `<path d="M22 19l4-9 6 5 6-5 4 9z" fill="#FFE680" stroke="#B45309" stroke-width="1"/>
   <path d="M26 21h12l-1 10c-3 3-7 3-10 0z" fill="#E8C27A"/>
   <path d="M20 35c5-3 19-3 24 0l3 18H17z" fill="#16A34A" stroke="#FFE680" stroke-width="1.5"/>
   <path d="M13 18v29" stroke="#FFE680" stroke-width="2" stroke-linecap="round"/>
   <polygon points="13,13 10,19 16,19" fill="#FFF4B8"/>`
]);

export const wayangArtSvg = (index, name = '') => {
  const art = WAYANG_FIGURES[index] || WAYANG_FIGURES[0];
  return `<svg class="wayang-art-svg" viewBox="0 0 64 64" role="img" aria-label="${name || `Wayang ${index + 1}`}"><circle cx="32" cy="32" r="29" fill="#111827" stroke="#D4AF37" stroke-width="2"/><g>${art}</g></svg>`;
};
