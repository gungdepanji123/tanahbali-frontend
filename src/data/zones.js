// MOCK DATA — illustrative only. Locations are approximate and the zone
// boundaries, tiers and statuses are invented for demonstration purposes.
//
// Zone shape:
// {
//   id, category: 'temple' | 'agriculture' | 'conservation' | 'development' | 'community',
//   status: 'forbidden' | 'restricted' | 'available' | 'pending',
//   name: { en, id }, description: { en, id }, regency, source,
//   shape: { type: 'circle', center: [lat,lng], radius } | { type: 'polygon', coords: [[lat,lng], ...] },
//   updated: 'YYYY-MM-DD', parentId? (for temple buffers)
// }

export const CATEGORY_COLORS = {
  temple: '#b23a1e',
  agriculture: '#4f7a28',
  conservation: '#1f6f6a',
  development: '#c98d1c',
  community: '#7b4b94',
};

export const CATEGORIES = ['temple', 'agriculture', 'conservation', 'development', 'community'];
export const STATUS_ORDER = ['forbidden', 'restricted', 'pending', 'available'];

// Bhisama PHDI (1994) radius kesucian, used here to draw illustrative buffers
export const TIER_RADIUS = { sad: 5000, dang: 2000 };

const temples = [
  {
    id: 'besakih', name: 'Pura Besakih', tier: 'sad', center: [-8.3742, 115.451], core: 700,
    regency: 'Karangasem',
    en: "The 'Mother Temple' of Bali on the slopes of Gunung Agung — a complex of more than 80 temples and the island's most important place of worship.",
    id_: "'Pura Ibu' Bali di lereng Gunung Agung — kompleks lebih dari 80 pura dan tempat persembahyangan terpenting di pulau ini.",
  },
  {
    id: 'lempuyang', name: 'Pura Lempuyang Luhur', tier: 'sad', center: [-8.395278, 115.647778], core: 450,
    regency: 'Karangasem',
    en: 'One of the Sad Kahyangan guarding the east of the island, reached by a climb of over 1,700 steps on Mount Lempuyang.',
    id_: 'Salah satu Sad Kahyangan penjaga timur pulau, dicapai dengan mendaki lebih dari 1.700 anak tangga di Gunung Lempuyang.',
  },
  {
    id: 'goa-lawah', name: 'Pura Goa Lawah', tier: 'sad', center: [-8.5513, 115.4683], core: 300,
    regency: 'Klungkung',
    en: 'The bat-cave temple facing the sea. A key site for post-cremation (nyegara gunung) ceremonies.',
    id_: 'Pura gua kelelawar yang menghadap laut. Situs penting untuk upacara nyegara gunung setelah ngaben.',
  },
  {
    id: 'uluwatu', name: 'Pura Luhur Uluwatu', tier: 'sad', center: [-8.8291, 115.0849], core: 400,
    regency: 'Badung',
    en: 'Cliff-top sea temple guarding the south-west. Development pressure on the Bukit peninsula makes its sacred radius a frequent topic.',
    id_: 'Pura di atas tebing penjaga barat daya. Tekanan pembangunan di Semenanjung Bukit menjadikan radius kesuciannya sering diperbincangkan.',
  },
  {
    id: 'batukaru', name: 'Pura Luhur Batukaru', tier: 'sad', center: [-8.3346, 115.088], core: 450,
    regency: 'Tabanan',
    en: 'Forest temple on the slopes of Gunung Batukaru, closely linked to the subak irrigation networks below.',
    id_: 'Pura hutan di lereng Gunung Batukaru, erat kaitannya dengan jaringan irigasi subak di bawahnya.',
  },
  {
    id: 'tanah-lot', name: 'Pura Tanah Lot', tier: 'dang', center: [-8.6212, 115.0868], core: 350,
    regency: 'Tabanan',
    en: 'Iconic sea temple on a rock formation, founded according to tradition by the priest Dang Hyang Nirartha.',
    id_: 'Pura laut ikonik di atas batu karang, menurut tradisi didirikan oleh Dang Hyang Nirartha.',
  },
  {
    id: 'ulun-danu-beratan', name: 'Pura Ulun Danu Beratan', tier: 'dang', center: [-8.2752, 115.1668], core: 300,
    regency: 'Tabanan',
    en: 'Lakeside temple dedicated to Dewi Danu, goddess of the waters that feed the rice fields of central Bali.',
    id_: 'Pura di tepi danau untuk Dewi Danu, dewi air yang mengairi sawah di Bali tengah.',
  },
  {
    id: 'tirta-empul', name: 'Pura Tirta Empul', tier: 'dang', center: [-8.4154, 115.3153], core: 300,
    regency: 'Gianyar',
    en: 'Holy spring temple where Balinese come for melukat (purification) in the sacred pools.',
    id_: 'Pura mata air suci tempat umat melakukan melukat (penyucian diri) di kolam suci.',
  },
  {
    id: 'ulun-danu-batur', name: 'Pura Ulun Danu Batur', tier: 'dang', center: [-8.2885, 115.3428], core: 350,
    regency: 'Bangli',
    en: 'Temple of the crater lake goddess; its priests traditionally oversee water rights for many subak.',
    id_: 'Pura dewi danau kawah; para pemangkunya secara tradisi mengatur hak air bagi banyak subak.',
  },
  {
    id: 'rambut-siwi', name: 'Pura Rambut Siwi', tier: 'dang', center: [-8.4285, 114.858], core: 300,
    regency: 'Jembrana',
    en: 'Cliff temple in West Bali, said to hold a lock of Dang Hyang Nirartha’s hair.',
    id_: 'Pura tebing di Bali Barat, konon menyimpan sehelai rambut Dang Hyang Nirartha.',
  },
  {
    id: 'pulaki', name: 'Pura Pulaki', tier: 'dang', center: [-8.1452, 114.6797], core: 300,
    regency: 'Buleleng',
    en: 'Coastal temple on the north shore, home to a large troop of sacred monkeys.',
    id_: 'Pura pesisir di pantai utara, rumah bagi kawanan kera suci.',
  },
  {
    id: 'taman-ayun', name: 'Pura Taman Ayun', tier: 'dang', center: [-8.541654, 115.172569], core: 350,
    regency: 'Badung', source: 'Indonesian Cultural Heritage Registry',
    en: 'Historic royal temple complex in Mengwi, surrounded by water gardens and linked to Bali’s subak landscape.',
    id_: 'Kompleks pura kerajaan bersejarah di Mengwi, dikelilingi taman air dan terkait dengan lanskap subak Bali.',
  },
  {
    id: 'goa-gajah', name: 'Pura Goa Gajah', tier: 'dang', center: [-8.52354, 115.28666], core: 300,
    regency: 'Gianyar', source: 'UNESCO Cultural Landscape of Bali',
    en: 'Archaeological temple complex near Ubud, known for its rock-cut cave and bathing pools.',
    id_: 'Kompleks pura arkeologis dekat Ubud, dikenal dengan gua pahatan batu dan kolam pemandian.',
  },
  {
    id: 'kehen', name: 'Pura Kehen', tier: 'dang', center: [-8.441827, 115.359902], core: 300,
    regency: 'Bangli', source: 'Bangli Regency Culture Office',
    en: 'An old temple complex on the southern slope of Bangli Hill, historically associated with the Bangli kingdom.',
    id_: 'Kompleks pura kuno di lereng selatan Bukit Bangli, yang secara historis terkait dengan Kerajaan Bangli.',
  },
  {
    id: 'sakenan', name: 'Pura Dalem Sakenan', tier: 'dang', center: [-8.725129, 115.2294], core: 300,
    regency: 'Denpasar', source: 'Bali temple heritage records',
    en: 'Important sea temple on Serangan Island, associated with the teachings of Dang Hyang Nirartha.',
    id_: 'Pura laut penting di Pulau Serangan, terkait dengan ajaran Dang Hyang Nirartha.',
  },
  {
    id: 'ponjok-batu', name: 'Pura Ponjok Batu', tier: 'dang', center: [-8.1011, 115.2764], core: 300,
    regency: 'Buleleng', source: 'Buleleng Regency Culture Office',
    en: 'Coastal temple on Bali’s north-east shore, set on a rocky point beside a sacred spring.',
    id_: 'Pura pesisir di pantai timur laut Bali, berada di tanjung berbatu di samping mata air suci.',
  },
  {
    id: 'gunung-kawi', name: 'Pura Gunung Kawi', tier: 'dang', center: [-8.423056, 115.312778], core: 350,
    regency: 'Gianyar', source: 'UNESCO Cultural Landscape of Bali',
    en: 'Eleventh-century temple and funerary complex carved into the cliffs of the Pakerisan River valley.',
    id_: 'Kompleks pura dan pemakaman abad ke-11 yang dipahat pada tebing lembah Sungai Pakerisan.',
  },
  {
    id: 'pegulingan', name: 'Pura Pegulingan', tier: 'dang', center: [-8.414985, 115.317773], core: 250,
    regency: 'Gianyar', source: 'UNESCO Cultural Landscape of Bali',
    en: 'Historic temple site included in the Cultural Landscape of Bali’s Subak System.',
    id_: 'Situs pura bersejarah yang termasuk dalam Lanskap Budaya Sistem Subak Bali.',
  },
  {
    id: 'gunung-sari-siangan', name: 'Pura Gunung Sari (Siangan)', tier: 'dang', center: [-8.5057, 115.3112], core: 250,
    regency: 'Gianyar', source: 'Siangan locality · approximate marker',
    en: 'Pura Gunung Sari in Siangan, Gianyar. The marker uses the locality coordinates and is approximate.',
    id_: 'Pura Gunung Sari di Siangan, Gianyar. Penanda memakai koordinat wilayah desa, sehingga posisinya perkiraan.',
  },
  {
    id: 'petitenget', name: 'Pura Petitenget', tier: 'dang', center: [-8.68209, 115.15267], core: 300,
    regency: 'Badung', source: 'OpenStreetMap · Badung Regency RTRW',
    en: 'Coastal temple in Kerobokan Kelod, near the Petitenget beach access.',
    id_: 'Pura pesisir di Kerobokan Kelod, dekat akses pantai Petitenget.',
  },
];

const templeZones = temples.flatMap((t) => [
  {
    id: t.id,
    category: 'temple',
    status: 'forbidden',
    tier: t.tier,
    name: { en: t.name, id: t.name },
    description: { en: t.en, id: t.id_ },
    regency: t.regency,
    source: t.source || 'PHDI Bali · Desa Adat',
    shape: { type: 'circle', center: t.center, radius: t.core },
    updated: '2026-10-02',
  },
  {
    id: `${t.id}-radius`,
    parentId: t.id,
    category: 'temple',
    status: 'restricted',
    tier: t.tier,
    isBuffer: true,
    name: { en: `Sacred radius — ${t.name}`, id: `Radius kesucian — ${t.name}` },
    description: {
      en: `Buffer zone of ${TIER_RADIUS[t.tier] / 1000} km (${t.tier === 'sad' ? 'apeneleng agung' : 'apeneleng alit'}) around ${t.name}. Only low-rise, non-commercial or religious structures with consent of the desa adat.`,
      id: `Zona penyangga ${TIER_RADIUS[t.tier] / 1000} km (${t.tier === 'sad' ? 'apeneleng agung' : 'apeneleng alit'}) di sekitar ${t.name}. Hanya bangunan rendah, non-komersial atau keagamaan dengan persetujuan desa adat.`,
    },
    regency: t.regency,
    source: 'Bhisama PHDI 1994 (illustrative)',
    shape: { type: 'circle', center: t.center, radius: TIER_RADIUS[t.tier] },
    updated: '2026-10-02',
  },
]);

const otherZones = [
  // ---- Agriculture / subak ----
  {
    id: 'jatiluwih', category: 'agriculture', status: 'forbidden',
    name: { en: 'Jatiluwih Rice Terraces', id: 'Sawah Terasering Jatiluwih' },
    description: {
      en: 'Part of the UNESCO-listed Cultural Landscape of Bali. Subak-managed terraces where conversion of rice fields is not permitted.',
      id: 'Bagian dari Lanskap Budaya Bali warisan UNESCO. Terasering yang dikelola subak; alih fungsi sawah tidak diizinkan.',
    },
    regency: 'Tabanan', source: 'Subak Jatiluwih · Pemkab Tabanan',
    shape: { type: 'polygon', coords: [[-8.355, 115.115], [-8.352, 115.128], [-8.358, 115.142], [-8.372, 115.148], [-8.388, 115.14], [-8.39, 115.124], [-8.378, 115.112], [-8.365, 115.11]] },
    updated: '2026-09-14',
  },
  {
    id: 'tegallalang', category: 'agriculture', status: 'forbidden',
    name: { en: 'Tegallalang Rice Terraces', id: 'Sawah Terasering Tegallalang' },
    description: {
      en: 'Terraced valley north of Ubud. Cafés and swings along the ridge are increasingly encroaching on the fields.',
      id: 'Lembah terasering di utara Ubud. Kafe dan ayunan di sepanjang punggung bukit semakin mendesak area sawah.',
    },
    regency: 'Gianyar', source: 'Subak Kedisan · Pemkab Gianyar',
    shape: { type: 'polygon', coords: [[-8.418, 115.274], [-8.42, 115.283], [-8.432, 115.287], [-8.447, 115.284], [-8.448, 115.276], [-8.435, 115.271]] },
    updated: '2026-08-30',
  },
  {
    id: 'sidemen', category: 'agriculture', status: 'forbidden',
    name: { en: 'Sidemen Valley Subak', id: 'Subak Lembah Sidemen' },
    description: {
      en: 'Rural valley of rice fields and songket weaving villages beneath Gunung Agung.',
      id: 'Lembah pedesaan dengan sawah dan desa tenun songket di bawah Gunung Agung.',
    },
    regency: 'Karangasem', source: 'Desa Adat Sidemen',
    shape: { type: 'polygon', coords: [[-8.455, 115.428], [-8.452, 115.442], [-8.47, 115.452], [-8.495, 115.45], [-8.505, 115.437], [-8.49, 115.425], [-8.47, 115.423]] },
    updated: '2026-07-21',
  },
  {
    id: 'canggu-greenbelt', category: 'agriculture', status: 'forbidden',
    name: { en: 'Canggu Green Belt (jalur hijau)', id: 'Jalur Hijau Canggu' },
    description: {
      en: 'Remaining rice fields between Canggu and Pererenan, designated green belt. Under heavy pressure from villa construction.',
      id: 'Sisa sawah antara Canggu dan Pererenan, ditetapkan sebagai jalur hijau. Mendapat tekanan berat dari pembangunan vila.',
    },
    regency: 'Badung', source: 'Pemkab Badung (RTRW)',
    shape: { type: 'polygon', coords: [[-8.628, 115.137], [-8.626, 115.148], [-8.636, 115.156], [-8.648, 115.152], [-8.648, 115.14], [-8.639, 115.134]] },
    updated: '2026-11-05',
  },
  {
    id: 'subak-sembung', category: 'agriculture', status: 'forbidden',
    name: { en: 'Subak Sembung (urban subak)', id: 'Subak Sembung (subak perkotaan)' },
    description: {
      en: 'One of the last working subak inside Denpasar, protected as an agro-ecotourism area.',
      id: 'Salah satu subak aktif terakhir di Denpasar, dilindungi sebagai kawasan ekowisata pertanian.',
    },
    regency: 'Denpasar', source: 'Pemkot Denpasar',
    shape: { type: 'polygon', coords: [[-8.613, 115.211], [-8.613, 115.219], [-8.622, 115.22], [-8.623, 115.212]] },
    updated: '2026-06-12',
  },

  // ---- Conservation ----
  {
    id: 'west-bali-np', category: 'conservation', status: 'forbidden',
    name: { en: 'West Bali National Park', id: 'Taman Nasional Bali Barat' },
    description: {
      en: 'Protected forest, savanna and coral reef; last wild habitat of the Bali starling (jalak Bali).',
      id: 'Hutan lindung, sabana dan terumbu karang; habitat liar terakhir jalak Bali.',
    },
    regency: 'Jembrana · Buleleng', source: 'KLHK',
    shape: { type: 'polygon', coords: [[-8.11, 114.46], [-8.12, 114.58], [-8.18, 114.62], [-8.24, 114.6], [-8.26, 114.52], [-8.22, 114.45], [-8.16, 114.43]] },
    updated: '2026-05-01',
  },
  {
    id: 'tahura-ngurah-rai', category: 'conservation', status: 'forbidden',
    name: { en: 'Ngurah Rai Mangrove Forest', id: 'Tahura Ngurah Rai (Hutan Mangrove)' },
    description: {
      en: 'Mangrove forest park around Benoa Bay — a natural buffer against flooding and coastal erosion.',
      id: 'Taman hutan raya mangrove di Teluk Benoa — penyangga alami terhadap banjir dan abrasi.',
    },
    regency: 'Denpasar · Badung', source: 'Dinas Kehutanan Bali',
    shape: { type: 'polygon', coords: [[-8.715, 115.183], [-8.718, 115.205], [-8.735, 115.215], [-8.76, 115.205], [-8.765, 115.19], [-8.745, 115.178]] },
    updated: '2026-04-18',
  },
  {
    id: 'tamblingan', category: 'conservation', status: 'forbidden',
    name: { en: 'Tamblingan & Buyan Lake Forest', id: 'Hutan Danau Tamblingan & Buyan' },
    description: {
      en: 'Customary forest (alas adat) around the twin lakes, a water catchment for north and central Bali.',
      id: 'Hutan adat di sekitar danau kembar, daerah tangkapan air bagi Bali utara dan tengah.',
    },
    regency: 'Buleleng', source: 'Catur Desa Adat Dalem Tamblingan',
    shape: { type: 'polygon', coords: [[-8.235, 115.08], [-8.232, 115.13], [-8.255, 115.14], [-8.27, 115.12], [-8.262, 115.08]] },
    updated: '2026-09-02',
  },

  // ---- Available for development ----
  {
    id: 'nusa-dua', category: 'development', status: 'available',
    name: { en: 'Nusa Dua Tourism Zone', id: 'Kawasan Pariwisata Nusa Dua' },
    description: {
      en: 'Planned tourism estate with existing infrastructure. Remaining plots open for hospitality development under ITDC guidelines.',
      id: 'Kawasan pariwisata terencana dengan infrastruktur lengkap. Lahan tersisa terbuka untuk pembangunan perhotelan sesuai pedoman ITDC.',
    },
    regency: 'Badung', source: 'Pemprov Bali',
    shape: { type: 'polygon', coords: [[-8.785, 115.222], [-8.785, 115.236], [-8.805, 115.24], [-8.812, 115.23], [-8.8, 115.219]] },
    updated: '2026-10-20',
  },
  {
    id: 'denpasar-east', category: 'development', status: 'available',
    name: { en: 'East Denpasar Urban Zone', id: 'Zona Perkotaan Denpasar Timur' },
    description: {
      en: 'Mixed-use urban area designated for housing, offices and small commerce.',
      id: 'Kawasan perkotaan campuran untuk perumahan, perkantoran dan usaha kecil.',
    },
    regency: 'Denpasar', source: 'Pemkot Denpasar (RDTR)',
    shape: { type: 'polygon', coords: [[-8.64, 115.24], [-8.638, 115.255], [-8.652, 115.262], [-8.662, 115.25], [-8.656, 115.238]] },
    updated: '2026-11-11',
  },
  {
    id: 'singaraja', category: 'development', status: 'available',
    name: { en: 'Singaraja City Expansion', id: 'Perluasan Kota Singaraja' },
    description: {
      en: 'Growth area in North Bali, encouraged to spread tourism and investment away from the crowded south.',
      id: 'Kawasan pertumbuhan di Bali Utara untuk memeratakan pariwisata dan investasi dari selatan yang padat.',
    },
    regency: 'Buleleng', source: 'Pemkab Buleleng',
    shape: { type: 'polygon', coords: [[-8.108, 115.075], [-8.108, 115.1], [-8.122, 115.104], [-8.125, 115.078]] },
    updated: '2026-08-08',
  },
  {
    id: 'negara', category: 'development', status: 'available',
    name: { en: 'Negara Town Centre', id: 'Pusat Kota Negara' },
    description: {
      en: 'Town-centre plots in Jembrana open for commercial and residential use.',
      id: 'Lahan pusat kota di Jembrana terbuka untuk usaha dan hunian.',
    },
    regency: 'Jembrana', source: 'Pemkab Jembrana',
    shape: { type: 'polygon', coords: [[-8.352, 114.61], [-8.35, 114.632], [-8.366, 114.638], [-8.37, 114.615]] },
    updated: '2026-07-03',
  },
  {
    id: 'celukan-bawang', category: 'development', status: 'available',
    name: { en: 'Celukan Bawang Port Area', id: 'Kawasan Pelabuhan Celukan Bawang' },
    description: {
      en: 'Port and light-industrial area on the north coast.',
      id: 'Kawasan pelabuhan dan industri ringan di pesisir utara.',
    },
    regency: 'Buleleng', source: 'Pemprov Bali',
    shape: { type: 'polygon', coords: [[-8.18, 114.82], [-8.18, 114.842], [-8.195, 114.845], [-8.197, 114.822]] },
    updated: '2026-06-27',
  },

  // ---- Community reports (pending verification) ----
  {
    id: 'setra-ubud', category: 'community', status: 'pending',
    name: { en: 'Village cemetery (setra) — Ubud area', id: 'Setra desa — area Ubud' },
    description: {
      en: 'Reported by a local banjar: cremation ground used for ngaben ceremonies, with a land sale sign recently placed nearby.',
      id: 'Dilaporkan oleh banjar setempat: kuburan untuk upacara ngaben, baru-baru ini ada papan jual tanah di dekatnya.',
    },
    regency: 'Gianyar', source: 'Community report',
    shape: { type: 'circle', center: [-8.5185, 115.2588], radius: 180 },
    updated: '2026-12-01',
  },
  {
    id: 'spring-sebatu', category: 'community', status: 'pending',
    name: { en: 'Sacred spring — Sebatu area', id: 'Mata air suci — area Sebatu' },
    description: {
      en: 'Spring used for holy water (tirta) for village ceremonies. Residents ask that wells and villas keep their distance.',
      id: 'Mata air untuk tirta upacara desa. Warga meminta sumur bor dan vila menjaga jarak.',
    },
    regency: 'Gianyar', source: 'Community report',
    shape: { type: 'circle', center: [-8.3636, 115.2995], radius: 250 },
    updated: '2026-11-27',
  },
  {
    id: 'melasti-petitenget', category: 'community', status: 'pending',
    name: { en: 'Melasti beach access — Petitenget', id: 'Akses pantai Melasti — Petitenget' },
    description: {
      en: 'Beach path used for melasti processions before Nyepi. Locals report beach clubs blocking access.',
      id: 'Jalur pantai untuk prosesi melasti sebelum Nyepi. Warga melaporkan beach club menghalangi akses.',
    },
    regency: 'Badung', source: 'Community report',
    shape: { type: 'circle', center: [-8.6795, 115.1495], radius: 300 },
    updated: '2026-12-08',
  },
  {
    id: 'banyan-jembrana', category: 'community', status: 'pending',
    name: { en: 'Sacred banyan grove — Jembrana', id: 'Pohon beringin suci — Jembrana' },
    description: {
      en: 'Old banyan trees wrapped in poleng cloth, considered pingit (sacred) by the surrounding villages.',
      id: 'Pohon beringin tua berbalut kain poleng, dianggap pingit (keramat) oleh desa sekitarnya.',
    },
    regency: 'Jembrana', source: 'Community report',
    shape: { type: 'circle', center: [-8.3627, 114.8375], radius: 200 },
    updated: '2026-11-19',
  },
];

export const MOCK_ZONES = [...templeZones, ...otherZones];

export const REGENCIES = [
  'Badung', 'Bangli', 'Buleleng', 'Denpasar', 'Gianyar',
  'Jembrana', 'Karangasem', 'Klungkung', 'Tabanan',
];
