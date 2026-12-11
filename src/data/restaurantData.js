export const IMAGES = {
  heroDining:
    'https://images.unsplash.com/photo-1709548145082-04d0cde481d4?auto=format&fit=crop&w=1800&q=85',
  chefFlames:
    'https://images.unsplash.com/photo-1654922207993-2952fec328ae?auto=format&fit=crop&w=1400&q=85',
  grillFire:
    'https://images.unsplash.com/photo-1774946480409-645ab291d541?auto=format&fit=crop&w=1400&q=85',
  gourmetPlate:
    'https://images.unsplash.com/photo-1673830185894-9030c9e7eba9?auto=format&fit=crop&w=1200&q=85',
  mushroomRisotto:
    'https://images.unsplash.com/photo-1572424075298-e17403e6f3bf?auto=format&fit=crop&w=1200&q=85',
  vegPastaPlate:
    'https://images.unsplash.com/photo-1791409287886-15a1076136aa?auto=format&fit=crop&w=1200&q=85',
  vegBowl:
    'https://images.unsplash.com/photo-1509401867-6a8e89483fdb?auto=format&fit=crop&w=1200&q=85',
  chocolateDessert:
    'https://images.unsplash.com/photo-1793735559480-db19c5bec24c?auto=format&fit=crop&w=1200&q=85',
  smokedCocktail:
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85',
  candleTable:
    'https://images.unsplash.com/photo-1646473315764-c6cd47fe74c3?auto=format&fit=crop&w=1400&q=85',
  candleAmbience:
    'https://images.unsplash.com/photo-1666600638841-4fe4a01ae260?auto=format&fit=crop&w=1400&q=85',
  appetizerPlate:
    'https://images.unsplash.com/photo-1673108852141-e8c3c22a4a22?auto=format&fit=crop&w=900&q=85',
  artisanBread:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  spicedCurry:
    'https://images.unsplash.com/photo-1675727579542-ad785e1cee41?auto=format&fit=crop&w=900&q=85',
  spicedBiryani:
    'https://images.unsplash.com/photo-1694141252774-c937d97641da?auto=format&fit=crop&w=900&q=85',
  indianSpread:
    'https://images.unsplash.com/photo-1694141253763-209b4c8f8ace?auto=format&fit=crop&w=900&q=85',
  darkPastry:
    'https://images.unsplash.com/photo-1623659194932-2029be969235?auto=format&fit=crop&w=900&q=85',
  negroniGlass:
    'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=900&q=85',
  botanicalHighball:
    'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=85',
  darkElixir:
    'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=900&q=85'
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' }
];

export const STORY_STATS = [
  { value: 850, suffix: '°F', label: 'White-Oak & Tamarind Hearth' },
  { value: 14, suffix: '', label: 'Heirloom Single-Origin Spices' },
  { value: 9, suffix: '-Course', label: 'Seasonal Fire Tasting Menu' }
];

export const SIGNATURE_DISHES = [
  {
    id: 'sig-paneer',
    name: 'Charred Kashmir Morel & Paneer',
    category: 'Open Hearth',
    price: '₹1,850',
    tag: 'Signature Veg',
    description:
      '48-hour black cardamom & smoked chili marinated artisanal paneer and wild morels, seared over white-oak embers with saffron jus.',
    image: IMAGES.spicedCurry,
    alt: 'Wood-fired spiced artisanal paneer and wild morels in rich saffron reduction'
  },
  {
    id: 'sig-risotto',
    name: 'Truffled Forest Mushroom Risotto',
    category: 'Hearth Grain',
    price: '₹1,650',
    tag: 'Chef’s Pick',
    description:
      'Wood-roasted chanterelles and porcini folded into aged Carnaroli rice with black garlic emulsion, crispy sage, and aged parmesan.',
    image: IMAGES.mushroomRisotto,
    alt: 'Creamy forest mushroom risotto garnished with herbs and aged cheese'
  },
  {
    id: 'sig-burrata',
    name: 'Heirloom Fig & Smoked Burrata',
    category: 'Artisanal',
    price: '₹1,450',
    tag: 'Vegetarian',
    description:
      'Hay-smoked artisanal burrata paired with hearth-blistered figs, aged pomegranate reduction, and toasted pistachio dukkah.',
    image: IMAGES.gourmetPlate,
    alt: 'Artisanal plated starter with delicate microgreens and roasted glaze'
  },
  {
    id: 'sig-cauliflower',
    name: 'Tandoor-Kissed Saffron Cauliflower',
    category: 'Tasting Highlight',
    price: '₹1,550',
    tag: 'Plant-Forward',
    description:
      'Whole charred heirloom cauliflower heart roasted in glowing charcoal clay, served in smoked malai-saffron bisque with charred lime.',
    image: IMAGES.appetizerPlate,
    alt: 'Roasted cauliflower centerpiece in warm saffron bisque with herb garnishes'
  }
];

export const MENU_CATEGORIES = [
  {
    id: 'starters',
    label: 'Starters',
    note: 'Small plant-forward plates kissed by ember & smoke',
    previewImage: IMAGES.gourmetPlate
  },
  {
    id: 'mains',
    label: 'Main Course',
    note: 'Heirloom vegetarian classics slow-roasted over hardwood',
    previewImage: IMAGES.spicedBiryani
  },
  {
    id: 'desserts',
    label: 'Desserts',
    note: 'Burnt sugars, dark cacao & warm spice',
    previewImage: IMAGES.chocolateDessert
  },
  {
    id: 'beverages',
    label: 'Beverages',
    note: 'Smoked botanical elixirs & zero-proof infusions',
    previewImage: IMAGES.smokedCocktail
  }
];

export const MENU_ITEMS = {
  starters: [
    {
      name: 'Smoked Burrata & Hearth Figs',
      price: '₹1,450',
      diet: 'Veg',
      heat: 'Mild',
      image: IMAGES.gourmetPlate,
      alt: 'Smoked burrata plated with roasted figs, microgreens, and glaze',
      description:
        'Hay-smoked burrata, wood-roasted figs, wildflower honey vinegar, toasted pistachio dukkah, and blistered sourdough.'
    },
    {
      name: 'Ember-Seared King Oyster Medallions',
      price: '₹1,350',
      diet: 'Vegan',
      heat: 'Medium',
      image: IMAGES.mushroomRisotto,
      alt: 'Caramelized king oyster mushroom medallions with black garlic and herb oil',
      description:
        'Charcoal-seared king oyster mushrooms on aged black garlic emulsion, crisp Tellicherry curry leaves, and charred cauliflower velvet.'
    },
    {
      name: 'Charred Sweet Corn & Tamarind Brioche',
      price: '₹1,180',
      diet: 'Veg',
      heat: 'Medium',
      image: IMAGES.artisanBread,
      alt: 'Ember-toasted brioche topped with roasted baby corn and tamarind glaze',
      description:
        'Smoked sweet corn ribs and whipped aged cheddar mousse glazed with tamarind-jaggery reduction over hearth-toasted brioche.'
    },
    {
      name: 'Ash-Baked Heirloom Beetroot Tartare',
      price: '₹1,150',
      diet: 'Vegan',
      heat: 'Mild',
      image: IMAGES.appetizerPlate,
      alt: 'Plated heirloom beetroot tartare appetizer with crisp garnishes',
      description:
        'Salt-crust baked ruby beets, smoked mustard oil, crisp lotus stem chips, and fermented cashew crema.'
    },
    {
      name: 'Tandoor Smoked Paneer & Black Garlic Glaze',
      price: '₹1,390',
      diet: 'Veg',
      heat: 'Spiced',
      image: IMAGES.vegBowl,
      alt: 'Charred malai paneer glazed with black garlic and toasted spices',
      description:
        'Artisanal cottage cheese seared in clay embers, glazed with aged black garlic, toasted coriander seed, and charred pomelo salad.'
    },
    {
      name: 'Charred Maitake & Truffle Kulcha',
      price: '₹1,250',
      diet: 'Veg',
      heat: 'Mild',
      image: IMAGES.vegPastaPlate,
      alt: 'Blistered hearth-baked artisanal flatbread with wild mushroom filling',
      description:
        'Wood-fired stuffed flatbread with wild maitake mushrooms, aged gruyère, and shaved black truffle butter.'
    }
  ],
  mains: [
    {
      name: 'Charred Kashmir Morel & Paneer Steak',
      price: '₹1,850',
      diet: 'Veg',
      heat: 'Spiced',
      image: IMAGES.spicedCurry,
      alt: 'Wood-fired Kashmir morels and spiced paneer with saffron jus',
      description:
        '48-hour black cardamom marinade, seared over white-oak embers, saffron-peppercorn jus, and smoked celeriac purée.'
    },
    {
      name: 'Tandoor-Roasted Saffron Cauliflower Crown',
      price: '₹1,550',
      diet: 'Veg',
      heat: 'Mild',
      image: IMAGES.appetizerPlate,
      alt: 'Whole roasted heirloom cauliflower in smoked saffron bisque',
      description:
        'Butter-basted heirloom cauliflower heart roasted in charcoal clay, smoked coconut-malai bisque, fennel pollen, and charred lime.'
    },
    {
      name: '24-Hour Coal-Slowed Black Dal',
      price: '₹1,350',
      diet: 'Veg',
      heat: 'Mild',
      image: IMAGES.indianSpread,
      alt: 'Rich coal-slowed black lentil curry in dark ceramic bowl',
      description:
        'Heirloom black lentils simmered overnight atop dying embers with cultured white butter, charred tomato, and fenugreek.'
    },
    {
      name: 'Wood-Roasted Aubergine & Kokum Mille-Feuille',
      price: '₹1,490',
      diet: 'Vegan',
      heat: 'Medium',
      image: IMAGES.vegPastaPlate,
      alt: 'Layered wood-roasted aubergine with dark spiced kokum reduction',
      description:
        'Cashew-wood charred heirloom eggplant layered with spiced kokum glaze, toasted sesame, and smoked sweet potato mille-feuille.'
    },
    {
      name: 'Smoked Jackfruit & Morel Biryani',
      price: '₹1,850',
      diet: 'Veg',
      heat: 'Medium',
      image: IMAGES.spicedBiryani,
      alt: 'Aromatic spiced basmati biryani with roasted herbs and saffron',
      description:
        'Sealed clay-pot aged basmati rice with Kashmiri morels, tender smoked jackfruit, rosewater, and caramelized shallots.'
    },
    {
      name: 'Banana-Leaf Smoked Tofu & Malabar Moilee',
      price: '₹1,590',
      diet: 'Vegan',
      heat: 'Spiced',
      image: IMAGES.mushroomRisotto,
      alt: 'Wood-fired banana-leaf smoked tofu in Malabar coconut spice reduction',
      description:
        'Banana-leaf wrapped pressed silken tofu and hearts of palm in roasted green peppercorn moilee with crispy curry leaf.'
    }
  ],
  desserts: [
    {
      name: 'Smoked 70% Dark Chocolate Tart',
      price: '₹890',
      diet: 'Veg',
      heat: 'Sweet',
      image: IMAGES.chocolateDessert,
      alt: 'Smoked dark chocolate ganache tart plated with artisan garnish',
      description:
        'Idukki single-origin dark chocolate ganache, burnt blood-orange caramel, 24k gold leaf, and toasted cardamom ice cream.'
    },
    {
      name: 'Burnt Basque Saffron Cheesecake',
      price: '₹820',
      diet: 'Veg',
      heat: 'Sweet',
      image: IMAGES.darkPastry,
      alt: 'Caramelized burnt Basque cheesecake on dark moody plate',
      description:
        'Caramelized hearth-baked cheesecake infused with Pampore saffron, poached pistachio pear, and pistachio crumble.'
    },
    {
      name: 'Charred Pineapple & Star Anise Mille-Feuille',
      price: '₹780',
      diet: 'Vegan',
      heat: 'Sweet',
      image: IMAGES.gourmetPlate,
      alt: 'Delicately layered pastry dessert with caramelized fruit',
      description:
        'Rum-flambéed heirloom pineapple, caramelized puff pastry, spiced coconut sorbet, and roasted cacao nibs.'
    },
    {
      name: 'Warm Jaggery & Espresso Sticky Pudding',
      price: '₹790',
      diet: 'Veg',
      heat: 'Sweet',
      image: IMAGES.indianSpread,
      alt: 'Warm spiced pudding dessert in artisanal dark bowl',
      description:
        'Palm jaggery sponge soaked in smoked cold-brew caramel with salted roasted almond gelato.'
    }
  ],
  beverages: [
    {
      name: 'The Ember Old Fashioned',
      price: '₹1,100',
      diet: 'Signature',
      heat: 'Smoked',
      image: IMAGES.smokedCocktail,
      alt: 'Smoked amber old fashioned cocktail over clear ice sphere',
      description:
        'Small-batch bourbon infused with roasted saffron, charred rosemary smoke, burnt demerara, and Seville orange oils.'
    },
    {
      name: 'Oaxacan Chili & Tamarind Negroni',
      price: '₹1,050',
      diet: 'Signature',
      heat: 'Spiced',
      image: IMAGES.negroniGlass,
      alt: 'Deep ruby tamarind chili negroni in crystal rocks glass',
      description:
        'Artisanal botanical spirit, roasted tamarind shrub, smoked ancho chili bitters, and dehydrated blood orange.'
    },
    {
      name: 'Charred Guava & Kokum Highball',
      price: '₹620',
      diet: 'Zero-Proof',
      heat: 'Bright',
      image: IMAGES.botanicalHighball,
      alt: 'Botanical pink guava and kokum zero-proof highball over ice',
      description:
        'Hearth-charred pink guava cordial, coastal kokum essence, black salt mist, and crisp tonic.'
    },
    {
      name: 'Smoked Vetiver & Assam Cold Brew',
      price: '₹580',
      diet: 'Zero-Proof',
      heat: 'Earthy',
      image: IMAGES.darkElixir,
      alt: 'Dark smoked Assam cold brew botanical elixir in coupe glass',
      description:
        '18-hour single-estate Assam cold brew layered with khus root distillate and wild forest honey foam.'
    }
  ]
};

export const STORY_CHAPTERS = [
  {
    step: '01 / IGNITION',
    title: 'Seasoned Hardwood & Living Coal',
    copy: 'Every service begins four hours before sunset. White oak, tamarind, and aged fruitwood are stacked by hand until they collapse into radiant, aromatic coals—infusing every plate with clean, mineral smoke.',
    image: IMAGES.grillFire,
    alt: 'Open flames and glowing embers inside a wood-fired restaurant grill'
  },
  {
    step: '02 / ALCHEMY',
    title: 'Single-Origin Spices Tempered in Fire',
    copy: 'Whole Tellicherry peppercorns, wild black cardamom, and Pampore saffron are toasted dry in cast-iron skillets over open flame, unlocking volatile essential oils lost in conventional kitchens.',
    image: IMAGES.chefFlames,
    alt: 'Chef cooking over open hearth flames in a moody fine-dining kitchen'
  },
  {
    step: '03 / THE TABLE',
    title: 'Unrushed Theatre for the Senses',
    copy: 'Designed as an intimate nocturnal sanctuary in deep charcoal, brushed brass, and muted olive velvet, the dining room places guests inches from the rhythm and warmth of the hearth.',
    image: IMAGES.candleTable,
    alt: 'Intimate candlelit luxury dining room table setting'
  }
];

export const EXPERIENCE_CARDS = [
  {
    number: '01',
    title: 'The Open-Hearth Counter',
    subtitle: '8 Front-Row Chef Seats',
    description:
      'Sit inches from the glowing 850°F brick hearth as our culinary brigade roasts, smokes, and plates a bespoke nine-course fire tasting menu right before you.',
    image: IMAGES.chefFlames,
    alt: 'Chef cooking with open fire flames at the hearth counter'
  },
  {
    number: '02',
    title: 'The Ember Dining Room',
    subtitle: 'Intimate Nocturnal Architecture',
    description:
      'Hand-troweled charcoal plaster, warm olive banquettes, and bespoke stoneware create an unhurried sanctuary illuminated solely by candlelight and hearth glow.',
    image: IMAGES.candleAmbience,
    alt: 'Moody candlelit restaurant interior with warm evening glow'
  },
  {
    number: '03',
    title: 'Botanical Smoke & Cellar',
    subtitle: 'Artisanal Infusions & Pairings',
    description:
      'From saffron-kissed smoked cocktails to rare low-intervention vintages and zero-proof botanical shrubs, every pour echoes the kitchen’s spice pantry.',
    image: IMAGES.smokedCocktail,
    alt: 'Craft smoked amber cocktail in crystal glass at a dimly lit bar'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'The Hearth Dining Room',
    category: 'Interior',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-full',
    image: IMAGES.heroDining,
    alt: 'Moody luxury fine dining restaurant interior at night'
  },
  {
    id: 'gal-2',
    title: 'Charred Morel & Paneer',
    category: 'Signature Veg',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/5]',
    image: IMAGES.spicedCurry,
    alt: 'Wood-fired spiced paneer and wild morels in rich saffron reduction'
  },
  {
    id: 'gal-3',
    title: 'Truffled Forest Risotto',
    category: 'Culinary Craft',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/5]',
    image: IMAGES.mushroomRisotto,
    alt: 'Creamy wild mushroom risotto garnished with herbs and aged cheese'
  },
  {
    id: 'gal-4',
    title: 'Heirloom Beetroot & Fig',
    category: 'Plant-Forward',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/5]',
    image: IMAGES.appetizerPlate,
    alt: 'Caramelized fine dining vegetarian plate with microgreens'
  },
  {
    id: 'gal-5',
    title: 'Smoked Dark Chocolate Tart',
    category: 'Patisserie',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/5]',
    image: IMAGES.chocolateDessert,
    alt: 'Dark chocolate tart plated with artisan garnishes'
  },
  {
    id: 'gal-6',
    title: 'Candlelit Evening Salon',
    category: 'Private Dining',
    span: 'md:col-span-2 md:row-span-1',
    aspect: 'aspect-[16/9]',
    image: IMAGES.candleTable,
    alt: 'Candlelit luxury dining table with crystal stemware'
  },
  {
    id: 'gal-7',
    title: 'Saffron & Smoke Elixir',
    category: 'Mixology',
    span: 'md:col-span-1 md:row-span-1',
    aspect: 'aspect-[4/5]',
    image: IMAGES.smokedCocktail,
    alt: 'Smoked botanical craft cocktail on dark bar top'
  }
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    quote:
      'The aroma of toasted cardamom and white-oak embers greets you before you even sit down. Watching the smoked paneer and morels come off the hearth was pure theatre, and the saffron cauliflower bisque is unforgettable.',
    author: 'Aarav Mehta',
    role: 'Culinary Writer • Fictional Demo Review',
    rating: 5,
    visitType: 'Chef’s Hearth Counter'
  },
  {
    id: 'rev-2',
    quote:
      'Rarely does a dining room balance drama with warmth so effortlessly. The smoked burrata with blistered figs and the Ember Old Fashioned felt crafted for slow, lingering conversation.',
    author: 'Nandini Rao',
    role: 'Architectural Designer • Fictional Demo Review',
    rating: 5,
    visitType: 'Evening Tasting Menu'
  },
  {
    id: 'rev-3',
    quote:
      'From the muted olive velvet banquettes to the 24-hour coal-slowed black dal and smoked chocolate tart, every detail feels intentional, tactile, and deeply rooted in fire.',
    author: 'Vikramaditya Sen',
    role: 'Sommelier & Collector • Fictional Demo Review',
    rating: 5,
    visitType: 'Private Salon Dining'
  }
];

export const DEMO_LOCATION = {
  brand: 'Kalsang Restaurant & Cafe',
  tagline: 'Where Fire Meets Flavour',
  addressLine1: '42 Charcoal Lane, Indiranagar',
  addressLine2: 'Bengaluru, Karnataka 560038 (Fictional Demo Address)',
  phoneDisplay: '+91 80 0000 0142 (Demo)',
  phoneHref: 'tel:+918000000142',
  whatsappNumber: '918000000142',
  email: 'concierge@kalsangcafe.demo',
  hours: [
    { days: 'Tue – Thu', time: '6:00 PM – 11:30 PM (Dinner Only)' },
    { days: 'Fri – Sun', time: '12:30 PM – 3:30 PM & 6:00 PM – 12:30 AM' },
    { days: 'Monday', time: 'Closed (Resting the Hearth)' }
  ]
};
