// Satu entri = satu pasangan = satu URL /w/<slug>
export const weddings = {
  "aditya-nadia": {
    partnerOne: "Aditya",
    partnerTwo: "Nadia",
    weddingDate: "12 December 2027",
    location: "Bandung, Indonesia",
    heroImage: "/images/hero.svg",
    storyImage: "/images/photo-1.svg",
    story: "Kami pertama kali bertemu pada sore yang hujan di Bandung, berbagi meja karena kedai kopinya penuh.\n\nObrolan yang seharusnya sebentar berlanjut sampai lampu dimatikan. Sejak itu ada banyak perjalanan, beberapa perdebatan kecil, dan satu keyakinan yang pelan-pelan tumbuh: pulang terasa paling tepat ketika kami bersama.",
    showDetails: true,
    time: "10.00 WIB",
    venue: "",
    mapsUrl: "", // isi tautan Google Maps agar tombol muncul
    thankYouMessage: "Terima kasih sudah hadir dan menjadi bagian dari hari kami. Doa serta pelukanmu akan kami ingat jauh setelah bunga-bunganya layu.",
    gallery: [1, 2, 3, 4, 5, 6].map((n) => `/images/photo-${n}.svg`),
  },
};
