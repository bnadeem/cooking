// Recipe data. Each ingredient: { q: amount, hi: upper amount (optional), u: unit, i: item }
// or { t: "To serve", i: item } for amounts that don't scale.
// "base" is how many meals the listed amounts make.
window.RECIPES = [
  {
    id: "chili", cat: "Beef", name: "Beef and bean chili", base: 4, protein: "~48 g",
    time: "About 1 hour",
    intro: "High-protein chili with a deep, browned-beef flavour. Tastes even better on day 2.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Ground beef (85/15)" },
      { q: 1, u: "large", i: "Onion, diced" },
      { q: 1, u: "", i: "Bell pepper, diced" },
      { q: 5, u: "clove", i: "Garlic, minced" },
      { q: 4, u: "tbsp", i: "Chili powder" },
      { q: 1, u: "tbsp", i: "Cumin" },
      { q: 1.5, u: "tsp", i: "Oregano (Mexican if you have it)" },
      { q: 0.25, hi: 0.5, u: "tsp", i: "Cayenne (more for heat)" },
      { q: 1.5, u: "tsp", i: "Salt (more to taste)" },
      { q: 0.75, u: "tsp", i: "Black pepper" },
      { q: 2, u: "tbsp", i: "Double-concentrated tomato paste (or twice as much regular)" },
      { q: 5, u: "", i: "Roma tomatoes, chopped (or 3 medium tomatoes per 5 Romas)" },
      { q: 2, u: "cup", i: "Beef broth" },
      { q: 1, u: "can", i: "Beans, 15 oz, drained and rinsed" },
      { q: 1.5, u: "tbsp", i: "Lemon juice" },
      { t: "To serve", i: "Shredded cheddar and sour cream" }
    ]}],
    steps: [
      ["Brown the beef", "Heat a large stainless pot over medium-high for about 2 minutes, until a drop of water skitters across the surface. Brown the beef in batches of about 1 lb: press it into a flat layer and leave it alone for 3–4 minutes. It sticks at first, then releases once a brown crust forms. Break it up and cook until well browned with crispy bits, 7–8 minutes in total. Scoop it out and repeat, then return it all to the pot. If more than about 2 tbsp of fat pools in the pot, spoon some out."],
      ["Soften the vegetables", "Add the onion and pepper and cook for 5 minutes. Stir in the garlic for the last minute."],
      ["Bloom the spices", "Add the chili powder, cumin, oregano, cayenne, salt, pepper and tomato paste. Stir for 1–2 minutes until fragrant and the paste darkens to brick red. If it smells sharp or burnt, add the broth right away."],
      ["Simmer", "Add the tomatoes and broth, scraping up the browned bits on the bottom of the pot (the fond, which is pure flavour), then the beans. Bring to a boil, then partly cover and simmer on low (a few lazy bubbles, not a rolling boil) for 45 minutes. Uncover for the last 15 minutes to thicken. It's ready when a spoon dragged across the bottom leaves a trail that fills in slowly."],
      ["Finish", "Stir in the lemon juice. Taste and add salt a pinch at a time until the flavours pop. Top with cheddar and sour cream."]
    ]
  },
  {
    id: "meat-sauce", cat: "Beef", name: "Italian meat sauce", base: 4, protein: "~38 g",
    time: "About 1 hour",
    intro: "Serve over zucchini noodles or a half portion of pasta, with parmesan.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Ground beef" },
      { q: 1, u: "", i: "Onion, finely diced" },
      { q: 2, u: "", i: "Carrots, finely diced" },
      { q: 2, u: "stalk", i: "Celery, finely diced" },
      { q: 4, u: "clove", i: "Garlic" },
      { q: 2, u: "tbsp", i: "Tomato paste" },
      { q: 1, u: "can", i: "Crushed tomatoes, 28 oz" },
      { q: 1, u: "tsp", i: "Oregano" },
      { q: 1, u: "tsp", i: "Basil" },
      { q: 0.5, u: "tsp", i: "Chilli flakes" },
      { q: 1, u: "tsp", i: "Salt (more to taste)" },
      { t: "To taste", i: "Black pepper" },
      { t: "To serve", i: "Parmesan" }
    ]}],
    steps: [
      ["Brown the beef in batches", "Preheat a big pot over medium-high until a drop of water skitters. Add half the beef, press it flat and leave it for 3–4 minutes, until a brown crust forms and it releases. Break it up, brown 3 minutes more and scoop it out. Repeat with the rest."],
      ["Cook the vegetables", "Spoon off all but about 2 tbsp of fat. Add the onion, carrot and celery and cook for 6–8 minutes, until soft with golden edges, scraping up the brown bits."],
      ["Add garlic and paste", "Return the beef. Stir in the garlic and tomato paste for 1–2 minutes, until the paste darkens to brick red."],
      ["Simmer", "Add the tomatoes, herbs, chilli flakes and salt. Simmer partly covered on low for 30–45 minutes, stirring now and then so the bottom doesn't catch. It's ready when thick and the fat glistens on top."],
      ["Taste and serve", "Add salt a pinch at a time. If it tastes sharp or sour, a pinch of sugar rounds out the tomatoes."]
    ]
  },
  {
    id: "beef-stew", cat: "Beef", name: "Beef stew (chuck)", base: 4, protein: "~50 g",
    time: "About 2½ hours (mostly hands-off)",
    intro: "Low carb if you skip potatoes. A gentle simmer turns tough chuck silky.",
    groups: [{ items: [
      { q: 2.5, u: "lb", i: "Beef chuck, in 1½-inch cubes" },
      { q: 1, u: "", i: "Onion, chopped" },
      { q: 3, u: "", i: "Carrots, chopped" },
      { q: 3, u: "stalk", i: "Celery, chopped" },
      { q: 8, u: "oz", i: "Mushrooms" },
      { q: 3, u: "clove", i: "Garlic" },
      { q: 2, u: "tbsp", i: "Tomato paste" },
      { q: 4, u: "cup", i: "Beef broth" },
      { q: 1, u: "tsp", i: "Thyme" },
      { q: 2, u: "", i: "Bay leaves" },
      { q: 1.5, u: "tsp", i: "Salt (more to taste)" },
      { q: 0.5, u: "tsp", i: "Black pepper" },
      { q: 2, u: "tbsp", i: "Oil" }
    ]}],
    steps: [
      ["Salt the beef", "Pat the beef dry and toss it with the salt. Doing this up to a day ahead, covered in the fridge, is even better. Dry meat browns; wet meat steams."],
      ["Brown in batches", "Preheat a heavy pot over medium-high, add 1 tbsp oil and brown the beef in batches with space between the pieces. Leave each side alone 3–4 minutes, until deep brown and it releases. Move to a plate; add oil if the pot looks dry."],
      ["Build the base", "Lower to medium. Cook the onion and celery for 5 minutes, scraping up the brown bits. Add the garlic and tomato paste for 1–2 minutes, until the paste darkens."],
      ["Deglaze", "Pour in a splash of broth and scrape the bottom clean. Return the beef and juices, add the rest of the broth, thyme, bay leaves and pepper, and bring to a bare simmer."],
      ["Slow simmer", "Cover and cook on the lowest heat for 2 hours: a bubble every second or two, never a boil. Add the carrots after 1 hour and the mushrooms for the last 30 minutes."],
      ["Finish", "It's done when a fork slides through the beef with no resistance. Remove the bay leaves, taste and add salt."]
    ]
  },
  {
    id: "taco-meat", cat: "Beef", name: "Taco meat", base: 4, protein: "~38 g",
    time: "About 25 minutes",
    intro: "Lettuce bowls or a rice-free burrito bowl with salsa and cheese.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Ground beef or turkey" },
      { q: 1, u: "tbsp", i: "Oil (turkey only)" },
      { q: 1, u: "", i: "Onion, diced" },
      { q: 2, u: "tbsp", i: "Chili powder" },
      { q: 1, u: "tbsp", i: "Cumin" },
      { q: 1, u: "tsp", i: "Paprika" },
      { q: 1, u: "tsp", i: "Garlic powder" },
      { q: 1, u: "tsp", i: "Oregano" },
      { q: 1, u: "tsp", i: "Salt" },
      { q: 0.5, u: "cup", i: "Tomato sauce" },
      { q: 0.5, u: "cup", i: "Water" }
    ]}],
    steps: [
      ["Brown the meat", "Preheat a large pan over medium-high until a drop of water skitters (add the oil now for turkey). Press the meat flat and leave it 3–4 minutes until browned underneath, then break it up and cook until no pink remains, about 8 minutes."],
      ["Onion", "Spoon off all but about 2 tbsp of fat. Add the onion and cook 4–5 minutes until soft, scraping up the browned bits."],
      ["Spices", "Stir in the spices and salt for 1 minute, until fragrant."],
      ["Simmer", "Add the tomato sauce and water, scrape the bottom, and simmer 8–10 minutes until saucy but not soupy. Taste and adjust the salt."]
    ]
  },
  {
    id: "cabbage-skillet", cat: "Beef", name: "Cabbage and beef skillet", base: 4, protein: "~38 g",
    time: "About 35 minutes",
    intro: "Tastes like unstuffed cabbage rolls. Very low carb.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Ground beef" },
      { q: 0.5, u: "head", i: "Cabbage, chopped" },
      { q: 1, u: "", i: "Onion" },
      { q: 3, u: "clove", i: "Garlic" },
      { q: 1, u: "can", i: "Diced tomatoes, 14 oz" },
      { q: 1, u: "tsp", i: "Paprika" },
      { q: 0.5, u: "tsp", i: "Chilli flakes" },
      { q: 1, u: "tsp", i: "Salt (more to taste)" },
      { q: 0.5, u: "tsp", i: "Black pepper" },
      { q: 1, u: "tbsp", i: "Apple cider vinegar or lemon juice" }
    ]}],
    steps: [
      ["Brown the beef", "Preheat your largest pan over medium-high. Brown the beef in a flat layer, leaving it 3–4 minutes before breaking it up, about 8 minutes total. Spoon off all but 2 tbsp of fat."],
      ["Aromatics", "Add the onion for 4 minutes, then the garlic and paprika for 1 minute."],
      ["Wilt the cabbage", "Add the cabbage with the salt and cook uncovered on medium-high for 5 minutes, until it wilts and catches a few brown edges."],
      ["Simmer", "Add the tomatoes and chilli flakes, scraping the bottom. Cover and cook on medium-low 10–15 minutes until tender. Uncover for the last 5 minutes if watery."],
      ["Brighten", "Stir in the vinegar or lemon, then taste and add salt and pepper."]
    ]
  },
  {
    id: "stuffed-pepper-soup", cat: "Beef", name: "Stuffed pepper soup", base: 4, protein: "~38 g",
    time: "About 40 minutes",
    intro: "One pot, freezes well. Cauliflower rice keeps it low carb.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Ground beef" },
      { q: 1, u: "", i: "Onion" },
      { q: 3, u: "", i: "Bell peppers, diced" },
      { q: 4, u: "clove", i: "Garlic" },
      { q: 1, u: "tsp", i: "Paprika" },
      { q: 1, u: "tsp", i: "Italian seasoning" },
      { q: 0.5, u: "tsp", i: "Chilli flakes" },
      { q: 1, u: "can", i: "Crushed tomatoes, 28 oz" },
      { q: 1, u: "can", i: "Diced tomatoes, 14 oz" },
      { q: 4, u: "cup", i: "Beef broth" },
      { q: 0.5, u: "tsp", i: "Salt to start (more to taste)" },
      { q: 2, u: "cup", i: "Frozen cauliflower rice" },
      { t: "To serve", i: "Shredded cheddar" }
    ]}],
    steps: [
      ["Brown the beef", "Preheat a big pot over medium-high. Brown the beef in batches, pressing it flat and leaving it 3–4 minutes before breaking it up. Spoon off all but about 2 tbsp of fat."],
      ["Vegetables", "Return all the beef, add the onion and peppers and cook 6 minutes, scraping up the browned bits. Stir in the garlic and spices for 1 minute."],
      ["Simmer", "Add both tomatoes and the broth and scrape the bottom clean. Simmer partly covered on low for 25 minutes."],
      ["Finish", "Stir in the cauliflower rice for the last 5 minutes. Taste before salting — broth and canned tomatoes are already salty. Top with cheddar."]
    ]
  },
  {
    id: "meatballs", cat: "Beef", name: "Baked meatballs", base: 4, protein: "~45 g",
    time: "About 35 minutes",
    intro: "Eat with marinara and mozzarella, or with a salad. Freeze well.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Ground beef" },
      { q: 2, u: "", i: "Eggs" },
      { q: 0.5, u: "cup", i: "Parmesan, grated" },
      { q: 0.25, u: "cup", i: "Almond flour (or breadcrumbs)" },
      { q: 3, u: "clove", i: "Garlic, grated" },
      { q: 2, u: "tbsp", i: "Parsley, chopped" },
      { q: 1, u: "tsp", i: "Oregano" },
      { q: 1.5, u: "tsp", i: "Salt" },
      { q: 0.5, u: "tsp", i: "Black pepper" }
    ]}],
    steps: [
      ["Mix gently", "Heat the oven to 425°F (220°C). Mix everything except the beef first, then add the beef and mix by hand until just combined. Overmixing makes them tough."],
      ["Test for salt", "Cook a teaspoon-sized piece in a small pan and taste. Adjust the salt now."],
      ["Roll", "With wet hands, roll 1½-inch balls onto a lined sheet pan with a little space between them."],
      ["Bake", "Bake 15–18 minutes, until browned and 160°F (71°C) in the centre of the biggest one."],
      ["Serve", "Simmer a portion in jarred marinara for 10 minutes and top with mozzarella."]
    ]
  },
  {
    id: "shawarma", cat: "Chicken", name: "Chicken shawarma bowls (tested)", base: 4, protein: "~40 g",
    time: "40 minutes + marinating",
    intro: "Keep the garlic sauce separate and cut the veg fresh for each meal.",
    groups: [
      { title: "Marinade", items: [
        { q: 2, u: "lb", i: "Boneless chicken thighs or tenders, in strips" },
        { q: 2, u: "kit", i: "McCormick shawarma seasoning (or the DIY blend below)" },
        { q: 6, hi: 8, u: "tbsp", i: "Greek yogurt" },
        { q: 1, u: "", i: "Lemon, juiced" },
        { q: 4, u: "clove", i: "Garlic, finely chopped" },
        { q: 2, u: "tbsp", i: "Oil" }
      ]},
      { title: "Garlic sauce", items: [
        { q: 1, u: "cup", i: "Greek yogurt" },
        { q: 2, u: "clove", i: "Garlic, grated" },
        { t: "A good squeeze", i: "Lemon" },
        { t: "2 pinches", i: "Salt" },
        { q: 2, hi: 4, u: "tbsp", i: "Water, to loosen" }
      ]},
      { title: "DIY shawarma blend (instead of the kits)", items: [
        { q: 2, u: "tsp", i: "Cumin" },
        { q: 2, u: "tsp", i: "Paprika" },
        { q: 1, u: "tsp", i: "Turmeric" },
        { q: 0.5, u: "tsp", i: "Cinnamon" },
        { q: 1, u: "tsp", i: "Garlic powder" },
        { q: 1, u: "tsp", i: "Black pepper" },
        { q: 2, u: "tsp", i: "Salt" }
      ]}
    ],
    steps: [
      ["Marinate", "Mix the seasoning, yogurt, lemon, garlic and oil into a paste and coat the chicken. Cover and refrigerate 30 minutes to 2 hours — not overnight, or the lemon makes it mushy."],
      ["Garlic sauce", "Stir up the garlic sauce and chill at least 15 minutes to soften the raw garlic."],
      ["Cook", "Wipe off thick excess marinade. Grill on the OptiGrill's poultry setting in batches, 5–7 minutes each. Or preheat a stainless skillet over medium-high, add a little oil and cook in batches so the strips don't touch: 2–3 minutes until charred, then 2–3 minutes more, to 165°F (74°C)."],
      ["Build the bowl", "Rest the chicken 3–5 minutes, then build: rice or a low-carb base, chicken, cucumber and tomato, garlic sauce on top."]
    ]
  },
  {
    id: "teriyaki", cat: "Chicken", name: "Teriyaki chicken with basmati (tested)", base: 4, protein: "~40 g",
    time: "45 minutes + 20 minutes marinating",
    intro: "Cut the sauce with water. Serve over half rice or cauliflower rice.",
    groups: [
      { title: "Chicken", items: [
        { q: 2, u: "lb", i: "Boneless chicken thighs, in even 1½-inch pieces" },
        { q: 4, u: "tbsp", i: "Kikkoman teriyaki, for the marinade" },
        { q: 6, u: "tbsp", i: "Kikkoman teriyaki, for the glaze" },
        { q: 4, u: "tbsp", i: "Water, for the glaze" },
        { q: 2, u: "tbsp", i: "Oil" },
        { q: 1, u: "tsp", i: "Cornstarch, for the glaze (optional)" },
        { q: 2, u: "tsp", i: "Honey, for the glaze (optional)" },
        { q: 1, u: "head", i: "Broccoli, in small florets (optional)" }
      ]},
      { title: "Basmati", items: [
        { q: 2, u: "cup", i: "Basmati rice, dry" },
        { q: 3, u: "cup", i: "Water" },
        { q: 0.5, u: "tsp", i: "Salt" }
      ]}
    ],
    steps: [
      ["Marinate", "Pat the chicken dry, toss with the marinade teriyaki, cover and refrigerate 20 minutes to 2 hours. Not overnight: the salty sauce makes it spongy."],
      ["Mix the glaze", "Teriyaki and water, plus cornstarch and honey if using. Add no extra salt."],
      ["Start the rice", "Rinse the rice 3–4 times in cold water. Add the water and salt, boil uncovered, then cover and cook on low 15 minutes. Rest 10 minutes off the heat, lid on, then fluff."],
      ["Sear in batches", "Blot the chicken. Heat a stainless pan until a drop of water rolls around in a ball, add oil, and lay in about a pound at a time with space between pieces. On medium, cook 3–4 minutes a side without moving it, until golden and it releases. Repeat."],
      ["Broccoli (optional)", "Add it to the empty pan with 2 tbsp water, cover and steam 3 minutes until bright green."],
      ["Glaze", "Return all the chicken, turn the heat to low, let the pan cool 30 seconds, then pour in the glaze. Toss 1–2 minutes until glossy and take it off as soon as it turns sticky. Thickest piece: 165°F (74°C)."],
      ["Cool the rice fast", "Spread leftover rice on a tray and refrigerate within an hour."]
    ]
  },
  {
    id: "cacciatore", cat: "Chicken", name: "Chicken cacciatore", base: 4, protein: "~40 g",
    time: "About 50 minutes",
    intro: "Tomato, peppers and mushrooms. Over zucchini noodles or with a salad.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Boneless chicken thighs" },
      { q: 1, u: "tbsp", i: "Oil" },
      { q: 1, u: "", i: "Onion, sliced" },
      { q: 1, u: "", i: "Bell pepper, sliced" },
      { q: 8, u: "oz", i: "Mushrooms, sliced" },
      { q: 3, u: "clove", i: "Garlic" },
      { q: 1, u: "can", i: "Crushed tomatoes, 28 oz" },
      { q: 0.5, u: "cup", i: "Chicken broth" },
      { q: 1, u: "tsp", i: "Oregano" },
      { q: 0.5, u: "tsp", i: "Chilli flakes" },
      { q: 1.5, u: "tsp", i: "Salt (more to taste)" },
      { q: 0.5, u: "tsp", i: "Black pepper" },
      { t: "A handful", i: "Fresh basil or parsley" }
    ]}],
    steps: [
      ["Sear the chicken", "Pat dry and season with a third of the salt and the pepper. Preheat a large pan over medium-high, add the oil and sear 4–5 minutes until golden and it releases, flip for 3 more, and set aside."],
      ["Vegetables", "Brown the mushrooms 4 minutes without stirring much, then the onion and pepper for 5 minutes. Add the garlic for 1 minute."],
      ["Deglaze", "Pour in the broth and scrape up every brown bit. Add the tomatoes, oregano, chilli flakes and the rest of the salt; return the chicken and juices."],
      ["Simmer", "Cover and simmer on low 25 minutes, to at least 165°F (74°C). Taste, adjust and finish with basil or parsley."]
    ]
  },
  {
    id: "white-chicken-chili", cat: "Chicken", name: "White chicken chili", base: 4, protein: "~45 g",
    time: "About 45 minutes",
    intro: "Green chiles, cumin and white beans, finished with cream cheese and lime.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Chicken thighs" },
      { q: 1, u: "tbsp", i: "Oil" },
      { q: 1, u: "", i: "Onion, diced" },
      { q: 3, u: "clove", i: "Garlic" },
      { q: 2, u: "can", i: "Diced green chiles, 4 oz" },
      { q: 2, u: "tsp", i: "Cumin" },
      { q: 1, u: "tsp", i: "Oregano" },
      { q: 2, u: "can", i: "White beans, drained" },
      { q: 3, u: "cup", i: "Chicken broth" },
      { q: 4, u: "oz", i: "Cream cheese" },
      { q: 1, u: "", i: "Lime" },
      { q: 1, u: "tsp", i: "Salt (more to taste)" }
    ]}],
    steps: [
      ["Aromatics", "Heat the oil over medium and soften the onion 5 minutes. Add the garlic, cumin and oregano for 1 minute."],
      ["Simmer", "Add the whole thighs, broth, chiles, beans and salt. Boil, then cover and simmer gently 25 minutes, to 165°F (74°C)."],
      ["Shred and thicken", "Shred the chicken. Mash about a cup of beans against the side of the pot to thicken."],
      ["Finish", "Return the chicken, heat on low, and stir in cubed cream cheese until smooth. Off the heat, squeeze in the lime, taste and add salt."]
    ]
  },
  {
    id: "salsa-verde", cat: "Chicken", name: "Salsa verde shredded chicken", base: 4, protein: "~50 g",
    time: "About 45 minutes",
    intro: "Bowls, lettuce wraps or with eggs. Hard to get wrong.",
    groups: [{ items: [
      { q: 2.5, u: "lb", i: "Chicken thighs" },
      { q: 1, u: "jar", i: "Salsa verde, 16 oz" },
      { q: 0.5, u: "", i: "Onion, sliced" },
      { q: 1, u: "tsp", i: "Cumin" },
      { q: 0.5, u: "tsp", i: "Salt (more to taste)" }
    ]}],
    steps: [
      ["Simmer", "Put everything in a pot, bring to a simmer over medium, then cover and cook on low 30–35 minutes, scraping the bottom once or twice."],
      ["Shred", "When the chicken reaches about 175°F (79°C) and pulls apart easily, shred it in the pot."],
      ["Reduce", "Simmer uncovered 5 minutes so the sauce clings. Taste before salting — jarred salsa is salty."]
    ]
  },
  {
    id: "tuscan-chicken", cat: "Chicken", name: "Creamy Tuscan chicken", base: 4, protein: "~45 g",
    time: "About 30 minutes",
    intro: "Cream, parmesan, spinach and sun-dried tomatoes; the fat keeps you full.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Boneless chicken thighs" },
      { q: 1, u: "tsp", i: "Paprika" },
      { q: 1, u: "tsp", i: "Salt (more to taste)" },
      { q: 0.5, u: "tsp", i: "Black pepper" },
      { q: 1, u: "tbsp", i: "Oil" },
      { q: 2, u: "tbsp", i: "Butter" },
      { q: 3, u: "clove", i: "Garlic" },
      { q: 0.5, u: "cup", i: "Sun-dried tomatoes, chopped" },
      { q: 1, u: "cup", i: "Heavy cream" },
      { q: 0.5, u: "cup", i: "Chicken broth" },
      { q: 1, u: "tsp", i: "Italian seasoning" },
      { q: 0.5, u: "cup", i: "Parmesan, grated" },
      { q: 2, u: "big handful", i: "Spinach" }
    ]}],
    steps: [
      ["Sear", "Pat dry and season with paprika, salt and pepper. Preheat a large pan over medium-high, add the oil and sear 5 minutes until golden, flip and cook 4–5 more, to 165°F (74°C). Set aside."],
      ["Garlic and tomatoes", "Lower to medium-low and let the pan cool a minute. Melt the butter and cook the garlic and sun-dried tomatoes 1 minute."],
      ["Sauce", "Pour in the broth and scrape up the brown bits. Add the cream and seasoning and simmer gently 3–4 minutes, until it coats a spoon."],
      ["Finish", "On low, stir in the parmesan a handful at a time, then the spinach until wilted. Return the chicken and juices and taste for salt."]
    ]
  },
  {
    id: "tikka-masala", cat: "Chicken", name: "Chicken tikka masala", base: 4, protein: "~40 g",
    time: "50 minutes + marinating",
    intro: "Grill the marinated chicken for char, then simmer it in a spiced tomato-cream sauce. Serve with basmati (see the teriyaki recipe).",
    groups: [
      { title: "Marinade", items: [
        { q: 2, u: "lb", i: "Boneless chicken thighs, in chunks" },
        { q: 0.5, u: "cup", i: "Greek yogurt" },
        { q: 3, u: "clove", i: "Garlic, grated" },
        { q: 1, u: "tbsp", i: "Ginger, grated" },
        { q: 1, u: "tsp", i: "Garam masala" },
        { q: 1, u: "tsp", i: "Cumin" },
        { q: 1, u: "tsp", i: "Chilli powder" },
        { q: 0.5, u: "", i: "Lemon, juiced" },
        { q: 1, u: "tsp", i: "Salt" }
      ]},
      { title: "Sauce", items: [
        { q: 2, u: "tbsp", i: "Butter" },
        { q: 1, u: "", i: "Onion, diced" },
        { q: 2, u: "clove", i: "Garlic" },
        { q: 1, u: "", i: "Green chilli" },
        { q: 2, u: "tsp", i: "Garam masala" },
        { q: 1, u: "tsp", i: "Cumin" },
        { q: 1, u: "tsp", i: "Paprika" },
        { q: 0.5, u: "tsp", i: "Chilli powder (more for spicier)" },
        { q: 1, u: "can", i: "Tomato sauce, 15 oz" },
        { q: 0.5, u: "cup", i: "Heavy cream" },
        { t: "To taste", i: "Salt" },
        { t: "A handful", i: "Cilantro" }
      ]}
    ],
    steps: [
      ["Marinate", "Coat the chicken and refrigerate 30 minutes to 2 hours."],
      ["Char", "Shake off excess. Grill on the OptiGrill (poultry, 5–7 minutes) or sear in a preheated pan in batches until charred at the edges. It finishes in the sauce."],
      ["Onion base", "On medium, melt the butter and cook the onion 8–10 minutes until soft and golden. Add the garlic, chilli and spices for 1 minute."],
      ["Simmer", "Add the tomato sauce, scrape up the brown bits, and simmer partly covered 10 minutes. Add the chicken and simmer 10 more, to 165°F (74°C)."],
      ["Finish", "On low, stir in the cream, taste for salt and finish with cilantro."]
    ]
  },
  {
    id: "chicken-soup", cat: "Chicken", name: "Chicken and vegetable soup", base: 4, protein: "~40 g",
    time: "About 45 minutes",
    intro: "Carrot, celery and zucchini. Good for light dinners.",
    groups: [{ items: [
      { q: 2, u: "lb", i: "Chicken thighs" },
      { q: 1, u: "", i: "Onion, chopped" },
      { q: 3, u: "", i: "Carrots, chopped" },
      { q: 3, u: "stalk", i: "Celery, chopped" },
      { q: 2, u: "", i: "Zucchini, diced" },
      { q: 3, u: "clove", i: "Garlic" },
      { q: 8, u: "cup", i: "Chicken broth" },
      { q: 1, u: "tbsp", i: "Oil" },
      { q: 1, u: "tsp", i: "Thyme" },
      { q: 1, u: "", i: "Bay leaf" },
      { q: 0.5, u: "", i: "Lemon" },
      { t: "To taste", i: "Salt and black pepper" }
    ]}],
    steps: [
      ["Soften", "Heat the oil over medium and cook the onion, carrot and celery 5–7 minutes until soft, then the garlic 1 minute."],
      ["Gentle simmer", "Add the broth, whole thighs, thyme and bay leaf. Bring just to a simmer, skim the foam, and keep at a gentle bubble 25 minutes."],
      ["Shred", "Lift out the chicken, check it's 165°F (74°C), shred it and return it. Add the zucchini for 5 minutes."],
      ["Finish", "Remove the bay leaf. Squeeze in the lemon, then taste before salting."]
    ]
  },
  {
    id: "karahi", cat: "Chicken", name: "Chicken karahi", base: 2, protein: "~43 g",
    time: "About 35 minutes",
    intro: "Pakistani-style, tomato-based, no onion. Use your widest pan so the sauce reduces fast.",
    groups: [
      { items: [
        { q: 1, u: "lb", i: "Boneless chicken thighs, in 1½-inch pieces" },
        { q: 3, u: "tbsp", i: "Oil or ghee" },
        { q: 1, u: "tbsp", i: "Ginger paste (or 1 inch fresh ginger, grated, per tbsp)" },
        { q: 1, u: "tbsp", i: "Garlic paste (or 4 garlic cloves, grated, per tbsp)" },
        { q: 4, u: "", i: "Roma tomatoes, chopped" },
        { q: 2, hi: 3, u: "", i: "Green chilies (serrano), slit lengthwise" },
        { q: 1, u: "tsp", i: "Salt" },
        { q: 1, u: "tsp", i: "Red chili powder (or half cayenne, half paprika)" },
        { q: 0.5, u: "tsp", i: "Turmeric" },
        { q: 1, u: "tsp", i: "Ground coriander" },
        { q: 1, u: "tsp", i: "Cumin (crushed seeds if you have them)" },
        { q: 0.5, u: "tsp", i: "Coarse black pepper" },
        { q: 0.5, u: "tsp", i: "Garam masala" },
        { q: 2, u: "tbsp", i: "Plain yogurt (optional)" }
      ]},
      { title: "To finish", items: [
        { q: 1, u: "inch", i: "Ginger, in thin matchsticks" },
        { t: "A handful", i: "Cilantro" },
        { t: "A squeeze", i: "Lemon" },
        { q: 0.5, u: "tsp", i: "Kasuri methi, dried fenugreek leaves (optional)" }
      ]}
    ],
    steps: [
      ["Sear the chicken", "Heat the oil in a wide pan over medium-high until it shimmers. Add the chicken in one layer (in batches if needed) and leave it 3–4 minutes until golden and it releases. Flip and cook 2 more."],
      ["Ginger and garlic", "Stir in the pastes for 30–60 seconds, until the raw smell turns sweet. Keep it moving — garlic paste burns fast."],
      ["Soften the tomatoes", "Add the tomatoes, green chilies and salt. Cover and cook on medium 5–7 minutes until they collapse, then mash them."],
      ["Bhuna", "Uncover, add the powdered spices and cook on medium-high, stirring and scraping, 8–10 minutes, until the sauce clings and the oil separates and shines at the edges. Add a splash of water if it sticks."],
      ["Yogurt (optional)", "Lower the heat, stir in the yogurt and cook 2 minutes. Chicken: 165°F (74°C)."],
      ["Finish", "Off the heat, stir in the garam masala and crushed kasuri methi. Top with ginger, cilantro and lemon."]
    ],
    tip: "Don't stop the bhuna early: if the oil hasn't separated, the sauce tastes sour and raw."
  }
];
