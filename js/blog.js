/* ==========================================================================
   TripFlow — Destination blog ("story") page
   Renders a per-place article from blog.html?place=<slug>.
   Structure mirrors place.html: gallery, title, rating, about,
   things to do, transport & directions, location map, community.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.getElementById("blog");
  if (!root) return;

  var IMG = function (prompt, size) {
    return "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=" +
      encodeURIComponent(prompt) + "&image_size=" + (size || "portrait_4_3");
  };

  var AV = {
    queen: IMG("portrait of a smiling young woman traveller wearing a sun hat outdoors square crop", "square"),
    solo: IMG("moody low key portrait of a solo male traveller square crop", "square"),
    dairies: IMG("minimal dark moody portrait of a traveller silhouette square crop", "square"),
    daisy: IMG("portrait of a cheerful woman traveller in a flower garden square crop", "square")
  };
  var YOU = IMG("portrait of a young person smiling in natural light square crop", "square");

  var THREADS = [
    { who: "queen", name: "TravelQueen", time: "6 hours ago", text: "Went early and had the whole place almost to myself — the light is completely different before the crowds arrive. Worth setting an alarm for." },
    { who: "solo", name: "_Solo_Man", time: "Yesterday", text: "Travelling without a car was easier than I expected. Local transport drops you close, then it is a short walk in. Bring a light layer for the morning." },
    { who: "daisy", name: "_Daisy_", time: "3 days ago", text: "Stay for golden hour if you can. Everyone leaves after the morning rush and the light gets warm and soft right before closing." }
  ];

  var PLACES = {
    "shwedagon-pagoda": {
      name: "Shwedagon Pagoda",
      title: "Shwedagon Pagoda: Yangon's Golden Crown",
      location: "Singuttara Hill, Yangon, Myanmar",
      region: "Myanmar", area: "Yangon",
      rating: 4.8, reviews: "3,410",
      shots: ["images/shwedagon-pagoda-1.jpg", "images/shwedagon-pagoda-2.jpg"],
      about: [
        "The Shwedagon Pagoda is a gilded stupa rising about <strong>99 metres</strong> above Singuttara Hill, making it the most sacred Buddhist site in Myanmar and the landmark that defines the Yangon skyline. Tradition holds that it enshrines relics of four Buddhas, including eight hairs of the historical Buddha.",
        "Pilgrims and visitors walk clockwise around the platform, where the light shifts from white marble in the morning to solid gold at dusk. Shoes come off and shoulders are covered before you reach the terrace — it is a working place of worship first and a viewpoint second."
      ],
      facts: [["sun", "Best at sunrise & dusk"], ["ticket", "Entry 10,000 MMK"], ["clock", "Plan 2 hours"], ["calendar", "Open daily 04:00–22:00"]],
      todo: [
        { title: "Sunrise walk", desc: "Arrive just before dawn to watch the gold catch the first light while monks sweep the marble platform." },
        { title: "Evening candle offering", desc: "Light a candle at the altar of the day you were born — locals will happily point you to the right corner.", price: "Suggested donation from 1,000 MMK" }
      ],
      marker: "16.7984,96.1495"
    },
    "kyoto-forest-pagoda": {
      name: "Kyoto Forest Pagoda",
      title: "Kyoto Forest Pagoda: A Hillside Over the Old Capital",
      location: "Higashiyama hills, Kyoto, Japan",
      region: "Japan", area: "Kyoto",
      rating: 4.6, reviews: "2,180",
      shots: ["userimages/Frame%207.png"],
      about: [
        "Perched in the <strong>Higashiyama hills</strong> above Kyoto, this vermilion pagoda rewards a short climb with a layered view over temple roofs and the valley below. The surrounding cedar forest keeps even summer afternoons cool and quiet.",
        "The walk up passes small shrines and moss gardens, so the journey is as memorable as the view. Come on a clear morning for the best light and the fewest people."
      ],
      facts: [["sun", "Best on clear mornings"], ["ticket", "Entry from ¥400"], ["clock", "Plan 1.5 hours"], ["calendar", "Open daily 09:00–17:00"]],
      todo: [
        { title: "Forest trail walk", desc: "Follow the stone steps through cedar forest — the path is gentle and shaded almost the whole way up." },
        { title: "Viewpoint picnic", desc: "Bring something small from a convenience store and eat at the top bench overlooking the city.", price: "Roughly ¥600 for a picnic" }
      ],
      marker: "35.0116,135.7681"
    },
    "great-wall-dawn": {
      name: "Great Wall at Dawn",
      title: "Great Wall at Dawn: The Quiet Section at Huairou",
      location: "Mutianyu, Huairou, China",
      region: "China", area: "Huairou",
      rating: 4.9, reviews: "5,260",
      shots: ["userimages/Frame%208.png"],
      about: [
        "The <strong>Mutianyu</strong> stretch of the Great Wall is the section locals recommend for a first visit: restored stonework, dense forest on both sides and far fewer crowds than the busiest access points. On a clear dawn the wall rolls away over ridge after ridge into mist.",
        "Wear shoes with grip — the steps are steep and uneven in places. Head left from the main tower for the quieter direction and the best early light."
      ],
      facts: [["sun", "Best at first light"], ["ticket", "Entry from ¥45"], ["clock", "Plan 3–4 hours"], ["calendar", "Open daily 07:30–18:00"]],
      todo: [
        { title: "Dawn ridge walk", desc: "Take the first shuttle up and walk the wall before the tour groups arrive — you may have whole towers to yourself." },
        { title: "Toboggan run down", desc: "Ride the toboggan track back to the base for a fun, fast finish to the climb.", price: "From ¥100 per person" }
      ],
      marker: "40.4319,116.5704"
    },
    "hawa-mahal": {
      name: "Hawa Mahal",
      title: "Hawa Mahal: Jaipur's Palace of Breezes",
      location: "Badi Choupad, Jaipur, India",
      region: "India", area: "Jaipur",
      rating: 4.5, reviews: "4,070",
      shots: ["userimages/Frame%2010.png"],
      about: [
        "Built in <strong>1799</strong> from rose-pink sandstone, Hawa Mahal — the Palace of Winds — is a honeycomb of 953 small windows that once let royal women watch street festivals unseen. The lattice also catches the breeze, which is how it earned its name.",
        "The finest view is not from the palace itself but from a rooftop café across the road. Arrive at first light when the facade turns gold and the street is still calm."
      ],
      facts: [["sun", "Best at sunrise"], ["ticket", "Entry from ₹200"], ["clock", "Plan 1–2 hours"], ["calendar", "Open daily 09:00–16:30"]],
      todo: [
        { title: "Rooftop photo stop", desc: "Climb to a café across the street for the classic straight-on shot of the full pink facade." },
        { title: "Old city market walk", desc: "Wander the bazaars behind the palace for textiles, bangles and street snacks.", price: "Street food from ₹50" }
      ],
      marker: "26.9239,75.8267"
    },
    "tegallalang": {
      name: "Tegallalang Rice Terraces",
      title: "Tegallalang Rice Terraces: Bali's Green Staircase",
      location: "Tegallalang, Ubud, Bali, Indonesia",
      region: "Indonesia", area: "Bali",
      rating: 4.4, reviews: "6,120",
      shots: ["images/tegallalang-1.jpg", "images/tegallalang-2.jpg", "images/tegallalang-3.jpg"],
      about: [
        "The Tegallalang terraces are a <strong>subak</strong> — a centuries-old community irrigation system that channels water down carved valley walls in staggered green steps. The result is the postcard image most travellers picture when they think of Bali's interior.",
        "Go early for soft light and empty paths. Expect a small donation point near the valley entrance and bring water, as the tropical humidity climbs fast once the sun is up."
      ],
      facts: [["sun", "Best before 9am"], ["ticket", "Entry from IDR 25,000"], ["clock", "Plan 2 hours"], ["calendar", "Open daily 07:00–18:00"]],
      todo: [
        { title: "Valley walk", desc: "Follow the terraced paths down into the valley and back up the far side for the full panorama." },
        { title: "Swing over the palms", desc: "Several operators run swings above the treeline — scenic, and a great early-morning photo.", price: "From IDR 150,000 (~$9.50 USD)" }
      ],
      marker: "-8.4312,115.2795"
    },
    "gyeongbokgung": {
      name: "Gyeongbokgung Palace",
      title: "Gyeongbokgung Palace: Seoul's Royal Heart",
      location: "Jongno-gu, Seoul, South Korea",
      region: "South Korea", area: "Seoul",
      rating: 4.7, reviews: "8,940",
      shots: ["userimages/Frame%2012.png"],
      about: [
        "Founded in <strong>1395</strong>, Gyeongbokgung was the main royal palace of the Joseon dynasty. Its gates, halls and courtyards now sit at the centre of modern Seoul, framed by the mountains that the founders deliberately aligned with the throne hall.",
        "The changing-of-the-guard ceremony draws a crowd every day, and anyone wearing hanbok enters free of charge. The palace is large enough to absorb visitors — walk past the first courtyards for the quietest sections."
      ],
      facts: [["sun", "Best mid-morning"], ["ticket", "Entry 3,000 KRW"], ["clock", "Plan 2–3 hours"], ["calendar", "Closed Tuesdays"]],
      todo: [
        { title: "Hanbok rental", desc: "Rent traditional hanbok nearby for free palace entry and photos in the courtyards.", price: "From 15,000 KRW for 2 hours" },
        { title: "Guard-changing ceremony", desc: "Watch the royal guard relay at the main gate — it runs twice a day and is free to see." }
      ],
      marker: "37.5796,126.9770"
    },
    "wat-arun": {
      name: "Wat Arun",
      title: "Wat Arun: Bangkok's Temple of Dawn",
      location: "Thonburi, Bangkok, Thailand",
      region: "Thailand", area: "Bangkok",
      rating: 4.7, reviews: "7,530",
      shots: ["userimages/Frame%2014.png"],
      about: [
        "Wat Arun — the Temple of Dawn — rises from the west bank of the Chao Phraya as a single <strong>prang</strong> encrusted in coloured porcelain and seashells. The shards come from old Chinese trading ships, which gives the spire its glinting, mosaic texture up close.",
        "The temple is beautiful at any hour, but the classic moment is dusk, seen from across the river as the spire lights up against a pink sky."
      ],
      facts: [["sun", "Best at dusk"], ["ticket", "Entry 100 THB"], ["clock", "Plan 1–2 hours"], ["calendar", "Open daily 08:00–18:00"]],
      todo: [
        { title: "Cross-river ferry", desc: "Take the short ferry from the east bank for the best full-height view of the prang.", price: "Ferry 5 THB" },
        { title: "Climb the central prang", desc: "Walk up the steep steps for a view over the river and the rooftops of old Thonburi." }
      ],
      marker: "13.7437,100.4889"
    },
    "mount-fuji": {
      name: "Mount Fuji",
      title: "Mount Fuji: Japan's Sacred Summit",
      location: "Honshu, Japan",
      region: "Japan", area: "Honshu",
      rating: 4.9, reviews: "11,240",
      shots: ["userimages/Frame%2013.png"],
      about: [
        "Mount Fuji is a <strong>3,776-metre</strong> stratovolcano and the highest peak in Japan — a near-perfect cone that has been a site of pilgrimage and a subject of art for centuries. Clear sightings are famously elusive, so a visible summit is its own reward.",
        "The official climbing season runs through the summer months, but most visitors come simply to look: the lakes to the north offer the most reliable reflections on still mornings."
      ],
      facts: [["sun", "Clearest in early morning"], ["ticket", "Climbing fee ¥1,000–2,000"], ["clock", "Full climb 6–10 hours"], ["calendar", "Climbing season July–September"]],
      todo: [
        { title: "Lakeside reflection", desc: "Head to the northern lakes at dawn on a windless day for the classic mirrored view of the peak." },
        { title: "Summit sunrise climb", desc: "Hike overnight from the fifth station to reach the summit for <em>goraiko</em>, the sunrise above the clouds.", price: "Guided trips from ¥15,000" }
      ],
      marker: "35.3606,138.7274"
    },
    "pamban-bridge": {
      name: "Pamban Sea Bridge",
      title: "Pamban Bridge: Riding the Sea to Rameshwaram",
      location: "Pamban, Rameshwaram, India",
      region: "India", area: "Rameshwaram",
      rating: 4.6, reviews: "2,640",
      shots: ["images/pamban-bridge-1.jpg", "images/pamban-bridge-2.jpg"],
      about: [
        "The Pamban bridge carries trains across the Palk Strait to Rameshwaram on a track that seems to float over open water. Built in <strong>1914</strong>, it was India's first sea bridge and remains one of its most dramatic rail crossings.",
        "The best seat is a window on the seaward side — for about twenty minutes the water stretches away in every direction. Fishing boats and the parallel road bridge drift past below."
      ],
      facts: [["sun", "Best at golden hour"], ["ticket", "Train fare from ₹40"], ["clock", "Crossing takes ~20 min"], ["calendar", "Trains run all day"]],
      todo: [
        { title: "Train crossing", desc: "Take a local train across and sit by a window on the seaward side for the full open-water view." },
        { title: "Sunset viewpoints", desc: "Watch the bridge from the road bridge or the shore, where the light turns the strait to copper.", price: "Free" }
      ],
      marker: "9.2821,79.2016"
    },
    "travel-journal": {
      name: "Travel Journal",
      title: "Travel Journal: Notes From the Road",
      location: "Collected by the TripFlow community",
      region: "World", area: "Community",
      rating: 4.5, reviews: "1,980",
      shots: [
        IMG("scattered polaroid travel photographs on white bed sheets, warm flat lay, travel journal", "square"),
        IMG("open handwritten travel journal beside a camera and a cup of coffee", "square"),
        IMG("close up of polaroid photos and postcards pinned to a wall in a traveller's room", "square")
      ],
      about: [
        "Not every place is a landmark. This journal gathers the small things — the train window you did not want to leave, the stranger who drew you a map, the meal you are still thinking about. It is a scrapbook of a trip rather than a guide to a destination.",
        "Use it to remember what to slow down for: the unplanned detour, the second coffee, the bus you were sure you would miss."
      ],
      facts: [["sun", "Best read slowly"], ["ticket", "Made by travellers"], ["clock", "Add your own entry"], ["calendar", "Always open"]],
      todo: [
        { title: "Start a page", desc: "Add one photo and one sentence from your last trip — that is enough to begin a travel journal." },
        { title: "Trade tips", desc: "Post a note below and swap a recommendation with someone planning the same route.", price: "Free" }
      ],
      marker: null
    },
    "pura-ulun-danu-bratan": {
      name: "Pura Ulun Danu Bratan",
      title: "Pura Ulun Danu Bratan: Bali's Temple on the Water",
      location: "Lake Bratan, Bedugul, Bali, Indonesia",
      region: "Indonesia", area: "Bali",
      rating: 4.0, reviews: "1,204",
      shots: ["images/pura-ulun-danu-bratan-1.jpg", "images/pura-ulun-danu-bratan-2.jpg", "images/pura-ulun-danu-bratan-3.jpg"],
      about: [
        "Pura Ulun Danu Bratan is a Hindu water temple complex established in <strong>1633</strong> by the King of Mengwi, located <strong>1,200 metres above sea level</strong> on the shores of Lake Bratan. Dedicated to Dewi Danu, the goddess of lakes and rivers, it plays a vital role in blessing Bali's historic <em>subak</em> irrigation system.",
        "The complex is world-famous for its optical illusion, where the multi-tiered thatched <em>meru</em> shrines appear to float on the water against misty mountains. The cool alpine air and still lake make it one of the most photographed spots on the island."
      ],
      facts: [["sun", "Best before 8am"], ["ticket", "Entry from IDR 75,000"], ["clock", "Plan 2–3 hours"], ["calendar", "Open daily 07:00–19:00"]],
      todo: [
        { title: "Boat rentals", desc: "Rent a traditional wooden outrigger (<em>jukung</em>), a speedboat or a swan pedal boat to explore the lake.", price: "From IDR 100,000 (~$6.40 USD) per boat" },
        { title: "Cultural & on-site experiences", desc: "<strong>Balinese costume rental:</strong> rent traditional garments on-site for photos against the temple architecture. <strong>Witness dance shows:</strong> catch live Balinese dance performances in the visitor programme." }
      ],
      marker: "-8.2751,115.1668"
    },
    "sakura-avenue": {
      name: "Sakura Avenue",
      title: "Sakura Avenue: Kyoto Under the Blossom",
      location: "Kyoto, Japan",
      region: "Japan", area: "Kyoto",
      rating: 4.8, reviews: "5,140",
      shots: ["images/sakura-avenue-2.jpg", "images/sakura-avenue-1.jpg"],
      about: [
        "For a few weeks each spring, Kyoto's tree-lined avenues disappear under a canopy of <strong>sakura</strong>. The blossom season is short and closely watched — when it peaks, locals and visitors alike walk the same roads to see the petals fall.",
        "Timing is everything. The bloom shifts by a week or two each year, so check the forecasts and be ready to go when it opens. Evenings bring lantern light and, on the right path, the petal-filled water below."
      ],
      facts: [["sun", "Best late March–early April"], ["ticket", "Free to walk"], ["clock", "Plan 1–2 hours"], ["calendar", "Bloom lasts ~2 weeks"]],
      todo: [
        { title: "Canal path stroll", desc: "Walk the blossom-lined canal at first light for still water, soft light and far fewer people." },
        { title: "Evening lantern walk", desc: "Return after dark when the trees are lit and the petals glow against the sky.", price: "Free" }
      ],
      marker: "35.0270,135.7946"
    },
    "taj-mahal": {
      name: "Taj Mahal",
      title: "Taj Mahal: A Monument to Love in Agra",
      location: "Agra, Uttar Pradesh, India",
      region: "India", area: "Agra",
      rating: 4.9, reviews: "14,860",
      shots: ["images/taj-mahal-1.jpg", "images/taj-mahal-2.jpg", "images/taj-mahal-3.jpg"],
      about: [
        "Commissioned in <strong>1632</strong> by the Mughal emperor Shah Jahan for his wife Mumtaz Mahal, the Taj Mahal is a white-marble mausoleum whose colour shifts with the light — pink at dawn, brilliant white at noon, gold under the moon.",
        "The building is perfectly symmetrical, and the reflecting pool doubles it on a still morning. Enter through the great gateway for the reveal that the design was built around."
      ],
      facts: [["sun", "Best at sunrise"], ["ticket", "Entry from ₹1,100"], ["clock", "Plan 2–3 hours"], ["calendar", "Closed Fridays"]],
      todo: [
        { title: "Sunrise queue", desc: "Be at the gate before opening to see the marble bloom from pink to white as the sun rises behind you." },
        { title: "Mehtab Bagh view", desc: "Cross the river to the moonlight garden for a quiet, uncrowded view of the Taj from the far bank.", price: "Entry ₹300" }
      ],
      marker: "27.1751,78.0421"
    },
    "meenakshi-temple": {
      name: "Meenakshi Temple",
      title: "Meenakshi Temple: Madurai's Painted City of Gods",
      location: "Madurai, Tamil Nadu, India",
      region: "India", area: "Madurai",
      rating: 4.7, reviews: "6,720",
      shots: ["images/meenakshi-temple-1.jpg", "images/meenakshi-temple-2.jpg", "images/meenakshi-temple-3.jpg"],
      about: [
        "Meenakshi Amman Temple is a vast, living temple complex at the heart of Madurai, crowned by <strong>gopuram</strong> towers covered in thousands of brightly painted figures. It has been rebuilt and expanded over centuries and remains a busy pilgrimage site.",
        "The hall of a thousand pillars and the temple tank are the highlights. Photography rules vary inside, so watch for signs and follow the lead of other visitors."
      ],
      facts: [["sun", "Best early morning"], ["ticket", "Free entry · camera fee ₹50"], ["clock", "Plan 2 hours"], ["calendar", "Open daily 05:00–12:30, 16:00–21:30"]],
      todo: [
        { title: "Gopuram viewpoints", desc: "Climb to a surrounding rooftop for the best view of the painted towers and their reflections in the tank." },
        { title: "Pillar hall walk", desc: "Explore the hall of a thousand pillars and listen for the musical stone columns.", price: "Free" }
      ],
      marker: "9.9195,78.1193"
    },
    "iguazu-falls": {
      name: "Iguazu Falls",
      title: "Iguazu Falls: Where the Jungle Roars",
      location: "Misiones, Argentina",
      region: "Argentina", area: "Misiones",
      rating: 4.9, reviews: "9,410",
      shots: ["images/iguazu-falls-1.jpg", "images/iguazu-falls-2.jpg", "images/iguazu-falls-3.jpg"],
      about: [
        "Iguazu is a horseshoe of some <strong>275 individual cascades</strong> spread across nearly three kilometres of jungle border between Argentina and Brazil. The centrepiece, the Devil's Throat, is a thundering U-shaped plunge you feel before you can properly see it.",
        "Boardwalks and a small train connect the different viewing trails. Expect to get wet, camera included — the spray carries a long way from the main falls."
      ],
      facts: [["sun", "Best in the morning light"], ["ticket", "Entry from ARS 45,000"], ["clock", "Plan a full day"], ["calendar", "Open daily 08:00–18:00"]],
      todo: [
        { title: "Devil's Throat boardwalk", desc: "Take the train and the long walkway out over the river to stand at the lip of the main fall." },
        { title: "Boat under the falls", desc: "A jet-boat ride takes you right up beneath the cascades — you will get soaked and you will love it.", price: "From ARS 60,000" }
      ],
      marker: "-25.6953,-54.4367"
    },
    "erg-chebbi": {
      name: "Erg Chebbi Dunes",
      title: "Erg Chebbi Dunes: A Night in the Sahara",
      location: "Merzouga, Morocco",
      region: "Morocco", area: "Merzouga",
      rating: 4.8, reviews: "4,880",
      shots: ["images/erg-chebbi-1.jpg", "images/erg-chebbi-2.jpg", "images/erg-chebbi-3.jpg"],
      about: [
        "Erg Chebbi is a sea of orange dunes rising up to <strong>150 metres</strong> beside the village of Merzouga — the most dramatic stretch of the Moroccan Sahara. At sunset the ridges turn to copper; at night the sky fills with stars.",
        "The classic visit is a camel trek in, a night at a desert camp, and the sunrise walk back out. Nights get genuinely cold in winter, so pack a warm layer whatever the daytime heat suggests."
      ],
      facts: [["sun", "Best at sunset & sunrise"], ["ticket", "Camel + camp from MAD 600"], ["clock", "Stay one night minimum"], ["calendar", "Coolest October–April"]],
      todo: [
        { title: "Sunset camel trek", desc: "Ride out over the dunes at golden hour and watch the shadows stretch across the sand." },
        { title: "Desert camp night", desc: "Sleep in a camp between the dunes, with dinner, drums and a sky full of stars.", price: "From MAD 600 per person" }
      ],
      marker: "31.1500,-4.0000"
    },
    "doi-inthanon-twin-pagodas": {
      name: "Doi Inthanon Twin Pagodas",
      title: "Doi Inthanon Twin Pagodas: Thailand's Rooftop",
      location: "Doi Inthanon, Chiang Mai, Thailand",
      region: "Thailand", area: "Chiang Mai",
      rating: 4.7, reviews: "3,960",
      shots: ["userimages/Frame%206.png"],
      about: [
        "High on Doi Inthanon — at <strong>2,565 metres</strong> the highest peak in Thailand — a pair of royal chedis rises above a terraced alpine garden. The Twin Pagodas, Phra Mahathat Naphamethanidon and Naphaphonphumisiri, were built by the Royal Thai Air Force to mark the 60th birthdays of King Bhumibol Adulyadej and Queen Sirikit.",
        "Paths wind through flower beds and past a small lake to the two spires, which glow against the sky at the end of the day. Because the summit sits in cloud forest, the weather changes fast — mist can roll over the ridge within minutes and lift just as quickly."
      ],
      facts: [["sun", "Best at sunrise & dusk"], ["ticket", "Park entry from 300 THB"], ["clock", "Plan 1–2 hours"], ["calendar", "Coolest November–February"]],
      todo: [
        { title: "Sunrise above the clouds", desc: "Arrive early for the ridge viewpoint, where a sea of mist settles in the valley beneath the pagodas." },
        { title: "Garden walk", desc: "Follow the landscaped paths through the terraced gardens and around the small lake between the two chedis.", price: "Included with park entry" }
      ],
      marker: "18.5869,98.4856"
    },
    "kerala-paddy-dawn": {
      name: "Kerala Paddy Fields",
      title: "Kerala Paddy Fields: Dawn in Wayanad",
      location: "Wayanad, Kerala, India",
      region: "India", area: "Wayanad",
      rating: 4.6, reviews: "2,140",
      shots: ["userimages/Frame%209.png"],
      about: [
        "Wayanad's paddy fields lie in the folds of the <strong>Western Ghats</strong>, a green patchwork of rice terraces, coconut palms and quiet villages. At first light the valley fills with mist that softens the layered hills until the sun burns it away.",
        "This is slow travel rather than sightseeing: walk the field bunds, watch herons in the wet paddies and stop for a glass of tea with the farmers. The months after the monsoon are the greenest, when the fields are glossy with water and the hills are at their most vivid."
      ],
      facts: [["sun", "Best at dawn"], ["ticket", "Free to walk the bunds"], ["clock", "Plan 1–2 hours"], ["calendar", "Greenest June–October"]],
      todo: [
        { title: "Dawn mist walk", desc: "Set out before sunrise along the paddy bunds as the mist lifts off the fields and the hills beyond." },
        { title: "Village tea stop", desc: "Finish the walk at a roadside tea shop for a glass of chai and a plate of local breakfast.", price: "From ₹30" }
      ],
      marker: "11.6854,76.1320"
    }
  };

  var DEFAULT = "pura-ulun-danu-bratan";

  /* ---------- helpers ---------- */
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var ic = function (name) {
    return '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  };

  function slug() {
    var m = /[?&]place=([^&]+)/.exec(location.search);
    return m ? decodeURIComponent(m[1]) : DEFAULT;
  }

  function bbox(marker) {
    var parts = marker.split(",");
    var lat = parseFloat(parts[0]), lng = parseFloat(parts[1]);
    return (lng - 0.06).toFixed(4) + "%2C" + (lat - 0.05).toFixed(4) + "%2C" +
      (lng + 0.06).toFixed(4) + "%2C" + (lat + 0.05).toFixed(4);
  }

  function stars(value) {
    var on = Math.round(value);
    var out = '<span class="blog-stars" role="img" aria-label="Rated ' + value + ' out of 5">';
    for (var i = 1; i <= 5; i++) {
      out += '<span class="star' + (i <= on ? " is-on" : "") + '">' + ic("star") + '</span>';
    }
    return out + "</span>";
  }

  /* ---------- render ---------- */
  function render(p) {
    document.title = p.title + " | TripFlow";

    var html = "";

    /* gallery */
    html += '<div class="blog__gallery" role="group" aria-label="Photos of ' + esc(p.name) + '">';
    p.shots.slice(0, 3).forEach(function (s) {
      html += '<img src="' + esc(s) + '" alt="' + esc(p.name + " — " + p.location) + '" loading="lazy" width="380" height="500">';
    });
    html += "</div>";

    /* title + rating */
    html += '<div class="blog__head">' +
      '<h1 class="blog__title">' + esc(p.title) + "</h1>" +
      '<p class="blog__loc">' + ic("pin") + esc(p.location) + "</p>" +
      '<div class="rating">' + stars(p.rating) +
      '<span class="rating__value">' + p.rating.toFixed(1) + "</span>" +
      '<span class="rating__count">· ' + esc(p.reviews) + " traveller reviews</span>" +
      "</div></div>";

    /* about */
    html += '<section class="section" aria-labelledby="about-title">' +
      '<h2 class="section__title" id="about-title">' + ic("info") + "About " + esc(p.name) + "</h2>" +
      '<div class="prose">' +
      p.about.map(function (t) { return "<p>" + t + "</p>"; }).join("") +
      "</div></section>";

    /* things to do */
    html += '<section class="section" aria-labelledby="todo-title">' +
      '<h2 class="section__title" id="todo-title">' + ic("list") + "Things to do</h2>";
    p.todo.forEach(function (t) {
      html += '<div class="activity"><div class="activity__body">' +
        '<h3 class="activity__title">' + t.title + "</h3>" +
        '<p class="activity__desc">' + t.desc + "</p>" +
        (t.price ? '<p class="activity__price">' + ic("ticket") + t.price + "</p>" : "") +
        "</div>" +
        '<img src="' + IMG(p.name + " " + t.title + " travel experience", "landscape_4_3") + '" alt="' + esc(t.title + " at " + p.name) + '" loading="lazy" width="150" height="108">' +
        "</div>";
    });
    html += "</section>";

    /* transport & directions */
    html += '<section class="section" aria-labelledby="dir-title">' +
      '<h2 class="section__title" id="dir-title">' + ic("route") + "Transport &amp; directions</h2>" +
      '<form class="directions" id="directions-form">' +
      '<div class="field-row">' +
      '<div class="field"><label for="from-input">From</label><span class="field__control">' + ic("pin") +
      '<input id="from-input" type="text" placeholder="Your starting point, hotel or city" autocomplete="off"></span></div>' +
      '<div class="field"><label for="to-input">To</label><span class="field__control">' + ic("pin") +
      '<input id="to-input" type="text" value="' + esc(p.name + ", " + p.location) + '" readonly></span></div>' +
      "</div>" +
      '<div class="directions__foot">' +
      '<div class="routes" role="group" aria-label="Travel mode">' +
      '<button class="route-pill" type="button" data-mode="driving" aria-pressed="true">' + ic("car") + "Driving</button>" +
      '<button class="route-pill" type="button" data-mode="walking" aria-pressed="false">' + ic("walk") + "Walking</button>" +
      '<button class="route-pill" type="button" data-mode="cycling" aria-pressed="false">' + ic("bike") + "Cycling</button>" +
      '<button class="route-pill" type="button" data-mode="transit" aria-pressed="false">' + ic("bus") + "Transit</button>" +
      "</div>" +
      '<button class="btn btn--primary" type="submit">Get directions</button>' +
      "</div></form></section>";

    /* location map */
    if (p.marker) {
      html += '<section class="section" aria-labelledby="map-title">' +
        '<h2 class="section__title" id="map-title">' + ic("pin") + "Location map</h2>" +
        '<div class="map"><iframe title="Map showing ' + esc(p.name) + '" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=' +
        bbox(p.marker) + "&amp;layer=mapnik&amp;marker=" + p.marker + '"></iframe>' +
        '<span class="map__pin">' + ic("pin") + esc(p.name) + "</span></div></section>";
    }

    /* community discussions */
    html += '<section class="section" aria-labelledby="disc-title">' +
      '<h2 class="section__title" id="disc-title">' + ic("chat") + "Community discussions</h2>" +
      '<form class="composer" id="discussion-form">' +
      '<span class="avatar-ring avatar-ring--plain"><img src="' + YOU + '" alt="" width="40" height="40"></span>' +
      '<label class="sr-only" for="discussion-input">Ask the community a question</label>' +
      '<textarea id="discussion-input" placeholder="Ask the community something about this place…"></textarea>' +
      '<button class="btn btn--accent" type="submit">Post</button>' +
      "</form>" +
      '<div id="threads">' +
      THREADS.map(function (t) {
        return '<article class="thread">' +
          '<span class="avatar-ring"><img src="' + AV[t.who] + '" alt="" width="40" height="40"></span>' +
          '<div class="thread__body">' +
          '<div class="thread__top"><span class="thread__name">' + t.name + '</span><span class="thread__time">' + t.time + "</span></div>" +
          '<p class="thread__text">' + t.text + "</p>" +
          '<div class="thread__tools"><button type="button" data-toast="Liked this comment">Like · ' +
          (30 + Math.floor(Math.random() * 60)) + '</button><button type="button" data-toast="Reply box opened">Reply</button></div>' +
          "</div></article>";
      }).join("") +
      "</div></section>";

    root.innerHTML = html;
  }

  var key = slug();
  render(PLACES[key] || PLACES[DEFAULT]);
})();
