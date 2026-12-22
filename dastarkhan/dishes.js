/* Dish database — inlined so the site works by double-clicking index.html.
   No fetch() = no HTTP server required. */
window.DISHES_DATA = {
  "version": 1,
  "dishes": [
    {
      "id": "beshbarmak",
      "cat": "meat",
      "name": { "kz": "Бешбармақ", "ru": "Бешбармак", "en": "Beshbarmak" },
      "img": "beshbarmak.jpg",
      "desc": {
        "kz": "Қазақтың басты ұлттық тағамы: жалпақ кеспе мен жұқа туралған қайнаған ет, сорпамен бірге беріледі.",
        "ru": "Главное национальное блюдо: широкие пласты теста с тонко нарезанным отварным мясом, подаётся с сорпой.",
        "en": "The signature Kazakh dish: wide boiled dough sheets topped with thinly sliced boiled meat, served with sorpa broth."
      },
      "history": "Served at weddings, funerals and major celebrations; traditionally portioned by seniority and guest status.",
      "note": "Meat varies by region — horse in the south and west, lamb or beef elsewhere. 'Beshbarmak' means 'five fingers'.",
      "ingredients": [
        { "n": "Lamb or horse meat (brisket, ribs)", "q": "1.5", "u": "kg", "g": "meat" },
        { "n": "Onion", "q": "3", "u": "pcs", "g": "vegetables" },
        { "n": "Wheat flour", "q": "500", "u": "g", "g": "grains" },
        { "n": "Egg", "q": "1", "u": "pcs", "g": "dairy" },
        { "n": "Water", "q": "200", "u": "ml", "g": "other" },
        { "n": "Salt, black pepper, bay leaf", "q": "to taste", "u": "", "g": "spices" }
      ],
      "steps": [
        "Boil the meat in salted water with bay leaf for 2–2.5 hours until tender. Skim foam.",
        "Knead a stiff dough from flour, egg, water and salt; rest 30 minutes, roll thin, cut into 10 cm squares.",
        "Boil the dough squares in the meat broth for 5–7 minutes; drain.",
        "Slice meat thinly across the grain. Layer dough on a platter, top with meat.",
        "Pour over hot broth with softened onion rings and pepper. Serve with a bowl of sorpa on the side."
      ],
      "time": 180,
      "difficulty": "medium",
      "servings": 6,
      "nutrition": { "kcal": 480, "protein": 32, "fat": 24, "carbs": 34 },
      "occasions": ["wedding", "nauryz", "qurban-ait", "family"],
      "related": ["kazy", "sorpa", "baursak"]
    },
    {
      "id": "kazy",
      "cat": "meat",
      "name": { "kz": "Қазы", "ru": "Казы", "en": "Kazy" },
      "img": "kazy.jpg",
      "desc": {
        "kz": "Жылқының қабырға етінен жасалған дәстүрлі шұжық — той дастарқанының көркі.",
        "ru": "Традиционная конская колбаса из рёберной части — украшение праздничного дастархана.",
        "en": "Traditional horse-meat sausage made from the rib section — a centrepiece of the festive dastarkhan."
      },
      "history": "A prestige dish offered to honoured guests; curing technique is a marker of household skill.",
      "note": "Authentically horse meat; beef versions exist but are not traditional kazy.",
      "ingredients": [
        { "n": "Horse meat with rib fat", "q": "2", "u": "kg", "g": "meat" },
        { "n": "Intestine casing", "q": "1", "u": "set", "g": "meat" },
        { "n": "Garlic", "q": "1", "u": "head", "g": "vegetables" },
        { "n": "Salt, black pepper, cumin", "q": "to taste", "u": "", "g": "spices" }
      ],
      "steps": [
        "Cut meat and fat into strips, season generously with salt, pepper, cumin and garlic.",
        "Stuff tightly into cleaned casing; tie both ends and prick with a needle.",
        "Cure 24–48 hours in a cool place, then boil 2 hours on low heat.",
        "Cool completely before slicing thinly. Serve cold as an appetiser."
      ],
      "time": 300,
      "difficulty": "hard",
      "servings": 10,
      "nutrition": { "kcal": 410, "protein": 28, "fat": 32, "carbs": 2 },
      "occasions": ["wedding", "qurban-ait", "family"],
      "related": ["shuzhuk", "beshbarmak", "baursak"]
    },
    {
      "id": "kuyrdak",
      "cat": "meat",
      "name": { "kz": "Қуырдақ", "ru": "Куырдак", "en": "Kuyrdak" },
      "img": "kuyrdak.jpg",
      "desc": {
        "kz": "Ет, пияз және картопты қуырып жасайтын дәмді тағам.",
        "ru": "Сытное блюдо из жареного мяса с луком и картофелем.",
        "en": "A hearty pan-fried dish of meat with onion and potato."
      },
      "history": "Historically a shepherd's dish cooked right after slaughter; now a common home meal.",
      "note": "Shared across Central Asia; the Kazakh version uses lamb or beef offal and plenty of onion.",
      "ingredients": [
        { "n": "Lamb or beef", "q": "800", "u": "g", "g": "meat" },
        { "n": "Potato", "q": "6", "u": "pcs", "g": "vegetables" },
        { "n": "Onion", "q": "3", "u": "pcs", "g": "vegetables" },
        { "n": "Sunflower oil", "q": "3", "u": "tbsp", "g": "other" },
        { "n": "Salt, pepper, cumin", "q": "to taste", "u": "", "g": "spices" }
      ],
      "steps": [
        "Cut meat into 3 cm cubes and brown in hot oil.",
        "Add sliced onion, cook until soft.",
        "Add cubed potato, salt and spices, plus a splash of water.",
        "Cover and simmer 25–30 minutes until potato is tender. Serve hot."
      ],
      "time": 50,
      "difficulty": "easy",
      "servings": 4,
      "nutrition": { "kcal": 520, "protein": 26, "fat": 34, "carbs": 28 },
      "occasions": ["family", "everyday"],
      "related": ["beshbarmak", "sorpa"]
    },
    {
      "id": "baursak",
      "cat": "bakery",
      "name": { "kz": "Бауырсақ", "ru": "Баурсак", "en": "Baursak" },
      "img": "baursak.jpg",
      "desc": {
        "kz": "Қайнаған майға пісірілетін кішкентай қамыр түйіршіктері — кез келген дастарқанның белгісі.",
        "ru": "Маленькие кусочки теста, обжаренные в кипящем масле — символ любого дастархана.",
        "en": "Small pieces of dough deep-fried in oil — the universal symbol of the Kazakh dastarkhan."
      },
      "history": "Represents prosperity and hospitality; served at every celebration from Nauryz to weddings.",
      "note": "Regional variants include sweet, savoury and 'syrne' versions.",
      "ingredients": [
        { "n": "Wheat flour", "q": "500", "u": "g", "g": "grains" },
        { "n": "Milk or water", "q": "250", "u": "ml", "g": "dairy" },
        { "n": "Egg", "q": "1", "u": "pcs", "g": "dairy" },
        { "n": "Yeast", "q": "7", "u": "g", "g": "grains" },
        { "n": "Sugar", "q": "1", "u": "tbsp", "g": "other" },
        { "n": "Salt", "q": "1", "u": "tsp", "g": "spices" },
        { "n": "Oil for frying", "q": "1", "u": "l", "g": "other" }
      ],
      "steps": [
        "Dissolve yeast and sugar in warm milk, add flour, egg and salt; knead a soft dough.",
        "Prove 1 hour until doubled.",
        "Roll to 1 cm thickness, cut into 3 cm diamonds.",
        "Fry in oil at 170 °C until golden brown; drain on paper. Serve warm."
      ],
      "time": 90,
      "difficulty": "easy",
      "servings": 8,
      "nutrition": { "kcal": 310, "protein": 7, "fat": 14, "carbs": 40 },
      "occasions": ["nauryz", "wedding", "qurban-ait", "oraza-ait", "family"],
      "related": ["shelpek", "beshbarmak", "kumys"]
    },
    {
      "id": "shelpek",
      "cat": "bakery",
      "name": { "kz": "Шелпек", "ru": "Шелпек", "en": "Shelpek" },
      "img": "shelpek.jpg",
      "desc": {
        "kz": "Жұқа, дөңгелек, майға пісірілетін нан.",
        "ru": "Тонкая круглая лепёшка, обжаренная в масле.",
        "en": "A thin round flatbread fried in oil."
      },
      "history": "Traditionally prepared and distributed as a blessing (sadaqa) in memory of relatives.",
      "note": "Frequently confused with baursak; shelpek is flat and pan-fried.",
      "ingredients": [
        { "n": "Wheat flour", "q": "400", "u": "g", "g": "grains" },
        { "n": "Water", "q": "200", "u": "ml", "g": "other" },
        { "n": "Salt", "q": "1", "u": "tsp", "g": "spices" },
        { "n": "Oil", "q": "100", "u": "ml", "g": "other" }
      ],
      "steps": [
        "Knead a soft dough from flour, water and salt; rest 20 minutes.",
        "Divide into balls and roll out thinly.",
        "Pan-fry in oil until browned on both sides.",
        "Serve warm with tea."
      ],
      "time": 40,
      "difficulty": "easy",
      "servings": 6,
      "nutrition": { "kcal": 280, "protein": 6, "fat": 12, "carbs": 36 },
      "occasions": ["nauryz", "family", "memorial"],
      "related": ["baursak", "taba-nan"]
    },
    {
      "id": "kumys",
      "cat": "dairy",
      "name": { "kz": "Қымыз", "ru": "Кумыс", "en": "Kumys" },
      "img": "kumys.jpg",
      "desc": {
        "kz": "Бие сүтінен ашытылған дәстүрлі сусын.",
        "ru": "Традиционный кисломолочный напиток из кобыльего молока.",
        "en": "Traditional fermented mare's-milk drink."
      },
      "history": "Central to nomadic hospitality; served to guests in a special bowl (tostagan).",
      "note": "Alcohol content is low and variable; only mare's milk is traditional.",
      "ingredients": [
        { "n": "Mare's milk", "q": "2", "u": "l", "g": "dairy" },
        { "n": "Kumys starter (previous batch)", "q": "100", "u": "ml", "g": "dairy" }
      ],
      "steps": [
        "Warm the milk slightly and add the starter.",
        "Ferment in a cool place 24–48 hours, stirring regularly.",
        "Taste for acidity; chill before serving."
      ],
      "time": 1440,
      "difficulty": "medium",
      "servings": 8,
      "nutrition": { "kcal": 48, "protein": 2, "fat": 2, "carbs": 5 },
      "occasions": ["nauryz", "wedding", "family"],
      "related": ["shubat", "kurt"]
    },
    {
      "id": "kurt",
      "cat": "dairy",
      "name": { "kz": "Құрт", "ru": "Курт", "en": "Kurt" },
      "img": "kurt.jpg",
      "desc": {
        "kz": "Тұзды, кептірілген сүзбе шарлары.",
        "ru": "Солёные сушёные шарики из творога/сюзьбе.",
        "en": "Salty dried balls made from strained curd."
      },
      "history": "A shelf-stable nomadic food, carried on long journeys.",
      "note": "Also made from goat or cow milk; spiced or plain.",
      "ingredients": [
        { "n": "Suzbe (strained curd)", "q": "1", "u": "kg", "g": "dairy" },
        { "n": "Salt", "q": "2", "u": "tbsp", "g": "spices" }
      ],
      "steps": [
        "Salt the suzbe and knead well.",
        "Shape into small balls.",
        "Dry in the sun or a warm dry room for 2–3 days until hard."
      ],
      "time": 4320,
      "difficulty": "easy",
      "servings": 10,
      "nutrition": { "kcal": 260, "protein": 20, "fat": 16, "carbs": 8 },
      "occasions": ["family", "everyday"],
      "related": ["suzbe", "irimshik", "kumys"]
    },
    {
      "id": "sorpa",
      "cat": "soup",
      "name": { "kz": "Сорпа", "ru": "Сорпа", "en": "Sorpa" },
      "img": "sorpa.jpg",
      "desc": {
        "kz": "Мөлдір ет сорпасы — бешбармақпен бірге ұсынылады.",
        "ru": "Прозрачный мясной бульон — подаётся вместе с бешбармаком.",
        "en": "Clear meat broth — served alongside beshbarmak."
      },
      "history": "The base of Kazakh cuisine; its clarity is a point of pride.",
      "note": "Also written 'shorpa'; ak sorpa is the fattier white version.",
      "ingredients": [
        { "n": "Lamb or beef on the bone", "q": "1", "u": "kg", "g": "meat" },
        { "n": "Water", "q": "3", "u": "l", "g": "other" },
        { "n": "Onion", "q": "1", "u": "pcs", "g": "vegetables" },
        { "n": "Bay leaf, salt, peppercorns", "q": "to taste", "u": "", "g": "spices" }
      ],
      "steps": [
        "Cover meat with cold water, bring to a boil and skim foam thoroughly.",
        "Simmer 2–2.5 hours on low heat, skimming occasionally.",
        "Add onion and spices in the last 30 minutes.",
        "Strain and serve hot in bowls."
      ],
      "time": 150,
      "difficulty": "easy",
      "servings": 6,
      "nutrition": { "kcal": 120, "protein": 12, "fat": 7, "carbs": 2 },
      "occasions": ["wedding", "qurban-ait", "family"],
      "related": ["beshbarmak", "ak-sorpa"]
    },
    {
      "id": "nauryz-kozhe",
      "cat": "soup",
      "name": { "kz": "Наурыз көже", "ru": "Наурыз коже", "en": "Nauryz Kozhe" },
      "img": "nauryz-kozhe.jpg",
      "desc": {
        "kz": "Наурызға арналған, жеті құрамнан жасалатын дәстүрлі тағам.",
        "ru": "Традиционное блюдо Наурыза, готовится из семи компонентов.",
        "en": "The traditional Nauryz dish, made from seven ingredients."
      },
      "history": "Symbolises renewal, unity and abundance; the seven components vary by family and region.",
      "note": "Do not present a single recipe as canonical — regional and family variation is the norm.",
      "ingredients": [
        { "n": "Kurt", "q": "100", "u": "g", "g": "dairy" },
        { "n": "Water", "q": "2", "u": "l", "g": "other" },
        { "n": "Millet or wheat", "q": "100", "u": "g", "g": "grains" },
        { "n": "Rice", "q": "80", "u": "g", "g": "grains" },
        { "n": "Raisins", "q": "50", "u": "g", "g": "other" },
        { "n": "Boiled meat", "q": "200", "u": "g", "g": "meat" },
        { "n": "Sour milk (katyk/ayran)", "q": "300", "u": "ml", "g": "dairy" }
      ],
      "steps": [
        "Soak grains and rice, then simmer until soft.",
        "Add kurt and sour milk, stir until dissolved.",
        "Add meat, raisins and salt; simmer 10 minutes.",
        "Serve warm or chilled, depending on family tradition."
      ],
      "time": 60,
      "difficulty": "easy",
      "servings": 8,
      "nutrition": { "kcal": 180, "protein": 10, "fat": 6, "carbs": 22 },
      "occasions": ["nauryz"],
      "related": ["kurt", "sorpa", "baursak"]
    },
    {
      "id": "zhent",
      "cat": "dessert",
      "name": { "kz": "Жент", "ru": "Жент", "en": "Zhent" },
      "img": "zhent.jpg",
      "desc": {
        "kz": "Талқан, қант және майдан жасалатын дәстүрлі тәтті.",
        "ru": "Традиционная сладость из талкана, сахара и масла.",
        "en": "A traditional sweet made from toasted grain flour, sugar and butter."
      },
      "history": "Served at celebrations and given to guests as a sign of respect.",
      "note": "Regional versions add raisins, kurt or nuts.",
      "ingredients": [
        { "n": "Talkan (toasted millet/wheat flour)", "q": "300", "u": "g", "g": "grains" },
        { "n": "Butter or sary may", "q": "150", "u": "g", "g": "dairy" },
        { "n": "Sugar", "q": "100", "u": "g", "g": "other" },
        { "n": "Raisins (optional)", "q": "50", "u": "g", "g": "other" }
      ],
      "steps": [
        "Melt butter and sugar together on low heat.",
        "Stir in talkan and raisins until the mixture is uniform.",
        "Press into a mould or shape by hand.",
        "Cool and cut into pieces."
      ],
      "time": 30,
      "difficulty": "easy",
      "servings": 8,
      "nutrition": { "kcal": 420, "protein": 6, "fat": 22, "carbs": 52 },
      "occasions": ["nauryz", "wedding", "family"],
      "related": ["talkan", "baursak", "kurt"]
    }
  ]
};