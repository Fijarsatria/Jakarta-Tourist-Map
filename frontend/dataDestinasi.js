const destinasiData = [
    {
      "id": 1,
      "name": "Museum Transportasi (TMII)",
      "category": "Edukatif",
      "lat": -6.3023,
      "lng": 106.8946,
      "address": "Taman Mini Indonesia Indah",
      "hours": "08:00-16:00",
      "rating": 4.5,
      "review_count": 2150,
      "images": [
        "img/museumtransportasi1.jpg",
        "img/museumtransportasi2.jpg",
        "img/museumtransportasi3.jpg"
      ],
      "district": "Jakarta Timur",
      "short_desc": "Menampilkan sejarah dan perkembangan transportasi di Indonesia."
    },
    {
      "id": 2,
      "name": "Museum IPTEK (TMII)",
      "category": "Edukatif",
      "lat": -6.302,
      "lng": 106.8929,
      "address": "Taman Mini Indonesia Indah",
      "hours": "09:00-17:00",
      "rating": 4.6,
      "review_count": 3200,
      "images": [
        "img/museumiptek1.jpg",
        "img/museumiptek2.jpg",
        "img/museumiptek1.jpg"
      ],
      "district": "Jakarta Timur",
      "short_desc": "Pusat peragaan ilmu pengetahuan dan teknologi yang interaktif."
    },
    {
      "id": 3,
      "name": "Museum Keprajuritan (TMII)",
      "category": "Edukatif",
      "lat": -6.3015,
      "lng": 106.89402,
      "address": "Taman Mini Indonesia Indah",
      "hours": "08:00-16:00",
      "rating": 4.4,
      "review_count": 1800,
      "images": [
        "img/museumkeprajuritan1.jpg",
        "img/museumkeprajuritan2.jpg",
        "img/museumkeprajuritan3.jpg"
      ],
      "district": "Jakarta Timur",
      "short_desc": "Menggambarkan perjuangan bangsa Indonesia melalui diorama."
    },
    {
      "id": 4,
      "name": "Museum Prasasti",
      "category": "Edukatif",
      "lat": -6.1673,
      "lng": 106.8173,
      "address": "Jl. Tanah Abang No.1",
      "hours": "09:00-15:00",
      "rating": 4.5,
      "review_count": 2500,
      "images": [
        "img/museumprasasti1.jpg",
        "img/museumprasasti2.jpg",
        "img/museumprasasti3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Museum cagar budaya koleksi prasasti dan nisan kuno."
    },
    {
      "id": 5,
      "name": "Masjid Istiqlal",
      "category": "Religi",
      "lat": -6.1702,
      "lng": 106.83053,
      "address": "Jl. Taman Wijaya Kusuma",
      "hours": "24 Jam",
      "rating": 4.9,
      "review_count": 15000,
      "images": [
        "img/masjidistiqlal1.webp",
        "img/masjidistiqlal2.webp",
        "img/masjidistiqlal3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Masjid nasional negara Republik Indonesia."
    },
    {
      "id": 6,
      "name": "Gereja Katedral Jakarta",
      "category": "Religi",
      "lat": -6.1694,
      "lng": 106.83245,
      "address": "Jl. Katedral No.7B",
      "hours": "Sesuai Jadwal Misa",
      "rating": 4.8,
      "review_count": 12500,
      "images": [
        "img/gerejakatedraljakarta1.webp",
        "img/gerejakatedraljakarta2.webp",
        "img/gerejakatedraljakarta3.webp"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Gereja Katolik Roma bergaya arsitektur neo-gotik."
    },
    {
      "id": 7,
      "name": "Gereja Immanuel Gambir",
      "category": "Religi",
      "lat": -6.1783,
      "lng": 106.82977,
      "address": "Jl. Medan Merdeka Timur No.10",
      "hours": "Sesuai Jadwal Ibadah",
      "rating": 4.7,
      "review_count": 8500,
      "images": [
        "img/gerejaimmanuelgambir1.jpg",
        "img/gerejaimmanuelgambir2.jpg",
        "img/gerejaimmanuelgambir3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Salah satu gereja tertua di Indonesia dengan arsitektur klasik."
    },
    {
      "id": 8,
      "name": "Vihara Dharma Bhakti (Petak Sembilan)",
      "category": "Religi",
      "lat": -6.1419,
      "lng": 106.81212,
      "address": "Jl. Kemenangan III No.13",
      "hours": "06:00-18:00",
      "rating": 4.6,
      "review_count": 7800,
      "images": [
        "img/viharadharmabakti1.jpg",
        "img/viharadharmabakti2.jpg",
        "img/viharadharmabakti3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Vihara tertua di Jakarta dengan sejarah panjang dan budaya Tionghoa yang kental."
    },
    {
      "id": 9,
      "name": "Gereja Sion (Zion Church)",
      "category": "Religi",
      "lat": -6.1365,
      "lng": 106.81716,
      "address": "Jl. Pangeran Jayakarta No.1",
      "hours": "Sesuai Jadwal Ibadah",
      "rating": 4.6,
      "review_count": 4500,
      "images": [
        "img/gerejasion1.jpg",
        "img/gerejasion2.jpg",
        "img/gerejasion3.webp"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Gereja bersejarah peninggalan Portugis dari abad ke-17."
    },
    {
      "id": 10,
      "name": "Masjid Sunda Kelapa",
      "category": "Religi",
      "lat": -6.202,
      "lng": 106.83868,
      "address": "Jl. Taman Sunda Kelapa No.16",
      "hours": "24 Jam",
      "rating": 4.8,
      "review_count": 9200,
      "images": [
        "img/masjidsundakelapa1.jpg",
        "img/masjidsundakelapa2.jpg",
        "img/masjidsundakelapa3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Masjid dengan arsitektur unik tanpa kubah di kawasan Menteng."
    },
    {
      "id": 11,
      "name": "Pura Aditya Jaya Rawamangun",
      "category": "Religi",
      "lat": -6.192,
      "lng": 106.88424,
      "address": "Jl. Daksinapati Raya No.10",
      "hours": "Sesuai Jadwal Sembahyang",
      "rating": 4.7,
      "review_count": 3800,
      "images": [
        "img/puraadityajayarawamangun1.jpg",
        "img/puraadityajayarawamangun2.jpeg",
        "img/puraadityajayarawamangun3.jpg"
      ],
      "district": "Jakarta Timur",
      "short_desc": "Pura Hindu Bali terbesar di Jakarta, pusat kegiatan keagamaan umat Hindu."
    },
    {
      "id": 12,
      "name": "Gereja Santa Maria de Fatima (Glodok)",
      "category": "Religi",
      "lat": -6.1465,
      "lng": 106.8131,
      "address": "Jl. Kemenangan III No.47",
      "hours": "Sesuai Jadwal Misa",
      "rating": 4.7,
      "review_count": 4100,
      "images": [
        "img/gerejasantamariadefatima1.jpeg",
        "img/gerejasantamariadefatima2.jpg",
        "img/gerejasantamariadefatima3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Gereja Katolik dengan arsitektur Tionghoa yang khas di kawasan Glodok."
    },
    {
      "id": 13,
      "name": "Vihara Amurva Bhumi",
      "category": "Religi",
      "lat": -6.2222,
      "lng": 106.82221,
      "address": "Jl. Prof. DR. Satrio No.2",
      "hours": "07:00-19:00",
      "rating": 4.6,
      "review_count": 3500,
      "images": [
        "img/viharaamurvabhumi1.jpg",
        "img/viharaamurvabhumi2.jpg",
        "img/viharaamurvabhumi3.webp"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Vihara bersejarah yang didirikan pada tahun 1890, pusat peribadatan umat Buddha."
    },
    {
      "id": 14,
      "name": "Masjid Agung Al-Azhar ",
      "category": "Religi",
      "lat": -6.234,
      "lng": 106.80054,
      "address": "Jl. Sisingamangaraja",
      "hours": "24 Jam",
      "rating": 4.9,
      "review_count": 11000,
      "images": [
        "img/masjidagungalazhar1.jpg",
        "img/masjidagungalazhar2.jpg",
        "img/masjidagungalazhar3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Salah satu masjid terbesar dan pusat kegiatan Islam di Jakarta."
    },
    {
      "id": 15,
      "name": "Jl. K.H. Wahid Hasyim",
      "category": "Kuliner",
      "lat": -6.1895,
      "lng": 106.8242559,
      "address": "Jl. K.H. Wahid Hasyim, Menteng",
      "hours": "Bervariasi",
      "rating": 4.5,
      "review_count": 8800,
      "images": [
        "img/jlkhwahidhasyim1.jpg",
        "img/jlkhwahidhasyim2.jpg",
        "img/jlkhwahidhasyim3.jpeg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Area kuliner legendaris dengan berbagai pilihan makanan, dari sate hingga masakan internasional."
    },
    {
      "id": 16,
      "name": "Pecenongan Food Street",
      "category": "Kuliner",
      "lat": -6.166,
      "lng": 106.8282,
      "address": "Jl. Pecenongan, Gambir",
      "hours": "18:00-02:00",
      "rating": 4.4,
      "review_count": 9500,
      "images": [
        "img/pecenonganfoodstreet1.jpg",
        "img/pecenonganfoodstreet2.jpeg",
        "img/pecenonganfoodstreet3.jpeg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Surga kuliner malam hari yang terkenal dengan seafood dan martabaknya."
    },
    {
      "id": 17,
      "name": "Petak Sembilan / Glodok",
      "category": "Kuliner",
      "lat": -6.142,
      "lng": 106.81329,
      "address": "Glodok, Taman Sari",
      "hours": "07:00-17:00",
      "rating": 4.6,
      "review_count": 11200,
      "images": [
        "img/petaksembilanglodok1.jpg",
        "img/petaksembilanglodok2.webp",
        "img/petaksembilanglodok3.jpeg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Kawasan pecinan dengan kuliner otentik Tionghoa yang legendaris."
    },
    {
      "id": 18,
      "name": "Pantjoran Chinatown PIK",
      "category": "Kuliner",
      "lat": -6.096,
      "lng": 106.74298,
      "address": "Pantai Indah Kapuk",
      "hours": "07:00-23:00",
      "rating": 4.7,
      "review_count": 14000,
      "images": [
        "img/pantjoranchinatownpik1.png",
        "img/pantjoranchinatownpik2.jpg",
        "img/pantjoranchinatownpik3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Pusat kuliner modern dengan arsitektur pecinan yang megah dan beragam jajanan."
    },
    {
      "id": 19,
      "name": "Kelapa Gading Boulevard",
      "category": "Kuliner",
      "lat": -6.157,
      "lng": 106.90664,
      "address": "Jl. Boulevard Raya, Kelapa Gading",
      "hours": "Bervariasi",
      "rating": 4.5,
      "review_count": 10500,
      "images": [
        "img/kelapagadingboulevard1.jpg",
        "img/kelapagadingboulevard2.jpg",
        "img/kelapagadingboulevard3.webp"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Kawasan yang dipenuhi restoran dan kafe, dari masakan lokal hingga internasional."
    },
    {
      "id": 20,
      "name": "Pasar Santa",
      "category": "Kuliner",
      "lat": -6.241,
      "lng": 106.81142,
      "address": "Jl. Cipaku I No.1",
      "hours": "10:00-22:00",
      "rating": 4.4,
      "review_count": 6800,
      "images": [
        "img/pasarsanta1.jpg",
        "img/pasarsanta2.jpg",
        "img/pasarsanta3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Pasar modern yang menjadi tempat berkumpulnya jajanan kekinian dan kopi artisan."
    },
    {
      "id": 21,
      "name": "M Bloc Space",
      "category": "Kuliner",
      "lat": -6.244,
      "lng": 106.79774,
      "address": "Jl. Panglima Polim St No.37",
      "hours": "10:00-22:00",
      "rating": 4.6,
      "review_count": 9800,
      "images": [
        "img/mblocspace1.jpg",
        "img/mblocspace2.jpg",
        "img/mblocspace3.jpeg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Ruang kreatif yang memadukan musik, seni, dan kuliner dalam satu tempat."
    },
    {
      "id": 22,
      "name": "Blok M Square Food Area",
      "category": "Kuliner",
      "lat": -6.245,
      "lng": 106.8002,
      "address": "Blok M Square, Melawai",
      "hours": "10:00-21:00",
      "rating": 4.3,
      "review_count": 7500,
      "images": [
        "img/blokmsquarefoodarea1.webp",
        "img/blokmsquarefoodarea2.jpg",
        "img/blokmsquarefoodarea3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Pusat jajanan dan kuliner dengan berbagai pilihan makanan tradisional dan modern."
    },
    {
      "id": 23,
      "name": "Pasar Baru Kuliner",
      "category": "Kuliner",
      "lat": -6.166,
      "lng": 106.83461,
      "address": "Jl. Ps. Baru, Sawah Besar",
      "hours": "Bervariasi",
      "rating": 4.4,
      "review_count": 6200,
      "images": [
        "img/pasarbarukuliner1.jpg",
        "img/pasarbarukuliner2.jpg",
        "img/pasarbarukuliner3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Kawasan perbelanjaan legendaris yang juga menyimpan kuliner-kuliner otentik."
    },
    {
      "id": 24,
      "name": "Little Tokyo Melawai",
      "category": "Kuliner",
      "lat": -6.246,
      "lng": 106.79936,
      "address": "Melawai, Blok M",
      "hours": "Bervariasi",
      "rating": 4.5,
      "review_count": 8300,
      "images": [
        "img/littletokyomelawai1.webp",
        "img/littletokyomelawai2.jpg",
        "img/littletokyomelawai3.webp"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Pusat kuliner Jepang otentik dengan suasana yang menyerupai gang-gang di Tokyo."
    },
    {
      "id": 25,
      "name": "Taman Impian Jaya Ancol",
      "category": "Hiburan",
      "lat": -6.121,
      "lng": 106.84162,
      "address": "Jl. Lodan Timur No.7",
      "hours": "06:00-22:00",
      "rating": 4.6,
      "review_count": 25000,
      "images": [
        "img/tamanimpianjayaancol1.jpg",
        "img/tamanimpianjayaancol2.png",
        "img/tamanimpianjayaancol3.webp"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Kompleks rekreasi terpadu terbesar di Jakarta dengan berbagai wahana."
    },
    {
      "id": 26,
      "name": "Dunia Fantasi (Dufan)",
      "category": "Hiburan",
      "lat": -6.124,
      "lng": 106.83655,
      "address": "Taman Impian Jaya Ancol",
      "hours": "10:00-18:00",
      "rating": 4.7,
      "review_count": 35000,
      "images": [
        "img/duniafantasi1.jpg",
        "img/duniafantasi2.jpg",
        "img/duniafantasi3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Taman hiburan tematik dengan berbagai wahana ekstrem dan ramah keluarga."
    },
    {
      "id": 27,
      "name": "Sea World Ancol",
      "category": "Hiburan",
      "lat": -6.125,
      "lng": 106.84348,
      "address": "Taman Impian Jaya Ancol",
      "hours": "09:30-18:00",
      "rating": 4.6,
      "review_count": 28000,
      "images": [
        "img/seaworldancol1.jpg",
        "img/seaworldancol2.jpg",
        "img/seaworldancol3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Akuarium raksasa yang menampilkan keindahan bawah laut."
    },
    {
      "id": 28,
      "name": "Atlantis Water Adventures Ancol",
      "category": "Hiburan",
      "lat": -6.123,
      "lng": 106.8365591,
      "address": "Taman Impian Jaya Ancol",
      "hours": "08:00-18:00",
      "rating": 4.5,
      "review_count": 22000,
      "images": [
        "img/atlantiswateradventuresancol1.jpeg",
        "img/atlantiswateradventuresancol2.webp",
        "img/atlantiswateradventuresancol3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Wahana air seru yang memadukan hiburan dan kesegaran."
    },
    {
      "id": 29,
      "name": "Jakarta International Expo",
      "category": "Hiburan",
      "lat": -6.143,
      "lng": 106.8432414,
      "address": "Arena JIEXPO Kemayoran",
      "hours": "Sesuai Jadwal Event",
      "rating": 4.5,
      "review_count": 18000,
      "images": [
        "img/jakartainternationalexpo1.jpg",
        "img/jakartainternationalexpo2.jpeg",
        "img/jakartainternationalexpo3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Pusat pameran, konser, dan festival berskala internasional."
    },
    {
      "id": 30,
      "name": "Moja Museum",
      "category": "Hiburan",
      "lat": -6.216,
      "lng": 106.7968927,
      "address": "Komplek Gelora Bung Karno",
      "hours": "11:00-19:30",
      "rating": 4.5,
      "review_count": 12000,
      "images": [
        "img/mojamuseum1.webp",
        "img/mojamuseum2.jpg",
        "img/mojamuseum3.png"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Spot kreatif dan interaktif yang penuh warna untuk berfoto."
    },
    {
      "id": 31,
      "name": "Houbii Urban Adventure Park",
      "category": "Hiburan",
      "lat": -6.278,
      "lng": 106.7687829,
      "address": "Jl. Metro Pondah Indah",
      "hours": "12:00-21:00",
      "rating": 4.6,
      "review_count": 9500,
      "images": [
        "img/houbiiurbanadventurepark1.jpg",
        "img/houbiiurbanadventurepark2.jpeg",
        "img/houbiiurbanadventurepark3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Aktivitas fisik penuh tantangan, dari trampolin hingga climbing."
    },
    {
      "id": 32,
      "name": "Senayan Park (SPARK Skywalk)",
      "category": "Hiburan",
      "lat": -6.215,
      "lng": 106.8039742,
      "address": "Jl. Gerbang Pemuda No.3",
      "hours": "11:00-22:00",
      "rating": 4.6,
      "review_count": 16000,
      "images": [
        "img/senayanpark1.jpg",
        "img/senayanpark2.jpg",
        "img/senayanpark3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Menikmati city view terbaik dari ketinggian dengan nuansa romantis."
    },
    {
      "id": 33,
      "name": "Jakarta International Stadium (JIS)",
      "category": "Hiburan",
      "lat": -6.136,
      "lng": 106.8578905,
      "address": "Jl. Sunter Permai Raya",
      "hours": "Sesuai Jadwal Event",
      "rating": 4.7,
      "review_count": 20000,
      "images": [
        "img/jakartainternationalstadium1.jpg",
        "img/jakartainternationalstadium2.jpg",
        "img/jakartainternationalstadium3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Ikon olahraga baru Jakarta untuk menonton pertandingan kelas internasional."
    },
    {
      "id": 34,
      "name": "Stadion Utama Gelora Bung Karno",
      "category": "Hiburan",
      "lat": -6.218,
      "lng": 106.7980952,
      "address": "Jl. Pintu Satu Senayan",
      "hours": "Sesuai Jadwal Event",
      "rating": 4.8,
      "review_count": 40000,
      "images": [
        "img/stadiumutamagelorabungkarno1.jpg",
        "img/stadiumutamagelorabungkarno2.jpg",
        "img/stadiumutamagelorabungkarno3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Landmark historis untuk menikmati atmosfer olahraga dan konser besar."
    },
    {
      "id": 35,
      "name": "Dermaga 16 Marina Ancol",
      "category": "Bahari",
      "lat": -6.117,
      "lng": 106.8268431,
      "address": "Taman Impian Jaya Ancol",
      "hours": "07:00-17:00",
      "rating": 4.5,
      "review_count": 5500,
      "images": [
        "img/dermagaancol1.jpg",
        "img/dermagaancol2.jpg",
        "img/dermagaancol3.jpeg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Titik keberangkatan utama menuju Kepulauan Seribu."
    },
    {
      "id": 36,
      "name": "Pantai Ancol",
      "category": "Bahari",
      "lat": -6.12,
      "lng": 106.8474139,
      "address": "Taman Impian Jaya Ancol",
      "hours": "24 Jam",
      "rating": 4.4,
      "review_count": 18000,
      "images": [
        "img/pantaiancol1.jpg",
        "img/pantaiancol2.jpg",
        "img/pantaiancol3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Destinasi populer untuk menikmati sunset dan pasir putih buatan."
    },
    {
      "id": 37,
      "name": "Pelabuhan Sunda Kelapa",
      "category": "Bahari",
      "lat": -6.119,
      "lng": 106.8036197,
      "address": "Jl. Maritim No.8",
      "hours": "24 Jam",
      "rating": 4.3,
      "review_count": 9000,
      "images": [
        "img/pelabuhansundakelapa1.jpg",
        "img/pelabuhansundakelapa2.jpg",
        "img/pelabuhansundakelapa3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Merasakan sejarah pelayaran Nusantara dengan kapal phinisi yang ikonik."
    },
    {
      "id": 38,
      "name": "Pulau Pramuka",
      "category": "Bahari",
      "lat": -5.748,
      "lng": 106.6086322,
      "address": "Kepulauan Seribu",
      "hours": "24 Jam",
      "rating": 4.7,
      "review_count": 7000,
      "images": [
        "img/pulaupramuka1.jpg",
        "img/pulaupramuka2.jpg",
        "img/pulaupramuka3.jpg"
      ],
      "district": "Kepulauan Seribu",
      "short_desc": "Pusat konservasi penyu, cocok untuk wisata edukasi dan menikmati laut."
    },
    {
      "id": 39,
      "name": "Pulau Tidung",
      "category": "Bahari",
      "lat": -5.805,
      "lng": 106.4974934,
      "address": "Kepulauan Seribu",
      "hours": "24 Jam",
      "rating": 3.7,
      "review_count": 11000,
      "images": [
        "img/Pulau Tidung1.jpeg",
        "img/Pulau Tidung2.jpg",
        "img/Pulau Tidung3.jpg"
      ],
      "district": "Kepulauan Seribu",
      "short_desc": "Terkenal dengan Jembatan Cinta dan aktivitas snorkeling."
    },
    {
      "id": 40,
      "name": "Pulau Pari",
      "category": "Bahari",
      "lat": -5.856,
      "lng": 106.4947195,
      "address": "Kepulauan Seribu",
      "hours": "24 Jam",
      "rating": 4.0,
      "review_count": 8000,
      "images": [
        "img/pulaupari1.jpg",
        "img/pulaupari2.jpg",
        "img/pulaupari3.webp"
      ],
      "district": "Kepulauan Seribu",
      "short_desc": "Wisata bahari dengan pasir putih alami dan suasana tenang."
    },
    {
      "id": 41,
      "name": "Pulau Bidadari ",
      "category": "Bahari",
      "lat": -6.027,
      "lng": 106.746944,
      "address": "Kepulauan Seribu",
      "hours": "24 Jam",
      "rating": 4.5,
      "review_count": 6500,
      "images": [
        "img/pulaubidadari1.jpeg",
        "img/pulaubidadari2.jpg",
        "img/pulaubidadari3.jpg"
      ],
      "district": "Kepulauan Seribu",
      "short_desc": "Memadukan wisata sejarah dan pantai dengan benteng peninggalan Belanda."
    },
    {
      "id": 42,
      "name": "Pulau Onrust (Taman Arkeologi)",
      "category": "Bahari",
      "lat": -6.031,
      "lng": 106.7324611,
      "address": "Kepulauan Seribu",
      "hours": "08:00-16:00",
      "rating": 4.6,
      "review_count": 5800,
      "images": [
        "img/pulauonrust1.jpg",
        "img/pulauonrust2.jpg",
        "img/pulauonrust3.jpg"
      ],
      "district": "Kepulauan Seribu",
      "short_desc": "Pulau bersejarah yang sarat nilai arkeologi dan peninggalan kolonial."
    },
    {
      "id": 43,
      "name": "Pulau Macan",
      "category": "Bahari",
      "lat": -5.619,
      "lng": 106.5397002,
      "address": "Kepulauan Seribu",
      "hours": "24 Jam",
      "rating": 4.5,
      "review_count": 4200,
      "images": [
        "img/pulaumacan1.jpg",
        "img/pulaumacan2.jpg",
        "img/pulaumacan3.jpg"
      ],
      "district": "Kepulauan Seribu",
      "short_desc": "Resor eco-friendly dengan suasana privat untuk liburan eksklusif."
    },
    {
      "id": 44,
      "name": "Dermaga Muara Angke",
      "category": "Bahari",
      "lat": -6.108,
      "lng": 106.7668505,
      "address": "Jl. Dermaga Muara Angke",
      "hours": "24 Jam",
      "rating": 4.5,
      "review_count": 7500,
      "images": [
        "img/dermagamuaraangke1.jpg",
        "img/dermagamuaraangke2.jpg",
        "img/dermagamuaraangke3.jpeg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Pintu masuk alternatif ke Kepulauan Seribu dengan nuansa tradisional."
    },
    {
      "id": 45,
      "name": "Grand Indonesia",
      "category": "Belanja",
      "lat": -6.195,
      "lng": 106.819145,
      "address": "Jl. M.H. Thamrin No.1",
      "hours": "10:00-22:00",
      "rating": 4.7,
      "review_count": 55000,
      "images": [
        "img/grandindonesia1.jpg",
        "img/grandindonesia2.jpg",
        "img/grandindonesia3.webp"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "One-stop shopping mewah, kuliner variatif, dan spot foto kekinian."
    },
    {
      "id": 46,
      "name": "Plaza Indonesia",
      "category": "Belanja",
      "lat": -6.193,
      "lng": 106.8193719,
      "address": "Jl. M.H. Thamrin No.28-30",
      "hours": "10:00-22:00",
      "rating": 4.7,
      "review_count": 48000,
      "images": [
        "img/plazaindonesia1.png",
        "img/plazaindonesia2.jpg",
        "img/plazaindonesia3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Destinasi belanja premium dengan brand internasional kelas atas."
    },
    {
      "id": 47,
      "name": "Senayan City",
      "category": "Belanja",
      "lat": -6.226,
      "lng": 106.7944368,
      "address": "Jl. Asia Afrika Lot. 19",
      "hours": "10:00-22:00",
      "rating": 4.7,
      "review_count": 45000,
      "images": [
        "img/senayancity1.webp",
        "img/senayancity2.jpg",
        "img/senayancity3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Mall bergaya modern dengan perpaduan hiburan, kuliner, dan fashion."
    },
    {
      "id": 48,
      "name": "Pacific Place",
      "category": "Belanja",
      "lat": -6.224,
      "lng": 106.8076109,
      "address": "Jl. Jenderal Sudirman",
      "hours": "10:00-22:00",
      "rating": 4.7,
      "review_count": 42000,
      "images": [
        "img/pacificplace1.jpg",
        "img/pacificplace2.webp",
        "img/pacificplace3.webp"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Dikenal eksklusif dengan brand luxury dan restoran kelas dunia."
    },
    {
      "id": 49,
      "name": "Pondok Indah Mall",
      "category": "Belanja",
      "lat": -6.265,
      "lng": 106.7843165,
      "address": "Jl. Metro Pondah Indah",
      "hours": "10:00-22:00",
      "rating": 4.6,
      "review_count": 40000,
      "images": [
        "img/pondokindahmall1.jpeg",
        "img/pondokindahmall2.jpg",
        "img/pondokindahmall3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Pilihan keluarga dengan fasilitas lengkap dari ice skating hingga bioskop."
    },
    {
      "id": 50,
      "name": "Summarecon Mall Kelapa Gading",
      "category": "Belanja",
      "lat": -6.158,
      "lng": 106.9053893,
      "address": "Jl. Boulevard Kelapa Gading",
      "hours": "10:00-22:00",
      "rating": 4.6,
      "review_count": 38000,
      "images": [
        "img/summareconmallkelapagading1.png",
        "img/summareconmallkelapagading2.jpg",
        "img/summareconmallkelapagading3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Cocok untuk wisata kuliner karena pilihan makanannya sangat beragam."
    },
    {
      "id": 51,
      "name": "Mall Kota Kasablanka",
      "category": "Belanja",
      "lat": -6.224,
      "lng": 106.8401843,
      "address": "Jl. Casablanca Raya Kav. 88",
      "hours": "10:00-22:00",
      "rating": 4.6,
      "review_count": 43000,
      "images": [
        "img/mallkosakatablanka1.jpg",
        "img/mallkosakatablanka2.jpg",
        "img/mallkosakatablanka3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Pengalaman belanja modern dengan event kreatif dan area fashion."
    },
    {
      "id": 52,
      "name": "FX Sudirman",
      "category": "Belanja",
      "lat": -6.222,
      "lng": 106.8013357,
      "address": "Jl. Jenderal Sudirman, Pintu Satu Senayan",
      "hours": "10:00-22:00",
      "rating": 4.5,
      "review_count": 32000,
      "images": [
        "img/fxsudirman1.webp",
        "img/fxsudirman2.jpg",
        "img/fxsudirman3.webp"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Pilihan tepat untuk hangout di pusat kota dengan event komunitas."
    },
    {
      "id": 53,
      "name": "ITC Mangga Dua",
      "category": "Belanja",
      "lat": -6.136,
      "lng": 106.8218018,
      "address": "Jl. Mangga Dua Raya",
      "hours": "10:00-18:00",
      "rating": 4.4,
      "review_count": 28000,
      "images": [
        "img/itcmanggadua1.jpg",
        "img/itcmanggadua2.jpg",
        "img/itcmanggadua3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Surga belanja barang grosir, dari elektronik hingga fashion."
    },
    {
      "id": 54,
      "name": "Pasar Tanah Abang",
      "category": "Belanja",
      "lat": -6.185,
      "lng": 106.8070603,
      "address": "Jl. K.H. Mas Mansyur",
      "hours": "08:00-16:00",
      "rating": 4.4,
      "review_count": 35000,
      "images": [
        "img/pasartanahabang1.jpeg",
        "img/pasartanahabang2.jpg",
        "img/pasartanahabang3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Pusat tekstil terbesar se-Asia Tenggara, pilihan utama untuk belanja pakaian."
    },
    {
      "id": 55,
      "name": "Monumen Nasional (Monas)",
      "category": "Budaya",
      "lat": -6.175392,
      "lng": 106.827153,
      "address": "Gambir, Jakarta Pusat",
      "hours": "08:00-22:00",
      "rating": 4.6,
      "review_count": 60000,
      "images": [
        "img/monas1.jpg",
        "img/monas2.jpg",
        "img/monas3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Ikon megah Jakarta yang menghadirkan pengalaman sejarah sekaligus panorama kota."
    },
    {
      "id": 56,
      "name": "Kota Tua / Fatahillah Square",
      "category": "Budaya",
      "lat": -6.1352,
      "lng": 106.8133,
      "address": "Pinangsia, Taman Sari",
      "hours": "24 Jam",
      "rating": 4.6,
      "review_count": 58000,
      "images": [
        "img/kotatua1.jpg",
        "img/kotatua2.jpg",
        "img/kotatua3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Destinasi klasik dengan bangunan kolonial, museum, dan suasana tempo dulu."
    },
    {
      "id": 57,
      "name": "Museum Sejarah Jakarta",
      "category": "Budaya",
      "lat": -6.135585,
      "lng": 106.813335,
      "address": "Jl. Taman Fatahillah No.1",
      "hours": "09:00-15:00",
      "rating": 4.7,
      "review_count": 25000,
      "images": [
        "img/museumjakarta1.webp",
        "img/museumjakarta2.webp",
        "img/museumjakarta3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Tempat ideal mengenal perjalanan Jakarta melalui koleksi sejarahnya."
    },
    {
      "id": 58,
      "name": "Museum Bank Indonesia",
      "category": "Budaya",
      "lat": -6.136554,
      "lng": 106.813385,
      "address": "Jl. Pintu Besar Utara No.3",
      "hours": "08:00-15:30",
      "rating": 4.7,
      "review_count": 22000,
      "images": [
        "img/museumbank1.jpg",
        "img/museumbank2.jpg",
        "img/museumbank3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Wisata edukatif yang menceritakan kisah uang, perbankan, dan ekonomi."
    },
    {
      "id": 59,
      "name": "Museum Wayang",
      "category": "Budaya",
      "lat": -6.135905,
      "lng": 106.81298,
      "address": "Jl. Pintu Besar Utara No.27",
      "hours": "09:00-15:00",
      "rating": 4.5,
      "review_count": 15000,
      "images": [
        "img/museumwayang1.jpg",
        "img/museumwayang2.jpg",
        "img/museumwayang3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Dunia wayang dari Nusantara hingga mancanegara yang penuh warna dan cerita."
    },
    {
      "id": 60,
      "name": "Galeri Nasional Indonesia",
      "category": "Budaya",
      "lat": -6.177708,
      "lng": 106.832932,
      "address": "Jl. Medan Merdeka Timur No.14",
      "hours": "10:00-19:00",
      "rating": 4.7,
      "review_count": 18000,
      "images": [
        "img/galerinasional1.jpg",
        "img/galerinasional2.jpg",
        "img/galerinasional3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Ruang seni kontemporer dengan pameran menawan yang memanjakan mata."
    },
    {
      "id": 61,
      "name": "Museum Tekstil Jakarta",
      "category": "Budaya",
      "lat": -6.18756,
      "lng": 106.80122,
      "address": "Jl. Ks. Tubun No.2-4",
      "hours": "09:00-15:00",
      "rating": 4.5,
      "review_count": 12000,
      "images": [
        "img/museumtekstil1.webp",
        "img/museumtekstil2.webp",
        "img/museumtekstil3.webp"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Tempat belajar sekaligus menikmati keindahan kain tradisional Indonesia."
    },
    {
      "id": 62,
      "name": "Museum MACAN",
      "category": "Budaya",
      "lat": -6.16998,
      "lng": 106.78006,
      "address": "AKR Tower Level M",
      "hours": "10:00-18:00",
      "rating": 4.5,
      "review_count": 20000,
      "images": [
        "img/museummacan1.webp",
        "img/museummacan2.webp",
        "img/museummacan3.jpg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Galeri seni modern dengan instalasi unik dan karya dunia."
    },
    {
      "id": 63,
      "name": "Taman Ismail Marzuki",
      "category": "Budaya",
      "lat": -6.19635,
      "lng": 106.83987,
      "address": "Jl. Cikini Raya No.73",
      "hours": "09:00-20:00",
      "rating": 4.8,
      "review_count": 28000,
      "images": [
        "img/tamanismail1.jpg",
        "img/tamanismail2.webp",
        "img/tamanismail3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Pusat seni dan budaya dengan pertunjukan teater, musik, hingga pameran seni."
    },
    {
      "id": 64,
      "name": "Setu Babakan",
      "category": "Budaya",
      "lat": -6.3419,
      "lng": 106.8159,
      "address": "Srengseng Sawah, Jagakarsa",
      "hours": "09:00-17:00",
      "rating": 4.4,
      "review_count": 16000,
      "images": [
        "img/setubabakan1.jpg",
        "img/setubabakan2.jpg",
        "img/setubabakan3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Wisata budaya Betawi dengan rumah tradisional dan kuliner khas."
    },
    {
      "id": 65,
      "name": "Hutan Kota GBK",
      "category": "Alam",
      "lat": -6.21895,
      "lng": 106.80276,
      "address": "Kawasan Gelora Bung Karno",
      "hours": "06:00-22:00",
      "rating": 4.7,
      "review_count": 30000,
      "images": [
        "img/hutangbk1.webp",
        "img/hutangbk1.webp",
        "img/hutangbk3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Ruang hijau asri di tengah kota, cocok untuk olahraga dan piknik."
    },
    {
      "id": 66,
      "name": "Tebet Eco Park",
      "category": "Alam",
      "lat": -6.23878,
      "lng": 106.85862,
      "address": "Jl. Tebet Barat Raya",
      "hours": "06:00-18:00",
      "rating": 4.7,
      "review_count": 28000,
      "images": [
        "img/tebetecopark1.jpg",
        "img/tebetecopark2.jpeg",
        "img/tebetecopark3.jpg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Taman modern dengan jembatan ikonik dan wahana anak."
    },
    {
      "id": 67,
      "name": "TWA Mangrove Angke Kapuk",
      "category": "Alam",
      "lat": -6.1189,
      "lng": 106.7449,
      "address": "Kamal Muara, Penjaringan",
      "hours": "08:00-17:00",
      "rating": 4.3,
      "review_count": 22000,
      "images": [
        "img/mangrovekapuk1.webp",
        "img/mangrovekapuk2.webp",
        "img/mangrovekapuk3.webp"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Wisata alam dengan hutan bakau, jembatan kayu, dan suasana ekowisata."
    },
    {
      "id": 68,
      "name": "Taman Suropati",
      "category": "Alam",
      "lat": -6.19951,
      "lng": 106.83247,
      "address": "Jl. Taman Suropati No.5, Menteng",
      "hours": "24 Jam",
      "rating": 4.6,
      "review_count": 19000,
      "images": [
        "img/tamansuropati1.webp",
        "img/tamansuropati2.jpg",
        "img/tamansuropati3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Taman bersejarah dengan udara sejuk dan suasana damai di jantung kota."
    },
    {
      "id": 69,
      "name": "Taman Menteng",
      "category": "Alam",
      "lat": -6.19994,
      "lng": 106.83214,
      "address": "Jl. HOS. Cokroaminoto, Menteng",
      "hours": "06:00-22:00",
      "rating": 4.5,
      "review_count": 18000,
      "images": [
        "img/tamanmenteng1.jpg",
        "img/tamanmenteng2.webp",
        "img/tamanmenteng3.webp"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Taman modern dengan fasilitas olahraga dan arsitektur unik."
    },
    {
      "id": 70,
      "name": "Lapangan Banteng Park",
      "category": "Alam",
      "lat": -6.17099,
      "lng": 106.83441,
      "address": "Pasar Baru, Sawah Besar",
      "hours": "06:00-21:00",
      "rating": 4.7,
      "review_count": 25000,
      "images": [
        "img/lapanganbanteng1.jpg",
        "img/lapanganbanteng2.jpg",
        "img/lapanganbanteng3.avif"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Ikonik dengan air mancur menari, cocok untuk rekreasi sore."
    },
    {
      "id": 71,
      "name": "Taman Cattleya",
      "category": "Alam",
      "lat": -6.18952,
      "lng": 106.79077,
      "address": "Kemanggisan, Palmerah",
      "hours": "07:00-18:00",
      "rating": 4.5,
      "review_count": 13000,
      "images": [
        "img/tamancattleya1.jpg",
        "img/tamancattleya2.jpg",
        "img/tamancattleya3.webp"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Taman hijau rindang yang pas untuk jogging atau bersantai."
    },
    {
      "id": 72,
      "name": "Taman Waduk Pluit",
      "category": "Alam",
      "lat": -6.11812,
      "lng": 106.79033,
      "address": "Jl. Pluit Timur Raya",
      "hours": "06:00-20:00",
      "rating": 4.4,
      "review_count": 15000,
      "images": [
        "img/tamanwadukpluit1.webp",
        "img/tamanwadukpluit2.jpg",
        "img/tamanwadukpluit3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Wisata waduk yang disulap menjadi taman kota yang menyegarkan."
    },
    {
      "id": 73,
      "name": "Situ Lembang Park",
      "category": "Alam",
      "lat": -6.19904,
      "lng": 106.83371,
      "address": "Jl. Lembang Terusan No.D-59",
      "hours": "24 Jam",
      "rating": 4.6,
      "review_count": 16000,
      "images": [
        "img/situlembang`.jpg",
        "img/situlembang2.jpg",
        "img/situlembang3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Danau cantik dengan suasana tenang, cocok untuk relaksasi."
    },
    {
      "id": 74,
      "name": "Allianz Ecopark (Ancol)",
      "category": "Alam",
      "lat": -6.12562,
      "lng": 106.833781,
      "address": "Taman Impian Jaya Ancol",
      "hours": "06:00-17:00",
      "rating": 4.5,
      "review_count": 17000,
      "images": [
        "img/allianzecopark1.jpeg",
        "allianzecopark2.webp",
        "allianzecopark3.jpg"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Taman ekowisata yang memadukan edukasi lingkungan dengan keseruan."
    },
    {
      "id": 75,
      "name": "Perpustakaan Nasional RI",
      "category": "Edukatif",
      "lat": -6.18394,
      "lng": 106.82994,
      "address": "Jl. Medan Merdeka Selatan No.11",
      "hours": "08:00-18:00",
      "rating": 4.7,
      "review_count": 24000,
      "images": [
        "img/perpustakaannasional1.jpg",
        "img/perpustakaannasional2.jpg",
        "img/perpustakaannasional3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Gedung megah dengan koleksi buku melimpah, surga bagi pecinta literasi."
    },
    {
      "id": 76,
      "name": "Planetarium Jakarta (TIM)",
      "category": "Edukatif",
      "lat": -6.19607,
      "lng": 106.83976,
      "address": "Taman Ismail Marzuki",
      "hours": "Sesuai Jadwal Pertunjukan",
      "rating": 4.6,
      "review_count": 19000,
      "images": [
        "img/planetariumjakarta1.jpg",
        "img/planetariumjakarta2.jpg",
        "img/planetariumjakarta3.jpg"
      ],
      "district": "Jakarta Pusat",
      "short_desc": "Petualangan langit dan bintang dengan pertunjukan astronomi yang memukau."
    },
    {
      "id": 77,
      "name": "Museum Satria Mandala",
      "category": "Edukatif",
      "lat": -6.23169,
      "lng": 106.818536,
      "address": "Jl. Gatot Subroto No.14",
      "hours": "09:00-15:00",
      "rating": 4.6,
      "review_count": 14000,
      "images": [
        "img/museumsatriamandala1.webp  ",
        "img/museumsatriamandala2.jpg",
        "img/museumsatriamandala3.jpeg"
      ],
      "district": "Jakarta Selatan",
      "short_desc": "Wisata edukasi sejarah militer dengan koleksi senjata dan diorama."
    },
    {
      "id": 78,
      "name": "Museum Bahari",
      "category": "Edukatif",
      "lat": -6.12587,
      "lng": 106.81154,
      "address": "Jl. Ps. Ikan No.1",
      "hours": "09:00-15:00",
      "rating": 4.5,
      "review_count": 11000,
      "images": [
        "img/museumbahari1.webp",
        "img/museumbahari2.webp",
        "img/museumbahari3.webp"
      ],
      "district": "Jakarta Utara",
      "short_desc": "Gudang VOC yang disulap jadi museum sejarah maritim Nusantara."
    },
    {
      "id": 79,
      "name": "Jakarta Aquarium & Safari",
      "category": "Edukatif",
      "lat": -6.17669,
      "lng": 106.79094,
      "address": "Neo Soho Mall, Jl. Letjen S. Parman",
      "hours": "10:00-21:00",
      "rating": 4.7,
      "review_count": 26000,
      "images": [
        "img/jakartaaquariumsafari1.jpeg",
        "img/jakartaaquariumsafari2.jpeg",
        "img/jakartaaquariumsafari3.jpeg"
      ],
      "district": "Jakarta Barat",
      "short_desc": "Akuarium modern dengan ribuan biota laut dan pertunjukan satwa."
    },
    {
      "id": 80,
      "name": "Museum Listrik & Energi Baru (TMII)",
      "category": "Edukatif",
      "lat": -6.30298,
      "lng": 106.89578,
      "address": "Taman Mini Indonesia Indah",
      "hours": "08:00-16:00",
      "rating": 4.7,
      "review_count": 9500,
      "images": [
        "img/museumlistrik1.jpg",
        "img/museumlistrik2.webp",
        "img/museumlistrik3.webp"
      ],
      "district": "Jakarta Timur",
      "short_desc": "Tempat edukasi sains yang memperkenalkan dunia listrik dan energi."
    },
    {
      "id": 81,
      "name": "Museum Nasional Indonesia",
      "category": "Budaya",
      "lat": -6.1787005,
      "lng": null,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 18407,
      "images": [
        "img/museumNasionalIndonesia1.webp",
        "img/museumNasionalIndonesia2.webp",
        "img/museumNasionalIndonesia3.webp"
      ],
      "district": "",
      "short_desc": "Museum nasional dengan koleksi arkeologi–etnografi Nusantara."
    },
    {
      "id": 82,
      "name": "Museum Kebangkitan Nasional (STOVIA)",
      "category": "Budaya",
      "lat": null,
      "lng": null,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 2456,
      "images": [
        "img/museumKebangkitan1.webp",
        "img/museumKebangkitan2.webp",
        "img/museumKebangkitan3.webp"
      ],
      "district": "",
      "short_desc": "Jejak awal pergerakan nasional; pameran sejarah STOVIA."
    },
    {
      "id": 83,
      "name": "Museum Sumpah Pemuda",
      "category": "Budaya",
      "lat": -6.183685,
      "lng": 106.843106,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 1262,
      "images": [
        "img/MuseumSumpah1.webp",
        "img/MuseumSumpah2.webp",
        "img/MuseumSumpah3.webp"
      ],
      "district": "",
      "short_desc": "Lokasi deklarasi Sumpah Pemuda 1928 dengan koleksi tematik."
    },
    {
      "id": 84,
      "name": "Museum Perumusan Naskah Proklamasi",
      "category": "Budaya",
      "lat": -6.200436,
      "lng": 106.831084,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 1123,
      "images": [
        "img/MuseumProklamasi1.webp",
        "img/MuseumProklamasi2.webp",
        "img/MuseumProklamasi3.webp"
      ],
      "district": "",
      "short_desc": "Rumah bersejarah tempat perumusan teks Proklamasi 1945."
    },
    {
      "id": 85,
      "name": "Gedung Joang ’45",
      "category": "Budaya",
      "lat": -6.1875,
      "lng": 106.8379,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 1828,
      "images": [
        "img/gedung45_1.webp",
        "img/gedung45_2.webp",
        "img/gedung45_3.webp"
      ],
      "district": "",
      "short_desc": "Museum perjuangan kemerdekaan bernuansa art deco."
    },
    {
      "id": 86,
      "name": "Museum Basoeki Abdullah",
      "category": "Budaya",
      "lat": -6.289762,
      "lng": 106.793301,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 1280,
      "images": [
        "img/MuseumBasuki1.webp",
        "img/MuseumBasuki2.webp",
        "img/MuseumBasuki3.webp"
      ],
      "district": "",
      "short_desc": "Koleksi seni dan artefak maestro Basoeki Abdullah."
    },
    {
      "id": 87,
      "name": "Museum Mandiri (Bank Mandiri)",
      "category": "Budaya",
      "lat": -6.138112,
      "lng": 106.813205,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 2436,
      "images": [
        "img/museumMandiri1.webp",
        "img/museumMandiri2.webp",
        "img/museumMandiri3.webp"
      ],
      "district": "",
      "short_desc": "Museum perbankan kolonial di kawasan Kota Tua."
    },
    {
      "id": 88,
      "name": "Museum Seni Rupa dan Keramik",
      "category": "Budaya",
      "lat": -6.1349,
      "lng": 106.8136,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 3774,
      "images": [
        "img/senuRupaKeramik1.webp",
        "img/senuRupaKeramik2.webp",
        "img/senuRupaKeramik3.webp"
      ],
      "district": "",
      "short_desc": "Koleksi seni rupa Indonesia dan keramik Nusantara."
    },
    {
      "id": 89,
      "name": "Museum Hakka Indonesia (TMII)",
      "category": "Budaya",
      "lat": -6.305389,
      "lng": 106.903999,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 233,
      "images": [
        "img/MuseumHakka1.webp",
        "img/MuseumHakka2.webp",
        "img/MuseumHakka3.webp"
      ],
      "district": "",
      "short_desc": "Museum komunitas Hakka; arsitektur terinspirasi tulou Fujian."
    },
    {
      "id": 90,
      "name": "Museum Layang-Layang Indonesia",
      "category": "Budaya",
      "lat": -6.3078,
      "lng": 106.7906,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 1888,
      "images": [
        "img/MuseumLayang1.webp",
        "img/MuseumLayang2.webp",
        "img/MuseumLayang3.webp"
      ],
      "district": "",
      "short_desc": "Museum tematik layang-layang dengan workshop kreatif."
    },
    {
      "id": 91,
      "name": "Hutan Kota Srengseng",
      "category": "Alam",
      "lat": -6.21068,
      "lng": 106.76439,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.4,
      "review_count": 9812,
      "images": [
        "img/hutanSrengseng1.webp",
        "img/hutanSrengseng2.webp",
        "img/hutanSrengseng3.webp"
      ],
      "district": "",
      "short_desc": "Hutan kota rindang untuk jogging, piknik, dan pengamatan burung."
    },
    {
      "id": 92,
      "name": "Taman Ayodya",
      "category": "Alam",
      "lat": -6.245475,
      "lng": 106.794486,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 11443,
      "images": [
        "img/TamanAyodya1.webp",
        "img/TamanAyodya2.webp",
        "img/TamanAyodya3.webp"
      ],
      "district": "",
      "short_desc": "Taman kota ikonik dengan kolam dan area duduk nyaman."
    },
    {
      "id": 93,
      "name": "Taman Tabebuya Jagakarsa",
      "category": "Alam",
      "lat": -6.32815,
      "lng": 106.81028,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 3826,
      "images": [
        "img/TamanTabebuya1.webp",
        "img/TamanTabebuya2.webp",
        "img/TamanTabebuya3.webp"
      ],
      "district": "",
      "short_desc": "Taman tematik dengan pepohonan tabebuya nan fotogenik."
    },
    {
      "id": 94,
      "name": "Taman Spathodea",
      "category": "Alam",
      "lat": -6.3189,
      "lng": 106.8297,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 5675,
      "images": [
        "img/TamanSpathodea1.webp",
        "img/TamanSpathodea2.webp",
        "img/TamanSpathodea3.jpg"
      ],
      "district": "",
      "short_desc": "Taman lingkungan hijau dengan jalur lari dan taman bermain."
    },
    {
      "id": 95,
      "name": "RPTRA Kalijodo / Kalijodo Park",
      "category": "Alam",
      "lat": -6.1409,
      "lng": 106.7932,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.3,
      "review_count": 57,
      "images": [
        "img/RPTRA Kalijodo1.webp",
        "img/RPTRA Kalijodo2.webp",
        "img/RPTRA Kalijodo3.webp"
      ],
      "district": "",
      "short_desc": "Ruang publik ramah keluarga dengan skatepark dan area hijau."
    },
    {
      "id": 96,
      "name": "Waduk Ria Rio Park",
      "category": "Alam",
      "lat": -6.1742,
      "lng": 106.8914,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.4,
      "review_count": 2136,
      "images": [
        "img/Waduk Ria Rio1.webp",
        "img/Waduk Ria Rio2.webp",
        "img/Waduk Ria Rio3.webp"
      ],
      "district": "",
      "short_desc": "Danau buatan dengan lintasan jogging dan pemandangan kota."
    },
    {
      "id": 97,
      "name": "Taman Langsat",
      "category": "Alam",
      "lat": -6.2465,
      "lng": 106.7996,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 5771,
      "images": [
        "img/Taman Langsat1.webp",
        "img/Taman Langsat2.webp",
        "img/Taman Langsat3.webp"
      ],
      "district": "",
      "short_desc": "Taman rindang di Kebayoran Baru, cocok untuk relaksasi."
    },
    {
      "id": 98,
      "name": "Taman Mataram",
      "category": "Alam",
      "lat": -6.2479,
      "lng": 106.809,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 3587,
      "images": [
        "img/Taman Mataram1.webp",
        "img/Taman Mataram2.webp",
        "img/Taman Mataram3.webp"
      ],
      "district": "",
      "short_desc": "Taman lingkungan dengan jalur pedestrian teduh."
    },
    {
      "id": 99,
      "name": "Taman Cempaka Putih",
      "category": "Alam",
      "lat": -6.1797,
      "lng": 106.8678,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 17,
      "images": [
        "img/Taman Cempaka Putih1.webp",
        "img/Taman Cempaka Putih2.webp",
        "img/Taman Cempaka Putih3.webp"
      ],
      "district": "",
      "short_desc": "Ruang hijau lingkungan untuk olahraga dan berkumpul."
    },
    {
      "id": 100,
      "name": "Taman Situ Babakan (danau sisi timur)",
      "category": "Alam",
      "lat": -6.339,
      "lng": 106.8152,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 2462,
      "images": [
        "img/Taman Situ Babakan1.jpg",
        "img/Taman Situ Babakan2.webp",
        "img/Taman Situ Babakan3.webp"
      ],
      "district": "",
      "short_desc": "Zona danau di kawasan budaya Betawi; asri dan sejuk."
    },
    {
      "id": 101,
      "name": "Museum Penerangan (TMII)",
      "category": "Edukatif",
      "lat": -6.3017,
      "lng": 106.8954,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 650,
      "images": [
        "img/Museum Penerangan1.webp",
        "img/Museum Penerangan2.webp",
        "img/Museum Penerangan3.webp"
      ],
      "district": "",
      "short_desc": "Museum sejarah media dan informasi Indonesia."
    },
    {
      "id": 102,
      "name": "Museum Transpotasi (TMII)",
      "category": "Edukatif",
      "lat": -6.3012,
      "lng": 106.8965,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 2643,
      "images": [
        "img/Museum Transpotasi1.jpg",
        "img/Museum Transpotasi2.webp",
        "img/Museum Transpotasi3.webp"
      ],
      "district": "",
      "short_desc": "Museum bertema olahraga dengan koleksi atlet & event."
    },
    {
      "id": 103,
      "name": "Museum Telekomunikasi (TMII)",
      "category": "Edukatif",
      "lat": -6.3019,
      "lng": 106.8959,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.1,
      "review_count": 78,
      "images": [
        "img/Museum Telekomunikasi1.webp",
        "img/Museum Telekomunikasi2.webp",
        "img/Museum Telekomunikasi3.webp"
      ],
      "district": "",
      "short_desc": "Perkembangan telekomunikasi dari analog hingga digital."
    },
    {
      "id": 104,
      "name": "Museum Pusaka (TMII)",
      "category": "Edukatif",
      "lat": -6.3022,
      "lng": 106.8951,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 209,
      "images": [
        "img/Museum Pusaka1.jpg",
        "img/Museum Pusaka2.webp",
        "img/Museum Pusaka3.webp"
      ],
      "district": "",
      "short_desc": "Koleksi keris dan pusaka Nusantara lintas budaya."
    },
    {
      "id": 105,
      "name": "Museum Serangga & Taman Kupu-Kupu (TMII)",
      "category": "Edukatif",
      "lat": -6.3027,
      "lng": 106.8958,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/Museum Serangga1.jpg",
        "img/Museum Serangga1.jpg",
        "img/Museum Serangga1.jpg"
      ],
      "district": "",
      "short_desc": "Edukasi keanekaragaman serangga dan konservasi kupu-kupu."
    },
    {
      "id": 106,
      "name": "Museum Indonesia (TMII)",
      "category": "Edukatif",
      "lat": -6.3041,
      "lng": 106.894,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 1148,
      "images": [
        "img/Museum Indonesia1.webp",
        "img/Museum Indonesia2.webp",
        "img/Museum Indonesia3.webp"
      ],
      "district": "",
      "short_desc": "Museum etnografi ikonik TMII dengan arsitektur Bali."
    },
    {
      "id": 107,
      "name": "Skyworld Indonesia (TMII)",
      "category": "Edukatif",
      "lat": -6.299599,
      "lng": 106.8922828,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.4,
      "review_count": 2381,
      "images": [
        "img/skyworld1.jpg",
        "img/skyworld2.jpg",
        "img/skyworld3.jpg"
      ],
      "district": "",
      "short_desc": "Pusat edutainment ruang angkasa dengan planetarium modern."
    },
    {
      "id": 108,
      "name": "Museum Polri",
      "category": "Edukatif",
      "lat": -6.2394477,
      "lng": 106.8001886,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 793,
      "images": [
        "img/museumpolri1.jpg",
        "img/museumpolri2.jpg",
        "img/museumpolri3.jpg"
      ],
      "district": "",
      "short_desc": "Museum sejarah Kepolisian Republik Indonesia."
    },
    {
      "id": 109,
      "name": "Museum Taman Prasasti (komplemen)",
      "category": "Edukatif",
      "lat": -6.172452,
      "lng": 106.817194,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 1921,
      "images": [
        "img/museumprasasti1.jpg",
        "img/museumprasasti2.jpg",
        "img/museumprasasti3.jpg"
      ],
      "district": "",
      "short_desc": "Museum batu nisan kolonial dan patung memorial (edukasi sejarah)."
    },
    {
      "id": 110,
      "name": "Kidzania Jakarta (edutainment)",
      "category": "Edukatif",
      "lat": -6.2250735,
      "lng": 106.8071395,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 11623,
      "images": [
        "img/kidzania1.jpg",
        "img/kidzania2.jpg",
        "img/kidzania3.jpg"
      ],
      "district": "",
      "short_desc": "Edutainment kota mini untuk anak—bermain peran ragam profesi."
    },
    {
      "id": 111,
      "name": "Masjid Cut Meutia",
      "category": "Religi",
      "lat": -6.1875471,
      "lng": 106.8265972,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 11543,
      "images": [
        "img/masjidcutmeutia1.jpg",
        "img/masjidcutmeutia2.jpg",
        "img/masjidcutmeutia3.jpg"
      ],
      "district": "",
      "short_desc": "Masjid berarsitektur kolonial di Menteng, bersejarah."
    },
    {
      "id": 112,
      "name": "Masjid Ramlie Musofa (PIK)",
      "category": "Religi",
      "lat": -6.1461504,
      "lng": 106.8686422,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 11141,
      "images": [
        "img/masjidramliemusofa1.jpg",
        "img/masjidramliemusofa2.jpg",
        "img/masjidramliemusofa3.jpg"
      ],
      "district": "",
      "short_desc": "Masjid bergaya Tiongkok yang fotogenik di PIK."
    },
    {
      "id": 113,
      "name": "Masjid At-Tin (TMII)",
      "category": "Religi",
      "lat": -6.2977165,
      "lng": 106.8815663,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 12084,
      "images": [
        "img/masjidattin1.jpg",
        "img/masjidattin2.jpg",
        "img/masjidattin3.jpg"
      ],
      "district": "",
      "short_desc": "Masjid megah dekat TMII, ikon religi di Jakarta Timur."
    },
    {
      "id": 114,
      "name": "Masjid Agung Sunda Kelapa (komplemen)",
      "category": "Religi",
      "lat": -6.2012775,
      "lng": 106.8295899,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 14542,
      "images": [
        "img/masjidagungsundakelapa1.jpg",
        "img/masjidagungsundakelapa2.jpg",
        "img/masjidagungsundakelapa3.jpg"
      ],
      "district": "",
      "short_desc": "Masjid modern dengan kegiatan komunitas aktif."
    },
    {
      "id": 115,
      "name": "GPIB Paulus Jakarta",
      "category": "Religi",
      "lat": -6.2004642,
      "lng": 106.8289455,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 1369,
      "images": [
        "img/gpibpaulus1.jpg",
        "img/gpibpaulus2.jpg",
        "img/gpibpaulus3.jpg"
      ],
      "district": "",
      "short_desc": "Gereja Protestan berarsitektur kolonial di Menteng."
    },
    {
      "id": 116,
      "name": "Gereja Santa Theresia",
      "category": "Religi",
      "lat": -6.1889189,
      "lng": 106.8228798,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 4583,
      "images": [
        "img/gerejasantatheresia1.jpg",
        "img/gerejasantatheresia2.jpg",
        "img/gerejasantatheresia3.jpg"
      ],
      "district": "",
      "short_desc": "Gereja Katolik klasik di kawasan Menteng."
    },
    {
      "id": 117,
      "name": "Masjid Lautze",
      "category": "Religi",
      "lat": -6.1589679,
      "lng": 106.8272074,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 437,
      "images": [
        "img/masjidlautze1.jpg",
        "img/masjidlautze2.jpg",
        "img/masjidlautze3.jpg"
      ],
      "district": "",
      "short_desc": "Masjid bercorak Tionghoa di Sawah Besar, unik dan ikonik."
    },
    {
      "id": 118,
      "name": "Vihara Bahtera Bhakti (Ancol)",
      "category": "Religi",
      "lat": -6.1200116,
      "lng": 106.851201,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 190,
      "images": [
        "img/viharabhakti1.jpg",
        "img/viharabhakti2.jpg",
        "img/viharabhakti3.jpg"
      ],
      "district": "",
      "short_desc": "Kelenteng tua di kawasan pantai Ancol."
    },
    {
      "id": 119,
      "name": "Gereja Katolik Santo Yakobus (Kelapa Gading)",
      "category": "Religi",
      "lat": -6.1573738,
      "lng": 106.8910775,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 1375,
      "images": [
        "img/gerejakatoliksantoyokobus1.jpg",
        "img/gerejakatoliksantoyokobus2.jpg",
        "img/gerejakatoliksantoyokobus3.jpg"
      ],
      "district": "",
      "short_desc": "Gereja Katolik besar di Kelapa Gading."
    },
    {
      "id": 120,
      "name": "Gereja Yohanes Bosco (Sunter)",
      "category": "Religi",
      "lat": -6.1508854,
      "lng": 106.8724901,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 745,
      "images": [
        "img/gerejayohanesbosco1.jpg",
        "img/gerejayohanesbosco2.jpg",
        "img/gerejayohanesbosco3.jpg"
      ],
      "district": "",
      "short_desc": "Paroki aktif dengan kegiatan sosial dan kepemudaan."
    },
    {
      "id": 121,
      "name": "Muara Karang Food Street",
      "category": "Kuliner",
      "lat": -6.1156134,
      "lng": 106.7772954,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/muarakarang1.jpg",
        "img/muarakarang2.jpg",
        "img/muarakarang3.jpg"
      ],
      "district": "",
      "short_desc": "Koridor kuliner seafood & street food populer di Jakarta Utara."
    },
    {
      "id": 122,
      "name": "Mangga Besar Culinary Street",
      "category": "Kuliner",
      "lat": -6.1411297,
      "lng": 106.8051043,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/manggabesar1.jpg",
        "img/manggabesar2.jpg",
        "img/manggabesar3.jpg"
      ],
      "district": "",
      "short_desc": "Kawasan kuliner malam legendaris di Jakarta Pusat/Barat."
    },
    {
      "id": 123,
      "name": "Blok S Food Court",
      "category": "Kuliner",
      "lat": -6.141123,
      "lng": 106.743302,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.4,
      "review_count": 2961,
      "images": [
        "img/bloks1.jpg",
        "img/bloks2.jpg",
        "img/bloks3.jpg"
      ],
      "district": "",
      "short_desc": "Pusat jajanan rakyat favorit dengan cita rasa lokal."
    },
    {
      "id": 124,
      "name": "Cikini Culinary Area",
      "category": "Kuliner",
      "lat": -6.1924427,
      "lng": 106.8343544,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/cikiniculinaryarea1.jpg",
        "img/cikiniculinaryarea2.jpg",
        "img/cikiniculinaryarea3.jpg"
      ],
      "district": "",
      "short_desc": "Koridor kuliner klasik dekat TIM dengan banyak kafe & resto."
    },
    {
      "id": 125,
      "name": "Bendungan Hilir (Benhil) Food Street",
      "category": "Kuliner",
      "lat": -6.2118074,
      "lng": 106.8099867,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 64,
      "images": [
        "img/benhil1.jpg",
        "img/benhil2.jpg",
        "img/benhil3.jpg"
      ],
      "district": "",
      "short_desc": "Warung & kaki lima populer, khas kuliner pekerja kantoran."
    },
    {
      "id": 126,
      "name": "Old Shanghai Sedayu City (Kelapa Gading)",
      "category": "Kuliner",
      "lat": -6.165338,
      "lng": 106.9219253,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 7779,
      "images": [
        "img/kidzania1.jpg",
        "img/kidzania2.jpg",
        "img/kidzania3.jpg"
      ],
      "district": "",
      "short_desc": "Kawasan tematik Tiongkok dengan banyak tenant kuliner."
    },
    {
      "id": 127,
      "name": "Kemang Culinary District",
      "category": "Kuliner",
      "lat": -6.2677346,
      "lng": 106.806442,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/oldshanghai1.jpg",
        "img/oldshanghai2.jpg",
        "img/oldshanghai3.jpg"
      ],
      "district": "",
      "short_desc": "Pusat kafe & resto gaya hidup anak muda Jakarta."
    },
    {
      "id": 128,
      "name": "Cipete Raya Eats (Cipete Selatan)",
      "category": "Kuliner",
      "lat": -6.2677344,
      "lng": 106.806442,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/cipeteraya1.jpg",
        "img/cipeteraya2.jpg",
        "img/cipeteraya3.jpg"
      ],
      "district": "",
      "short_desc": "Koridor kuliner kopi & pastry kekinian."
    },
    {
      "id": 129,
      "name": "Kelapa Gading La Piazza Dining",
      "category": "Kuliner",
      "lat": -6.1591163,
      "lng": 106.906052,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": null,
      "review_count": 0,
      "images": [
        "img/kelapagadinglapiazzadining1.jpg",
        "img/kelapagadinglapiazzadining2.jpg",
        "img/kelapagadinglapiazzadining3.jpg"
      ],
      "district": "",
      "short_desc": "Area outdoor dining dan event kuliner di Kelapa Gading."
    },
    {
      "id": 130,
      "name": "Seaside PIK (Cove at Batavia/Pantai Maju)",
      "category": "Kuliner",
      "lat": -6.0934785,
      "lng": 106.7348289,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 1190,
      "images": [
        "img/seasidepik1.jpg",
        "img/seasidepik2.jpg",
        "img/seasidepik3.jpg"
      ],
      "district": "",
      "short_desc": "Kawasan tepi laut dengan deretan kafe & resto panorama sunset."
    },
    {
      "id": 131,
      "name": "Ocean Dream Samudra (Ancol)",
      "category": "Hiburan",
      "lat": -6.125018,
      "lng": 106.8410255,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 10243,
      "images": [
        "img/oceandreamancol1.jpg",
        "img/oceandreamancol2.jpg",
        "img/oceandreamancol3.jpg"
      ],
      "district": "",
      "short_desc": "Pertunjukan lumba-lumba & edutainment bahari."
    },
    {
      "id": 132,
      "name": "Faunaland Ancol",
      "category": "Hiburan",
      "lat": -6.1243125,
      "lng": 106.8332376,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 3856,
      "images": [
        "img/faunalandancol1.jpg",
        "img/faunalandancol2.jpg",
        "img/faunalandancol3.jpg"
      ],
      "district": "",
      "short_desc": "Kebun binatang mini bertema Papua di Ancol."
    },
    {
      "id": 133,
      "name": "Sky Rink Jakarta (Mall Taman Anggrek)",
      "category": "Hiburan",
      "lat": -6.178996,
      "lng": 106.7893661,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 5782,
      "images": [
        "img/skyrink1.jpg",
        "img/skyrink2.jpg",
        "img/skyrink3.jpg"
      ],
      "district": "",
      "short_desc": "Arena ice skating indoor legendaris di Jakarta."
    },
    {
      "id": 134,
      "name": "Bounce Street Asia Trampoline Park",
      "category": "Hiburan",
      "lat": -6.1477873,
      "lng": 106.8962243,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 2506,
      "images": [
        "img/bouncestreet1.jpg",
        "img/bouncestreet2.jpg",
        "img/bouncestreet3.jpg"
      ],
      "district": "",
      "short_desc": "Taman trampolin keluarga di Kelapa Gading."
    },
    {
      "id": 135,
      "name": "Go!Fun Museum of Illusions (Jakarta)",
      "category": "Hiburan",
      "lat": -6.135854,
      "lng": 106.8095723,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 2146,
      "images": [
        "img/museumillusion1.jpg",
        "img/museumillusion2.jpg",
        "img/museumillusion3.jpg"
      ],
      "district": "",
      "short_desc": "Museum ilusi foto-friendly; spot hiburan keluarga."
    },
    {
      "id": 136,
      "name": "Epicentrum XXI & Rooftop Park (Kuningan)",
      "category": "Hiburan",
      "lat": -6.2172569,
      "lng": 106.8323288,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 7974,
      "images": [
        "img/epicentrum1.jpg",
        "img/epicentrum2.jpg",
        "img/epicentrum3.jpg"
      ],
      "district": "",
      "short_desc": "Kawasan hiburan urban dengan bioskop & ruang terbuka."
    },
    {
      "id": 137,
      "name": "Allianz Ecopark Outbound Zone (Ancol)",
      "category": "Hiburan",
      "lat": -6.1257185,
      "lng": 106.8337811,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 6743,
      "images": [
        "img/allianzecopark1.jpg",
        "img/allianzecopark2.jpg",
        "img/allianzecopark3.jpg"
      ],
      "district": "",
      "short_desc": "Zona petualangan & kegiatan alam keluarga."
    },
    {
      "id": 138,
      "name": "Trans Snow World Bintaro* (opsi dekat Jakarta)",
      "category": "Hiburan",
      "lat": -6.2773095,
      "lng": 106.717104,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 2973,
      "images": [
        "img/transsnow1.jpg",
        "img/transsnow2.jpg",
        "img/transsnow3.jpg"
      ],
      "district": "",
      "short_desc": "Wahana salju indoor (sekitar perbatasan Jakarta)."
    },
    {
      "id": 139,
      "name": "Jakarta International Velodrome (event)",
      "category": "Hiburan",
      "lat": -6.1931676,
      "lng": 106.8872173,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 6315,
      "images": [
        "img/jakartainternasionalvelondrom1.jpg",
        "img/jakartainternasionalvelondrom2.jpg",
        "img/jakartainternasionalvelondrom3.jpg"
      ],
      "district": "",
      "short_desc": "Arena event & olahraga kelas dunia."
    },
    {
      "id": 140,
      "name": "Taman Literasi Blok M (event & komunitas)",
      "category": "Hiburan",
      "lat": -6.2433427,
      "lng": 106.7960522,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 5224,
      "images": [
        "img/tamanliterasiblokm1.jpg",
        "img/tamanliterasiblokm2.jpg",
        "img/tamanliterasiblokm3.jpg"
      ],
      "district": "",
      "short_desc": "Ruang publik kreatif untuk pameran & acara komunitas."
    },
    {
      "id": 141,
      "name": "Pulau Ayer",
      "category": "Bahari",
      "lat": -5.7636109,
      "lng": 106.5727558,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 51,
      "images": [
        "img/pulauayer1.jpg",
        "img/pulauayer2.jpg",
        "img/pulauayer3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau resort dekat Jakarta, cottages di atas air."
    },
    {
      "id": 142,
      "name": "Pulau Putri",
      "category": "Bahari",
      "lat": -5.6119184,
      "lng": 106.0474187,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 3.7,
      "review_count": 3,
      "images": [
        "img/pulauputri1.jpg",
        "img/pulauputri2.jpg",
        "img/pulauputri3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau resort dengan aktivitas snorkeling & glass-bottom boat."
    },
    {
      "id": 143,
      "name": "Pulau Sepa",
      "category": "Bahari",
      "lat": -5.6121481,
      "lng": 106.2873341,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.0,
      "review_count": 56,
      "images": [
        "img/pulausepa1.jpg",
        "img/pulausepa2.jpg",
        "img/pulausepa3.jpg"
      ],
      "district": "",
      "short_desc": "Pantai pasir putih dan spot diving populer."
    },
    {
      "id": 144,
      "name": "Pulau Pelangi Resort",
      "category": "Bahari",
      "lat": -5.5414454,
      "lng": 106.4439809,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.1,
      "review_count": 125,
      "images": [
        "img/pulaupelangi1.jpg",
        "img/pulaupelangi2.jpg",
        "img/pulaupelangi3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau kecil tenang dengan cottage tepi laut."
    },
    {
      "id": 145,
      "name": "Pulau Panggang",
      "category": "Bahari",
      "lat": -5.7293161,
      "lng": 106.5411896,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.2,
      "review_count": 36,
      "images": [
        "img/pulaupanggang1.jpg",
        "img/pulaupanggang2.jpg",
        "img/pulaupanggang3.jpg"
      ],
      "district": "",
      "short_desc": "Permukiman penduduk; pintu ke spot snorkeling sekitar."
    },
    {
      "id": 146,
      "name": "Pulau Harapan",
      "category": "Bahari",
      "lat": -5.5136521,
      "lng": 106.1972486,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.0,
      "review_count": 80,
      "images": [
        "img/pulauharapan1.jpg",
        "img/pulauharapan2.jpg",
        "img/pulauharapan3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau berpenduduk dengan akses ke pulau-pulau kecil sekitar."
    },
    {
      "id": 147,
      "name": "Pulau Untung Jawa",
      "category": "Bahari",
      "lat": -5.9776195,
      "lng": 106.7042575,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 817,
      "images": [
        "img/pulauuntungjawa1.jpg",
        "img/pulauuntungjawa2.jpg",
        "img/pulauuntungjawa3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau terdekat dari Jakarta; wisata pantai keluarga."
    },
    {
      "id": 148,
      "name": "Pulau Kelor",
      "category": "Bahari",
      "lat": -6.0258575,
      "lng": 106.7426185,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.8,
      "review_count": 30,
      "images": [
        "img/pulaukelor1.jpg",
        "img/pulaukelor2.jpg",
        "img/pulaukelor3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau kecil dengan benteng Martello bersejarah."
    },
    {
      "id": 149,
      "name": "Pulau Klp",
      "category": "Bahari",
      "lat": -5.4206677,
      "lng": 106.3286891,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 572,
      "images": [
        "img/pulauklp1.jpg",
        "img/pulauklp2.jpg",
        "img/pulauklp3.jpg"
      ],
      "district": "",
      "short_desc": "Taman arkeologi kepulauan dengan sisa bangunan kolonial."
    },
    {
      "id": 150,
      "name": "Pulau Pari (komplemen spot lain)",
      "category": "Bahari",
      "lat": -5.9031624,
      "lng": 106.4947195,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 75,
      "images": [
        "img/pulaupari1.jpg",
        "img/pulaupari2.jpg",
        "img/pulaupari3.jpg"
      ],
      "district": "",
      "short_desc": "Pulau berpasir putih; favorit one-day trip."
    },
    {
      "id": 151,
      "name": "Mall Taman Anggrek",
      "category": "Belanja",
      "lat": -6.1782936,
      "lng": 106.7898274,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 62900,
      "images": [
        "img/malltamananggrek1.jpg",
        "img/malltamananggrek2.jpg",
        "img/malltamananggrek3.jpg"
      ],
      "district": "",
      "short_desc": "Pusat belanja besar dengan arena ice skating."
    },
    {
      "id": 152,
      "name": "Central Park Mall",
      "category": "Belanja",
      "lat": -6.1771373,
      "lng": 106.7884039,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 105710,
      "images": [
        "img/centralpark1.jpg",
        "img/centralpark2.jpg",
        "img/centralpark3.jpg"
      ],
      "district": "",
      "short_desc": "Mal gaya hidup dengan taman Tribeca outdoor."
    },
    {
      "id": 153,
      "name": "Neo SOHO Mall",
      "category": "Belanja",
      "lat": -6.1748813,
      "lng": 106.7873767,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 27801,
      "images": [
        "img/neosoho1.jpg",
        "img/neosoho2.jpg",
        "img/neosoho3.jpg"
      ],
      "district": "",
      "short_desc": "Mal modern terhubung ke Central Park (Skywalk)."
    },
    {
      "id": 154,
      "name": "Emporium Pluit Mall",
      "category": "Belanja",
      "lat": -6.1273993,
      "lng": 106.788853,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 32893,
      "images": [
        "img/emporiumpluntmall1.jpg",
        "img/emporiumpluntmall2.jpg",
        "img/emporiumpluntmall3.jpg"
      ],
      "district": "",
      "short_desc": "Pusat belanja keluarga di Pluit."
    },
    {
      "id": 155,
      "name": "Baywalk Mall Pluit",
      "category": "Belanja",
      "lat": -6.1077144,
      "lng": 106.7766335,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 25029,
      "images": [
        "img/baywalkmall1.jpg",
        "img/baywalkmall2.jpg",
        "img/baywalkmall3.jpg"
      ],
      "district": "",
      "short_desc": "Mal tepi laut dengan promenade dan kuliner."
    },
    {
      "id": 156,
      "name": "Artha Gading Mall",
      "category": "Belanja",
      "lat": -6.1457739,
      "lng": 106.8893438,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 52854,
      "images": [
        "img/arthagading1.jpg",
        "img/arthagading2.jpg",
        "img/arthagading3.jpg"
      ],
      "district": "",
      "short_desc": "Mal tematik bergaya arsitektur dunia."
    },
    {
      "id": 157,
      "name": "Plaza Senayan",
      "category": "Belanja",
      "lat": -6.2254775,
      "lng": 106.79669,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.7,
      "review_count": 49401,
      "images": [
        "img/plazasenayan1.jpg",
        "img/plazasenayan2.jpg",
        "img/plazasenayan3.jpg"
      ],
      "district": "",
      "short_desc": "Mal premium dengan tenant internasional."
    },
    {
      "id": 158,
      "name": "Gandaria City Mall",
      "category": "Belanja",
      "lat": -6.2439114,
      "lng": 106.7808289,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 73696,
      "images": [
        "img/gandariacity1.jpg",
        "img/gandariacity2.jpg",
        "img/gandariacity3.jpg"
      ],
      "district": "",
      "short_desc": "Mal keluarga dengan Mainstreet dining."
    },
    {
      "id": 159,
      "name": "PIK Avenue Mall",
      "category": "Belanja",
      "lat": -6.1088281,
      "lng": 106.7376351,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.6,
      "review_count": 23637,
      "images": [
        "img/pikavenue1.jpg",
        "img/pikavenue2.jpg",
        "img/pikavenue3.jpg"
      ],
      "district": "",
      "short_desc": "Mal modern di kawasan PIK dengan fokus F&B."
    },
    {
      "id": 160,
      "name": "Cilandak Town Square (CITOS)",
      "category": "Belanja",
      "lat": -6.2917522,
      "lng": 106.7972753,
      "address": "Jakarta, Indonesia",
      "hours": "",
      "rating": 4.5,
      "review_count": 46794,
      "images": [
        "img/citos1.jpg",
        "img/citos2.jpg",
        "img/citos3.jpg"
      ],
      "district": "",
      "short_desc": "Lifestyle mall dan hub komunitas selatan Jakarta."
    }
  ];