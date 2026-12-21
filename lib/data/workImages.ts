// Real client work only: campaign photography, content we posted, and dated
// captures of client sites. Nothing generated, and no creator posts.
// Dates and event names in captions come from the Dropbox folder and file each
// image was pulled from (for example "2021 Used Photos/May/5-27 (Mezza)
// Chardonnay Day"), not from the web file name.
export type WorkImage = {
  src: string;
  w: number;
  h: number;
  alt: string;
  client: string;
  note: string;
  slug?: string;
  pos?: string;
  /** Set on captures of a client's own site: the domain shown in the frame. */
  frame?: string;
};

const img = (
  file: string,
  w: number,
  h: number,
  client: string,
  note: string,
  alt: string,
  slug?: string,
  pos?: string,
): WorkImage => ({ src: `/images/work/${file}`, w, h, client, note, alt, slug, pos });

export const WORK = {
  lebron: img('lebron-blaze.jpg', 1500, 2250, 'Blaze Pizza', 'LeBron James integration', 'LeBron James carrying Blaze Pizza boxes', 'blaze-pizza', 'center 22%'),
  blazeTwitter: img('blaze-twitter-2021.jpg', 1300, 1447, 'Blaze Pizza', 'Twitter, 2021', 'A run of Blaze Pizza tweets from 2021', 'blaze-pizza', 'center top'),
  kjLifestyle: img('kendall-jackson-breckenridge-lifestyle.jpg', 1400, 1400, 'Kendall-Jackson', 'Breckenridge winter shoot', 'Kendall-Jackson winter shoot in Breckenridge', 'kendall-jackson'),
  kj01: img('kendall-jackson-breckenridge-01.jpg', 2000, 2000, 'Kendall-Jackson', 'Breckenridge winter shoot', 'Kendall-Jackson Breckenridge winter shoot', 'kendall-jackson'),
  kj02: img('kendall-jackson-breckenridge-02.jpg', 4000, 5000, 'Kendall-Jackson', 'Breckenridge winter shoot', 'Kendall-Jackson Breckenridge winter shoot', 'kendall-jackson'),
  lilJon: img('resorts-world-lil-jon.jpg', 1200, 1200, 'Resorts World Bimini', 'Lil Jon concert sweepstakes', 'Resorts World Bimini Lil Jon concert sweepstakes', 'resorts-world', 'center 30%'),
  biminiMarina: img('resorts-world-bimini-marina.jpg', 1600, 800, 'Resorts World Bimini', 'Social content, 2016', 'Aerial view of the Resorts World Bimini marina', 'resorts-world'),
  biminiResort: img('resorts-world-bimini-resort.jpg', 1024, 512, 'Resorts World Bimini', 'Social content, 2017', 'Aerial view of the Hilton at Resorts World Bimini', 'resorts-world'),
  barsha: img('barsha.jpg', 1920, 1590, 'Barsha', 'LA Times 101 Best Restaurants', 'Barsha plated prawns and wine', 'barsha', '60% center'),
  enterpriseRoad: img('enterprise-road.jpg', 1200, 900, 'Enterprise', 'Social content', 'Enterprise Rent-A-Car open road', 'enterprise-holdings'),
  enterpriseCoastal: img('enterprise-coastal.jpg', 1012, 506, 'Enterprise', 'Social content', 'Enterprise Rent-A-Car coastal overlook', 'enterprise-holdings'),
  mezzaRose: img('mezzacorona-rose.jpg', 1400, 1400, 'Mezzacorona', 'Social content, May 2021', 'Mezzacorona rosé with two glasses on marble', 'mezzacorona'),
  mezzaChardonnay: img('mezzacorona-chardonnay.jpg', 1200, 1500, 'Mezzacorona', 'Chardonnay Day, May 2021', 'Mezzacorona Chardonnay in an ice bucket', 'mezzacorona'),
  mezzaWineDay: img('mezzacorona-wine-day.jpg', 1600, 1068, 'Mezzacorona', 'National Wine Day, May 2021', 'Mezzacorona red wine with a cheese and fruit board', 'mezzacorona'),
  mezzaPinotGrigio: img('mezzacorona-pinot-grigio.jpg', 1000, 800, 'Mezzacorona', 'Social content, May 2021', 'Mezzacorona Pinot Grigio at a picnic with citrus', 'mezzacorona'),
  stemmariPasta: img('stemmari-buca-pasta.jpg', 1200, 1600, 'Stemmari and Buca di Beppo', 'Partnership shoot', 'Stemmari rosé with pasta at Buca di Beppo', 'mezzacorona'),
  stemmariTable: img('stemmari-buca-table.jpg', 1200, 1600, 'Stemmari and Buca di Beppo', 'Partnership shoot', 'Stemmari red wine on a table of Buca di Beppo dishes', 'mezzacorona'),
  // Pulled from the client folders in Dropbox. Each is used on one page only.
  m3: img('mezzacorona-red-wine-candlelit-table-3.jpg', 1242, 1019, 'Mezzacorona', 'Social content, January 2021', 'A bottle and glass of red wine on a candlelit table with a floral centerpiece and pine cone.', 'mezzacorona'),
  k9: img('kendall-jackson-red-wine-with-steak-9.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, April 2021', 'A glass of red wine and a bottle beside sliced steak with rosemary on a wooden board.', 'kendall-jackson'),
  r6: img('rotari-bottle-neck-with-leaves-6.jpg', 1600, 1200, 'Rotari', 'Photoshoot, August 2019', 'The neck of a sparkling wine bottle beside a sprig of green leaves against a soft sandy background.', 'mezzacorona'),
  s4: img('stemmari-wine-bottle-on-gingham-cloth-4.jpg', 1600, 1200, 'Stemmari', 'Photoshoot, Nero d\'Avola', 'A wine bottle lying on a red and white gingham tablecloth.', 'mezzacorona'),
  m24: img('mezzacorona-wine-lineup-with-cheese-board-24.jpg', 1280, 1600, 'Mezzacorona', 'Social content, December 2021', 'A lineup of four wine bottles with glasses and a wooden board of cheese and crackers.', 'mezzacorona'),
  k16: img('kendall-jackson-chardonnay-with-cheese-board-16.jpg', 1600, 1280, 'Kendall-Jackson', 'Social content, November 2021', 'A bottle and glass of white wine beside a board of cheese, bread and nuts next to an open book.', 'kendall-jackson'),
  m19: img('mezzacorona-white-wine-with-bread-and-cheese-19.jpg', 1600, 1180, 'Mezzacorona', 'Social content, November 2021', 'An overhead view of a white wine bottle with a wooden board of bread, pomegranates and cheese.', 'mezzacorona'),
  s1: img('stemmari-nero-d-avola-with-bread-on-gingham-1.jpg', 1200, 1600, 'Stemmari', 'Photoshoot, Nero d\'Avola', 'A bottle and glass of red wine on a red gingham tablecloth beside bread and a plate of sliced tomato.', 'mezzacorona'),
  m13: img('mezzacorona-pinot-grigio-lakeside-13.jpg', 1000, 1500, 'Mezzacorona', 'Social content, March 2021', 'A bottle and glass of white wine on a log beside a turquoise mountain lake.', 'mezzacorona'),
  rw1: img('resorts-world-bimini-marina-aerial-panorama-1.jpg', 1600, 800, 'Resorts World Bimini', 'Social content, May 2016', 'A wide aerial view of a marina with moored boats and low buildings beside turquoise water.', 'resorts-world'),
  rw15: img('resorts-world-catskills-steak-on-wood-board-15.jpg', 1464, 1098, 'Resorts World Catskills', 'Social content, February 2019', 'A grilled steak with a rosemary sprig on a wooden board surrounded by side dishes and glasses.', 'resorts-world'),
  rw14: img('resorts-world-catskills-spa-treatment-room-14.jpg', 1600, 1200, 'Resorts World Catskills', 'Social content, February 2019', 'A bright spa room with two massage tables, armchairs and large windows looking onto trees.', 'resorts-world'),
  rw7: img('resorts-world-bimini-open-kitchen-sushi-bar-7.jpg', 1200, 900, 'Resorts World Bimini', 'Social content, April 2016', 'An open kitchen and long counter with wood paneling and warm lighting.', 'resorts-world'),
  rw20: img('resorts-world-catskills-burger-and-fries-20.jpg', 1600, 1200, 'Resorts World Catskills', 'Social content, February 2019', 'A cheeseburger with a basket of fries, dipping sauce and a glass of beer.', 'resorts-world'),
  ba2: img('barsha-lounge-seating-and-bar-2.jpg', 1600, 1067, 'Barsha', 'Photoshoot, June 2022', 'A restaurant lounge with a blue sofa, teal and patterned pillows and round wooden tables, with a bar in the background.', 'barsha'),
  b1: img('blaze-pizza-elote-style-pizza-on-white-1.jpg', 1600, 1067, 'Blaze Pizza', 'Photoshoot', 'A whole pizza topped with corn, arugula, olives and peppers beside a bottle of chili seasoning on a white surface.', 'blaze-pizza'),
  b8: img('blaze-pizza-margherita-pizza-laptop-lunch-8.jpg', 1600, 1200, 'Blaze Pizza', 'Photoshoot', 'A person typing on a laptop with a boxed margherita style pizza, a salad and a cola on a tray in their lap, shown from the chest down.', 'blaze-pizza'),
  b4: img('blaze-pizza-grilled-corn-kernels-4.jpg', 1067, 1600, 'Blaze Pizza', 'Photoshoot', 'Charred corn kernels spilling from a grilled cob on a metal tray.', 'blaze-pizza'),
  b10: img('blaze-pizza-working-lunch-pizza-and-salad-10.jpg', 1600, 1200, 'Blaze Pizza', 'Photoshoot', 'A boxed pizza and a bowl of salad on a tray beside a laptop being used by a person shown from the chest down.', 'blaze-pizza'),
  b11: img('blaze-pizza-pizza-box-in-lap-with-laptop-11.jpg', 1600, 1200, 'Blaze Pizza', 'Photoshoot', 'A boxed pizza on a tray resting in a person\'s lap beside an open laptop, shown from the chest down.', 'blaze-pizza'),
  b2: img('blaze-pizza-pizza-top-view-grey-surface-2.jpg', 1200, 1600, 'Blaze Pizza', 'Photoshoot', 'A pizza topped with corn, arugula, olives and red pepper on a grey surface.', 'blaze-pizza'),
  m32: img('mezzacorona-vineyard-table-setting-32.jpg', 1000, 667, 'Mezzacorona', 'Social content, August 2021', 'A table with a linen cloth and chairs set between rows of grapevines with mountains behind.', 'mezzacorona'),
  rw8: img('resorts-world-bimini-pendant-lights-over-bar-8.jpg', 1200, 900, 'Resorts World Bimini', 'Social content, April 2016', 'A high angle view of a curved bar beneath clusters of copper and gold pendant lights.', 'resorts-world'),
  k10: img('kendall-jackson-wine-on-patio-table-10.jpg', 1600, 1280, 'Kendall-Jackson', 'Social content, April 2021', 'A bottle and glass of white wine on a round glass table in a cozy room with wicker chairs and plants.', 'kendall-jackson'),
  k11: img('kendall-jackson-rose-on-wicker-seating-11.jpg', 1600, 1600, 'Kendall-Jackson', 'Social content, April 2021', 'A bottle of rose wine and a glass on a stone table with a wicker chair and cushions.', 'kendall-jackson'),
  s3: img('stemmari-red-wine-bottle-and-caprese-3.jpg', 1200, 1600, 'Stemmari', 'Photoshoot, Nero d\'Avola', 'A bottle and glass of red wine beside a caprese plate as a hand holds a fork, with the person out of frame.', 'mezzacorona'),
  m28: img('mezzacorona-white-wine-picnic-basket-28.jpg', 1280, 1600, 'Mezzacorona', 'Social content, July 2021', 'A bottle of white wine lying near pink roses and a wicker picnic basket.', 'mezzacorona'),
  m10: img('mezzacorona-beet-ravioli-plate-10.jpg', 1536, 1022, 'Mezzacorona', 'Social content, February 2021', 'An overhead view of red beet ravioli with mint and pine nuts on a ridged plate.', 'mezzacorona'),
  rw2: img('resorts-world-bimini-ceviche-bowl-on-ice-2.jpg', 1600, 800, 'Resorts World Bimini', 'Social content, July 2016', 'A glass bowl of ceviche with herbs on crushed ice with a spoon resting in it.', 'resorts-world'),
  t8: img('tupperware-colorful-water-bottles-8.jpg', 1348, 900, 'Tupperware', 'Social content, August 2017', 'Five water bottles in pink, blue, green, orange and lime in front of a green tiled wall.', 'tupperware'),
  ba1: img('barsha-meatball-bowl-on-white-table-1.jpg', 1600, 1067, 'Barsha', 'Photoshoot, June 2022', 'A white bowl of meatballs in a chickpea sauce topped with herbs on a whitewashed wooden table.', 'barsha'),
  m21: img('mezzacorona-rose-wine-on-pink-fabric-21.jpg', 1600, 1600, 'Mezzacorona', 'Social content, August 2021', 'A bottle and glass of rose wine on a wooden slice draped with pink fabric.', 'mezzacorona'),
  k12: img('kendall-jackson-corkscrew-and-yellow-napkins-12.jpg', 1600, 1600, 'Kendall-Jackson', 'Social content, April 2021', 'A white wine bottle, a corkscrew with a cork and yellow napkins on a white wooden table.', 'kendall-jackson'),
  m16: img('mezzacorona-white-wine-and-pie-on-wood-table-16.jpg', 1600, 1600, 'Mezzacorona', 'Social content, November 2021', 'A bottle and glass of white wine on a wooden table beside a pie and a folded linen napkin.', 'mezzacorona'),
  rw18: img('resorts-world-catskills-french-toast-with-berries-18.jpg', 1424, 1068, 'Resorts World Catskills', 'Social content, February 2019', 'French toast topped with strawberries, blueberries and an orange slice on an oval plate.', 'resorts-world'),
  t2: img('tupperware-layer-cake-on-base-2.jpg', 1200, 800, 'Tupperware', 'Social content, February 2017', 'A layered berry and cream cake on a black cake base with a purple spatula.', 'tupperware'),
  s6: img('stemmari-pesto-spaghetti-plate-6.jpg', 1600, 1068, 'Stemmari', 'Wine dinner shoot, April 2016', 'An overhead view of spaghetti with pesto on a floral rimmed plate on a wooden table.', 'mezzacorona'),
  k5: img('kendall-jackson-rose-bottle-in-tree-5.jpg', 1600, 1600, 'Kendall-Jackson', 'Social content, May 2021', 'A small bottle of rose wine resting in the fork of a tree trunk with pink blossoms and a green lawn behind.', 'kendall-jackson'),
  t9: img('tupperware-black-insulated-jug-9.jpg', 1065, 1600, 'Tupperware', 'Social content, February 2017', 'A black insulated jug on a woven mat with cups on a white table.', 'tupperware'),
  m26: img('mezzacorona-red-wine-with-pomegranate-26.jpg', 1600, 1600, 'Mezzacorona', 'Social content, December 2021', 'A bottle of red wine lying beside cut pomegranates on a round wooden board.', 'mezzacorona'),
  rw9: img('resorts-world-bimini-restaurant-from-above-9.jpg', 1200, 900, 'Resorts World Bimini', 'Social content, April 2016', 'A high angle view of a restaurant with curved bar counters under hanging copper lights.', 'resorts-world'),
  ba4: img('barsha-cheese-board-and-flight-4.jpg', 1600, 1067, 'Barsha', 'Photoshoot, June 2022', 'A round wooden table set with a cheese and cracker board, small glasses and cutlery.', 'barsha'),
  m30: img('mezzacorona-rose-glass-with-grapefruit-30.jpg', 1600, 1600, 'Mezzacorona', 'Social content, July 2021', 'A coupe of rose wine beside white flowers and sliced grapefruit on a white wooden surface.', 'mezzacorona'),
  s10: img('stemmari-pizza-with-menu-card-and-red-wine-10.jpg', 1600, 1068, 'Stemmari', 'Wine dinner shoot, April 2016', 'An overhead view of a pizza on a wooden table beside a menu card and a glass of red wine.', 'mezzacorona'),
  k14: img('kendall-jackson-bottle-in-wooden-rack-14.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, November 2021', 'Top down view of a wine bottle neck with a foil cap in a wooden wine rack.', 'kendall-jackson'),
  m27: img('mezzacorona-white-wine-holiday-side-dishes-27.jpg', 1600, 1600, 'Mezzacorona', 'Social content, December 2021', 'An overhead view of a white wine bottle beside bowls of vegetables and mashed potatoes.', 'mezzacorona'),
  k8: img('kendall-jackson-bottle-on-wood-with-flowers-8.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, May 2021', 'A wine bottle lying on a wooden table among white carnations and yellow tulips.', 'kendall-jackson'),
  m20: img('mezzacorona-white-wine-with-crackers-and-berries-20.jpg', 1280, 1600, 'Mezzacorona', 'Social content, August 2021', 'A bottle and glass of white wine with a plate of crackers and cheese and a bowl of berries.', 'mezzacorona'),
  s5: img('stemmari-arancini-on-floral-plate-5.jpg', 1600, 1068, 'Stemmari', 'Wine dinner shoot, April 2016', 'A plate of fried rice balls skewered with cocktail picks on a floral rimmed plate.', 'mezzacorona'),
  m9: img('mezzacorona-sparkling-wine-caprese-9.jpg', 1000, 1000, 'Mezzacorona', 'Social content, February 2021', 'A bottle of sparkling wine lying beside a ring of tomato and mozzarella caprese on a plate.', 'mezzacorona'),
  rw10: img('resorts-world-catskills-wine-cabinet-10.jpg', 1600, 837, 'Resorts World Catskills', 'Social content, February 2019', 'A glass fronted wine cabinet filled with rows of bottles in a dark room.', 'resorts-world'),
  m1: img('mezzacorona-rack-of-lamb-food-and-wine-1.jpg', 1197, 800, 'Mezzacorona', 'Social content, January 2021', 'A seasoned rack of lamb on a dark slate surface.', 'mezzacorona'),
  k13: img('kendall-jackson-bottle-by-tree-roots-13.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, April 2021', 'A blue labeled wine bottle resting against tree roots beside an iron horseshoe.', 'kendall-jackson'),
  s2: img('stemmari-caprese-plate-with-red-wine-2.jpg', 1200, 1600, 'Stemmari', 'Photoshoot, Nero d\'Avola', 'A plate of tomato, mozzarella and basil with a glass of red wine and a salad on a red gingham tablecloth.', 'mezzacorona'),
  ba3: img('barsha-wine-of-the-week-bottles-3.jpg', 1600, 1067, 'Barsha', 'Photoshoot, June 2022', 'A row of amber wine bottles with illustrated labels above a chalkboard sign reading wine of the week.', 'barsha'),
  m11: img('mezzacorona-sparkling-wine-glasses-11.jpg', 1000, 1250, 'Mezzacorona', 'Social content, February 2021', 'A bottle of sparkling wine with several glasses and a gold foil cork cover on a white table.', 'mezzacorona'),
  k15: img('kendall-jackson-pouring-wine-in-snow-15.jpg', 1600, 1600, 'Kendall-Jackson', 'Social content, November 2021', 'A hand in a pink fuzzy sleeve pouring white wine into a glass set on a snowy stump.', 'kendall-jackson'),
  m31: img('mezzacorona-white-wine-glass-on-rock-31.jpg', 1284, 1261, 'Mezzacorona', 'Social content, March 2021', 'A glass of white wine on a rocky ledge against a reflective lake.', 'mezzacorona'),
  s7: img('stemmari-baked-fish-on-floral-plate-7.jpg', 1600, 1068, 'Stemmari', 'Wine dinner shoot, April 2016', 'Four pieces of baked fish with green herb oil on a floral rimmed plate.', 'mezzacorona'),
  t1: img('tupperware-pizza-with-prep-set-1.jpg', 1200, 800, 'Tupperware', 'Social content, February 2017', 'A baked pizza with mushrooms and herbs on a purple tray beside a white prep tool with a red cup.', 'tupperware'),
  k3: img('kendall-jackson-red-wine-pour-3.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, May 2021', 'Red wine pouring into an engraved wine glass against a soft white background.', 'kendall-jackson'),
  m7: img('mezzacorona-rose-bottle-with-petals-7.jpg', 1000, 1250, 'Mezzacorona', 'Social content, February 2021', 'A bottle of rose wine lying among rose petals and berries on a white surface.', 'mezzacorona'),
  rw19: img('resorts-world-catskills-plated-entree-in-pan-19.jpg', 1423, 1067, 'Resorts World Catskills', 'Social content, February 2019', 'Roasted meat with vegetables and sauce served in a shallow metal pan.', 'resorts-world'),
  rw11: img('resorts-world-catskills-wine-bottles-11.jpg', 1600, 1600, 'Resorts World Catskills', 'Social content, February 2019', 'Close view of red wine bottles with illustrated labels stacked on a metal rack.', 'resorts-world'),
  rw4: img('resorts-world-bimini-mangrove-beach-4.jpg', 1600, 1600, 'Resorts World Bimini', 'Social content, April 2016', 'A sandy beach curving beside shallow water and a dense green mangrove.', 'resorts-world'),
  rw3: img('resorts-world-bimini-hammerhead-shark-divers-3.jpg', 1600, 837, 'Resorts World Bimini', 'Social content, July 2016', 'A hammerhead shark swimming in clear turquoise water with scuba divers nearby.', 'resorts-world'),
  rw16: img('resorts-world-catskills-hotel-tower-at-dusk-16.jpg', 1400, 733, 'Resorts World Catskills', 'Social content, February 2019', 'A tall glass hotel tower lit at dusk with a low casino building beside it.', 'resorts-world'),
  rw17: img('resorts-world-catskills-casino-card-table-17.jpg', 1600, 1200, 'Resorts World Catskills', 'Social content, March 2019', 'Fanned green and yellow playing cards and red chips on a casino table.', 'resorts-world'),
  rw12: img('resorts-world-catskills-race-cars-on-track-12.jpg', 1600, 837, 'Resorts World Catskills', 'Social content, February 2019', 'Three white race cars with blue and red stripes driving around a curve of a race track beside green grass and trees.', 'resorts-world'),
  rw13: img('resorts-world-catskills-race-cars-cornering-13.jpg', 1600, 1200, 'Resorts World Catskills', 'Social content, February 2019', 'Three white race cars with racing numbers cornering on an asphalt track edged by grass and forest.', 'resorts-world'),
  s9: img('stemmari-seafood-pizza-overhead-9.jpg', 1600, 1068, 'Stemmari', 'Wine dinner shoot, April 2016', 'An overhead view of a seafood pizza with mussels and calamari on a wooden table.', 'mezzacorona'),
  s8: img('stemmari-seafood-pizza-and-plate-stack-8.jpg', 1068, 1600, 'Stemmari', 'Wine dinner shoot, April 2016', 'A seafood pizza topped with mussels and calamari beside a stack of plates.', 'mezzacorona'),
  s11: img('stemmari-sheet-pizza-served-at-table-11.jpg', 1600, 1068, 'Stemmari', 'Wine dinner shoot, April 2016', 'A rectangular pizza on a board being served beside bottles of red wine and stacked plates.', 'mezzacorona'),
  r5: img('rotari-brut-bottle-with-greenery-5.jpg', 1600, 1200, 'Rotari', 'Photoshoot, August 2019', 'A bottle of sparkling wine held beside a bunch of green leaves and a striped garment near a railing.', 'mezzacorona'),
  k4: img('kendall-jackson-chardonnay-on-glass-table-4.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, May 2021', 'A bottle of white wine and a glass on a glass table in front of a mustard yellow armchair.', 'kendall-jackson'),
  r4: img('rotari-brut-bottle-close-up-4.jpg', 1200, 1600, 'Rotari', 'Photoshoot, August 2019', 'A close view of a hand holding a bottle of Rotari brut sparkling wine against a teal railing and sandy beach.', 'mezzacorona'),
  st4: img('streetstrider-rider-on-woodland-path-4.jpg', 1600, 1067, 'StreetStrider', 'Photoshoot, May 2021', 'A rider seen from behind on a blue stand up elliptical bike on a curving paved path through palms and trees.', 'streetstrider'),
  st2: img('streetstrider-trike-on-boardwalk-ramp-2.jpg', 1067, 1600, 'StreetStrider', 'Photoshoot, April 2021', 'A blue stand up elliptical bike on a wooden beach boardwalk ramp with the ocean behind.', 'streetstrider'),
  st5: img('streetstrider-rider-on-forest-path-5.jpg', 1600, 1067, 'StreetStrider', 'Photoshoot, May 2021', 'A rider seen from behind and the side on a blue stand up elliptical bike on a path edged with ferns.', 'streetstrider'),
  t10: img('tupperware-orange-lunch-containers-10.jpg', 1200, 801, 'Tupperware', 'Social content, February 2017', 'Hands holding an orange divided container of grains and vegetables beside its lid.', 'tupperware'),
  t6: img('tupperware-stainless-saucepan-on-stove-6.jpg', 1200, 1600, 'Tupperware', 'Social content, August 2017', 'A stainless steel saucepan on a lit gas burner in a bright kitchen.', 'tupperware'),
  t7: img('tupperware-picnic-platter-on-chair-7.jpg', 1066, 1600, 'Tupperware', 'Social content, August 2017', 'A platter of carrots and tomatoes with a red dip bowl set on a wooden chair outdoors.', 'tupperware'),
  k6: img('kendall-jackson-grand-reserve-chardonnay-6.jpg', 1337, 1600, 'Kendall-Jackson', 'Social content, May 2021', 'A bottle of white wine standing between two glasses of white wine on a white surface.', 'kendall-jackson'),
  k7: img('kendall-jackson-pinot-noir-and-glass-7.jpg', 1280, 1600, 'Kendall-Jackson', 'Social content, May 2021', 'A bottle of red wine beside a glass of red wine on a table with an open book and a striped cloth.', 'kendall-jackson'),
  t3: img('tupperware-teal-microwave-containers-3.jpg', 1066, 1600, 'Tupperware', 'Social content, February 2017', 'Teal microwave cooking containers filled with vegetables on a bright kitchen counter.', 'tupperware'),
  t4: img('tupperware-dip-bowl-with-fruit-4.jpg', 1068, 1600, 'Tupperware', 'Social content, February 2017', 'A red and white dip bowl with chocolate dip, strawberry and kiwi, with red forks beside it.', 'tupperware'),
  t5: img('tupperware-black-oval-baking-dishes-5.jpg', 1068, 1600, 'Tupperware', 'Social content, August 2017', 'Overhead view of black oval cookware containing roasted food, with bread and small pumpkins on a dark blue surface.', 'tupperware'),
  ba5: img('barsha-shared-plates-on-table-5.jpg', 1280, 1600, 'Barsha', 'Photoshoot, June 2022', 'Overhead view of several shared dishes in cast iron pans and a black bowl on a white table.', 'barsha'),
  ba6: img('barsha-skillet-dish-with-herbs-6.jpg', 1067, 1600, 'Barsha', 'Photoshoot, June 2022', 'A cast iron skillet of golden diced vegetables with herbs on a white plate and striped napkin.', 'barsha'),
  ba7: img('barsha-orange-wine-bottle-at-table-7.jpg', 1067, 1600, 'Barsha', 'Photoshoot, June 2022', 'A bottle of orange wine with an illustrated label standing on a table among plates of food.', 'barsha'),
  st3: img('streetstrider-trike-on-seaside-promenade-3.jpg', 1600, 1067, 'StreetStrider', 'Photoshoot, April 2021', 'A blue stand up elliptical bike on a paved seaside promenade with benches and beach umbrellas.', 'streetstrider'),
  st1: img('streetstrider-blue-trike-on-beach-1.jpg', 1600, 1067, 'StreetStrider', 'Photoshoot, April 2021', 'A blue three wheeled stand up elliptical bike parked on pale sand in side profile.', 'streetstrider'),
  // Homepage orbit only (see ORBIT below).
  r7: img('rotari-rose-bottle-held-over-water-7.jpg', 1200, 1600, 'Rotari', 'Photoshoot, August 2019', 'A hand holding a bottle of rose sparkling wine above shallow ocean water.', 'mezzacorona'),
  m2: img('mezzacorona-alpine-spritz-cocktail-2.jpg', 1000, 1500, 'Mezzacorona', 'Social content, January 2021', 'A bottle of sparkling wine beside a citrus cocktail garnished with rosemary and juniper berries.', 'mezzacorona'),
  m12: img('mezzacorona-red-wine-twirled-pasta-12.jpg', 1280, 1600, 'Mezzacorona', 'Social content, March 2021', 'A bottle and glass of red wine beside a plate of pasta being twirled on a fork.', 'mezzacorona'),
  k17: img('kendall-jackson-charcuterie-and-chardonnay-17.jpg', 1600, 1280, 'Kendall-Jackson', 'Social content, November 2021', 'Two people from the shoulders down assembling a charcuterie board with olives and grapes beside a bottle of white wine.', 'kendall-jackson', '70% center'),
  // Client sites, for the verticals where the work was not photography. Dated captures, shown in a frame.
  siteNetgear: { src: '/images/sites/v-netgear.jpg', w: 1440, h: 900, client: 'NETGEAR', note: 'netgear.com, captured December 2026', alt: 'NETGEAR website home page, December 2026', slug: 'netgear-arlo', pos: 'center top', frame: 'netgear.com' },
  siteSkybell: { src: '/images/sites/v-skybell.jpg', w: 1440, h: 900, client: 'SkyBell', note: 'skybell.com, captured December 2026', alt: 'SkyBell website home page, December 2026', pos: 'center top', frame: 'skybell.com' },
  siteWebroot: { src: '/images/sites/v-webroot.jpg', w: 1440, h: 900, client: 'Webroot', note: 'webroot.com, captured December 2026', alt: 'Webroot website home page, December 2026', pos: 'center top', frame: 'webroot.com' },
  siteIrvine: { src: '/images/sites/v-irvine-company.jpg', w: 1440, h: 900, client: 'The Irvine Company', note: 'irvinecompany.com, captured December 2026', alt: 'The Irvine Company website home page, December 2026', pos: 'center top', frame: 'irvinecompany.com' },
  siteCtPost: { src: '/images/sites/v-connecticut-post-mall.jpg', w: 1440, h: 712, client: 'Connecticut Post Mall', note: 'shopconnecticutpostmall.com, captured December 2026', alt: 'Connecticut Post Mall website home page, December 2026', slug: 'centennial-real-estate', pos: 'center top', frame: 'shopconnecticutpostmall.com' },
  hawthornRendering: img('centennial-hawthorn-mall-rendering-1.jpg', 1600, 900, 'Hawthorn Mall', 'Redevelopment rendering, social content, June 2019', 'An architectural rendering of a shopping center courtyard with a green lawn, umbrellas, a cinema sign and apartment buildings.', 'centennial-real-estate'),
  siteNational: { src: '/images/sites/v-national-car-rental.jpg', w: 1440, h: 800, client: 'National Car Rental', note: 'nationalcar.com, captured December 2026', alt: 'National Car Rental website home page, December 2026', slug: 'enterprise-holdings', pos: 'center top', frame: 'nationalcar.com' },
  siteAlamo: { src: '/images/sites/v-alamo.jpg', w: 1440, h: 540, client: 'Alamo Rent a Car', note: 'alamo.com, captured December 2026', alt: 'Alamo Rent a Car website home page, December 2026', slug: 'enterprise-holdings', pos: 'center top', frame: 'alamo.com' },
  siteClubSportiva: { src: '/images/sites/v-club-sportiva.jpg', w: 1440, h: 770, client: 'Club Sportiva', note: 'clubsportiva.com, captured December 2026', alt: 'Club Sportiva website home page, December 2026', pos: 'center top', frame: 'clubsportiva.com' },
  siteMolina: { src: '/images/sites/v-molina-healthcare.jpg', w: 1320, h: 900, client: 'Molina Healthcare', note: 'molinahealthcare.com, captured December 2026', alt: 'Molina Healthcare website home page, December 2026', pos: 'center top', frame: 'molinahealthcare.com' },
  siteWillowCreek: { src: '/images/sites/v-willow-creek.jpg', w: 1440, h: 900, client: 'Willow Creek Behavioral Health', note: 'willowcreekbh.com, captured December 2026', alt: 'Treatment programs section of the Willow Creek Behavioral Health website, December 2026', pos: 'center top', frame: 'willowcreekbh.com' },
} satisfies Record<string, WorkImage>;

export type WorkKey = keyof typeof WORK;

// Three-image strips for the text pages, one set per page. House rule: no image
// appears on two pages (scripts/check-image-reuse.mjs enforces it). A page with
// no set shows no strip.
export const STRIPS: Record<string, [WorkKey, WorkKey, WorkKey] | [WorkKey, WorkKey] | [WorkKey]> = {
  'wine-1': ['m3', 'k9', 'r6'],
  'wine-2': ['s4', 'm24', 'k16'],
  'wine-entry': ['m19', 's1', 'm13'],
  'hospitality-1': ['rw1', 'rw15', 'rw14'],
  'hospitality-2': ['rw7', 'rw20', 'ba2'],
  'franchise-1': ['b1', 'b8', 'b4'],
  'franchise-2': ['b10', 'b11', 'b2'],
  'about-1': ['m32', 'rw8', 'k10'],
  'about-2': ['k11', 's3', 'm28'],
  'services-1': ['m10', 'rw2', 't8'],
  'services-2': ['ba1', 'm21', 'k12'],
  'cmo-1': ['m16', 'rw18', 't2'],
  'cmo-2': ['s6', 'k5', 't9'],
  'cmo-orlando': ['m26', 'rw9', 'ba4'],
  'florida': ['m30', 's10', 'k14'],
  'orlando-1': ['m27', 'k8', 'm20'],
  'orlando-2': ['s5', 'm9', 'rw10'],
  'ways': ['m1', 'k13', 's2'],
  'press': ['ba3', 'm11', 'k15'],
  'autopilot': ['m31', 's7', 't1'],
  'v-wine-spirits': ['mezzaPinotGrigio', 'k3', 'm7'],
  'v-hospitality': ['rw19', 'rw11', 'stemmariTable'],
  'v-tourism': ['rw4', 'rw3', 'rw16'],
  'v-entertainment': ['rw17', 'rw12', 'rw13'],
  'v-restaurant': ['s9', 's8', 's11'],
  'v-luxury': ['r5', 'k4', 'r4'],
  'v-fitness-wellness': ['st4', 'st2', 'st5'],
  'v-retail-cpg': ['t10', 't6', 't7'],
  'v-tech-saas': ['siteNetgear', 'siteSkybell', 'siteWebroot'],
  'v-real-estate': ['siteIrvine', 'siteCtPost', 'hawthornRendering'],
  'v-automotive': ['siteNational', 'siteAlamo', 'siteClubSportiva'],
  'v-healthcare': ['siteMolina', 'siteWillowCreek'],
};

// Extra real work shown inside a case study, after the key results.
export const GALLERY: Record<string, WorkKey[]> = {
  'mezzacorona': ['mezzaRose', 'mezzaChardonnay', 'stemmariPasta'],
  'resorts-world': ['biminiMarina', 'biminiResort'],
  'blaze-pizza': ['blazeTwitter'],
  'kendall-jackson': ['kjLifestyle', 'k6', 'k7'],
  'enterprise-holdings': ['enterpriseCoastal'],
  'tupperware': ['t3', 't4', 't5'],
  'barsha': ['ba5', 'ba6', 'ba7'],
  'streetstrider': ['st3'],
};

// Client sites as they looked when captured. Shown as context, not as our build.
export const SITE_CAPTURES: Record<string, { domain: string; built?: boolean }> = {
  'kendall-jackson': { domain: 'kj.com' },
  'blaze-pizza': { domain: 'blazepizza.com' },
  'resorts-world': { domain: 'rwbimini.com' },
  'enterprise-holdings': { domain: 'enterprise.com' },
  tupperware: { domain: 'tupperware.com' },
  'netgear-arlo': { domain: 'arlo.com' },
  'polynesian-cultural-center': { domain: 'polynesia.com' },
  'selectquote-insurance': { domain: 'selectquote.com' },
  streetstrider: { domain: 'streetstrider.com' },
  'centennial-real-estate': { domain: 'centennialrec.com' },
  microsoft: { domain: 'microsoft.com/education' },
  'axe-unilever': { domain: 'axe.com' },
  // The one site here that we designed and built.
  'central-florida-talent': { domain: 'cftalent.com', built: true },
};
export const CAPTURED = 'December 2026';

// Lead image for each case study card on the work index. Real work where we
// have it; otherwise the client's own site.
export const THUMBS: Record<string, { src: string; alt: string; pos?: string; domain?: string; built?: boolean }> = {
  'kendall-jackson': { src: '/images/work/kendall-jackson-breckenridge-01.jpg', alt: 'Kendall-Jackson Breckenridge winter shoot' },
  mezzacorona: { src: '/images/work/mezzacorona-wine-day.jpg', alt: 'Mezzacorona red wine with a cheese and fruit board', pos: 'center 60%' },
  'blaze-pizza': { src: '/images/work/lebron-blaze.jpg', alt: 'LeBron James carrying Blaze Pizza boxes', pos: 'center 22%' },
  'enterprise-holdings': { src: '/images/work/enterprise-road.jpg', alt: 'Enterprise Rent-A-Car open road' },
  'resorts-world': { src: '/images/work/resorts-world-lil-jon.jpg', alt: 'Resorts World Bimini Lil Jon concert sweepstakes', pos: 'center 30%' },
  barsha: { src: '/images/work/barsha.jpg', alt: 'Barsha plated prawns and wine', pos: '60% center' },
  streetstrider: { src: '/images/work/streetstrider-blue-trike-on-beach-1.jpg', alt: 'A blue three wheeled stand up elliptical bike parked on pale sand in side profile.' },
  ...Object.fromEntries(
    ['tupperware', 'netgear-arlo', 'polynesian-cultural-center', 'selectquote-insurance', 'centennial-real-estate', 'microsoft', 'central-florida-talent', 'axe-unilever'].map((slug) => [
      slug,
      { src: `/images/sites/${slug}.jpg`, alt: `${SITE_CAPTURES[slug].domain} home page, ${CAPTURED}`, pos: 'center top', domain: SITE_CAPTURES[slug].domain, built: SITE_CAPTURES[slug].built },
    ]),
  ),
};

// The homepage hero: client work in orbit around the phone, in ring order.
// Homepage images only (leads may travel; the rest appear nowhere else).
export const ORBIT: { key: WorkKey; name: string; line: string; pos?: string; zoom?: number; origin?: string }[] = [
  { key: 'st1', name: 'StreetStrider', line: 'An influencer engine built from zero', pos: '75% center' },
  { key: 'r7', name: 'Rotari', line: 'Part of the Mezzacorona portfolio' },
  { key: 'enterpriseRoad', name: 'Enterprise Holdings', line: 'Six brands across the US and LATAM', pos: '42% center' },
  { key: 'barsha', name: 'Barsha', line: 'LA Times 101 Best Restaurants, two years running', pos: '60% center' },
  { key: 'm2', name: 'Mezzacorona', line: 'Ten years across the portfolio', pos: 'left 60%' },
  { key: 'lebron', name: 'Blaze Pizza', line: 'Ten years, day zero to 300+ locations', pos: 'center 22%' },
  { key: 'kj01', name: 'Kendall-Jackson', line: 'Holidays in Breckenridge' },
  // Cropped in to the headline and photo; the entry details and partner logos lower on the flyer stay out of the hero.
  { key: 'lilJon', name: 'Resorts World', line: 'Lil Jon sweepstakes, Bimini', pos: 'center top', zoom: 1.96, origin: '50% 2%' },
  { key: 'm12', name: 'Mezzacorona', line: 'About 1M followers added' },
  { key: 'k17', name: 'Kendall-Jackson', line: 'A partnership running since 2020', pos: 'right center' },
  { key: 'mezzaWineDay', name: 'Mezzacorona', line: 'National Wine Day, 2021', pos: '58% 60%' },
];
