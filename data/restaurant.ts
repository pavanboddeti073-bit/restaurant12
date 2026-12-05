export type MenuCategory =
  | "Starters"
  | "Main Course"
  | "Biryani"
  | "Indian Breads"
  | "Desserts"
  | "Beverages"

export type DietaryType = "veg" | "non-veg"

export type MenuItem = {
  id: string
  name: string
  subtitle: string
  category: MenuCategory
  price: number
  description: string
  image: string
  dietary: DietaryType
  spice: "Mild" | "Medium" | "Signature"
  prepTime: string
  isSignature?: boolean
  ingredients: string[]
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Starters",
  "Main Course",
  "Biryani",
  "Indian Breads",
  "Desserts",
  "Beverages",
]

export const RESTAURANT_INFO = {
  name: "Zafraan & Ember",
  tagline: "Royal Indian Gastronomy & Wood-Fired Kitchen",
  established: "Est. 2019 · Jubilee Hills",
  phone: "+91 40 6682 4590",
  email: "concierge@zafraanember.in",
  address: "Plot 45, Road No. 45, Jubilee Hills, Hyderabad, Telangana 500033",
  hours: "Tue – Sun · 12:00 PM – 11:30 PM",
  deliveryPromise: "35–45 mins · Thermal Brass Packaging",
  gstRate: 0.05,
  packagingFee: 45,
}

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "st-1",
    name: "Zafrani Paneer Tikka",
    subtitle: "Charred Cottage Cheese & Kashmiri Saffron",
    category: "Starters",
    price: 495,
    description:
      "Hand-pressed malai paneer marinated in Kashmiri saffron, hung curd, and roasted yellow chilli, blistered over white-oak embers.",
    image: "/dishes/starter.jpg",
    dietary: "veg",
    spice: "Medium",
    prepTime: "18 mins",
    isSignature: true,
    ingredients: ["Malai Paneer", "Kashmiri Saffron", "Hung Curd", "Mint Chutney"],
  },
  {
    id: "st-2",
    name: "Kakori Lamb Seekh",
    subtitle: "Melt-in-Mouth Awadhi Minced Skewers",
    category: "Starters",
    price: 685,
    description:
      "Finely ground lamb infused with green papaya, rose water, and roasted chana, smoked with cloves and served on saffron warqi paratha.",
    image: "/dishes/starter.jpg",
    dietary: "non-veg",
    spice: "Medium",
    prepTime: "22 mins",
    isSignature: true,
    ingredients: ["Lamb Tenderloin", "Rose Water", "Clove Smoke", "Warqi Base"],
  },
  {
    id: "st-3",
    name: "Truffle Mushroom Galouti",
    subtitle: "Slow-Seared Wild Morel & Black Truffle",
    category: "Starters",
    price: 540,
    description:
      "Velvety patties of portobello and Kashmiri gucchi mushrooms finished with black truffle oil on crisp ulte tawe ka paratha.",
    image: "/dishes/starter.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "20 mins",
    ingredients: ["Gucchi Morels", "Black Truffle", "Cardamom", "Crispy Shallots"],
  },
  {
    id: "st-4",
    name: "Tandoori Malabar Prawns",
    subtitle: "Carom Seed & Tellicherry Peppercorn",
    category: "Starters",
    price: 845,
    description:
      "Jumbo tiger prawns glazed in roasted garlic, ajwain, and kokum butter, charred in the clay tandoor with charred lime.",
    image: "/dishes/starter.jpg",
    dietary: "non-veg",
    spice: "Signature",
    prepTime: "20 mins",
    ingredients: ["Tiger Prawns", "Ajwain", "Kokum Butter", "Tellicherry Pepper"],
  },

  // Main Course
  {
    id: "mc-1",
    name: "Old Delhi Murgh Makhani",
    subtitle: "24-Hour Simmered Heirloom Tomato Velvet",
    category: "Main Course",
    price: 760,
    description:
      "Charcoal-roasted chicken tikka folded into a silky San Marzano & desi tomato makhani gravy, finished with cultured butter and kasuri methi.",
    image: "/dishes/main-course.jpg",
    dietary: "non-veg",
    spice: "Mild",
    prepTime: "25 mins",
    isSignature: true,
    ingredients: ["Tandoori Chicken", "Heirloom Tomato", "Cultured Butter", "Kasuri Methi"],
  },
  {
    id: "mc-2",
    name: "Dal Zafraan (24-Hour)",
    subtitle: "Slow-Cooked Black Urad Over Dying Embers",
    category: "Main Course",
    price: 590,
    description:
      "Whole black lentils simmered overnight atop glowing charcoal with ginger juliennes, white butter, and a touch of smoked cream.",
    image: "/dishes/main-course.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "15 mins",
    isSignature: true,
    ingredients: ["Black Urad", "White Butter", "Ginger", "Charcoal Smoke"],
  },
  {
    id: "mc-3",
    name: "Nalli Nihari Khas",
    subtitle: "Braised Lamb Shanks & Bone Marrow Jus",
    category: "Main Course",
    price: 945,
    description:
      "Six-hour slow-braised lamb shanks in a fragrant potli masala of long pepper, star anise, and saffron, garnished with golden shallots.",
    image: "/dishes/main-course.jpg",
    dietary: "non-veg",
    spice: "Signature",
    prepTime: "25 mins",
    ingredients: ["Lamb Shank", "Potli Masala", "Star Anise", "Golden Shallots"],
  },
  {
    id: "mc-4",
    name: "Paneer Lababdar Royale",
    subtitle: "Cashew-Saffron Reduction & Charred Peppers",
    category: "Main Course",
    price: 625,
    description:
      "Artisanal cottage cheese simmered in a rich roasted-cashew and onion-tomato reduction with green cardamom and fresh coriander.",
    image: "/dishes/main-course.jpg",
    dietary: "veg",
    spice: "Medium",
    prepTime: "20 mins",
    ingredients: ["Paneer", "Roasted Cashew", "Green Cardamom", "Saffron"],
  },

  // Biryani
  {
    id: "br-1",
    name: "Hyderabadi Gosht Dum Biryani",
    subtitle: "Aged Basmati, Saffron & Sealed Clay Handi",
    category: "Biryani",
    price: 895,
    description:
      "Tender marinated Deccani lamb layered with extra-long aged basmati rice, caramelized birista, mint, and saffron milk, sealed with dough and slow-steamed.",
    image: "/dishes/biryani.jpg",
    dietary: "non-veg",
    spice: "Signature",
    prepTime: "30 mins",
    isSignature: true,
    ingredients: ["Aged Basmati", "Deccani Lamb", "Saffron Milk", "Mirchi Ka Salan"],
  },
  {
    id: "br-2",
    name: "Awadhi Murgh Dum Biryani",
    subtitle: "Kewra-Infused Rice & Delicate Bone-In Chicken",
    category: "Biryani",
    price: 785,
    description:
      "Fragrant Lucknowi-style dum biryani perfumed with kewra water, mace, and nutmeg, served alongside roasted garlic burhani raita.",
    image: "/dishes/biryani.jpg",
    dietary: "non-veg",
    spice: "Medium",
    prepTime: "28 mins",
    ingredients: ["Basmati Rice", "Kewra Water", "Mace & Nutmeg", "Burhani Raita"],
  },
  {
    id: "br-3",
    name: "Subz & Jackfruit Dum Biryani",
    subtitle: "Tender Kathal, Morels & Rose-Petal Rice",
    category: "Biryani",
    price: 675,
    description:
      "Young jackfruit and seasonal root vegetables slow-cooked with saffron basmati, fried cashews, and dried rose petals in a sealed handi.",
    image: "/dishes/biryani.jpg",
    dietary: "veg",
    spice: "Medium",
    prepTime: "25 mins",
    ingredients: ["Young Jackfruit", "Saffron Rice", "Rose Petals", "Burhani Raita"],
  },

  // Indian Breads
  {
    id: "ib-1",
    name: "Black Truffle & Garlic Naan",
    subtitle: "Blistered Clay-Oven Sourdough Flatbread",
    category: "Indian Breads",
    price: 195,
    description:
      "48-hour fermented dough stretched by hand, baked in our charcoal tandoor, and brushed with roasted garlic and black truffle butter.",
    image: "/dishes/breads.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "10 mins",
    isSignature: true,
    ingredients: ["Sourdough", "Roasted Garlic", "Truffle Butter", "Sea Salt"],
  },
  {
    id: "ib-2",
    name: "Chur Chur Laccha Paratha",
    subtitle: "Multi-Layered Flaky Whole Wheat Crisp",
    category: "Indian Breads",
    price: 145,
    description:
      "Hand-pleated whole wheat dough brushed with clarified A2 cow ghee, baked crisp and crushed gently to release flaky layers.",
    image: "/dishes/breads.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "12 mins",
    ingredients: ["Whole Wheat", "A2 Cow Ghee", "Ajwain", "Flaky Salt"],
  },
  {
    id: "ib-3",
    name: "Kandhari Cheese Kulcha",
    subtitle: "Stuffed Aged Cheddar, Pomegranate & Chilli",
    category: "Indian Breads",
    price: 225,
    description:
      "Pillow-soft tandoori kulcha stuffed with aged cheddar, green chilli, and crushed anardana seeds, finished with cultured butter.",
    image: "/dishes/breads.jpg",
    dietary: "veg",
    spice: "Medium",
    prepTime: "12 mins",
    ingredients: ["Aged Cheddar", "Anardana", "Green Chilli", "Cultured Butter"],
  },
  {
    id: "ib-4",
    name: "Zafrani Sheermal",
    subtitle: "Sweet Saffron-Brushed Royal Flatbread",
    category: "Indian Breads",
    price: 185,
    description:
      "Traditional Awadhi leavened bread enriched with warm milk, cardamom, and saffron threads—the classic companion to Nihari and Kebabs.",
    image: "/dishes/breads.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "12 mins",
    ingredients: ["Saffron Milk", "Green Cardamom", "Ghee", "Sesame"],
  },

  // Desserts
  {
    id: "ds-1",
    name: "Gold-Leaf Gulab Jamun",
    subtitle: "Warm Khoya Dumplings & Pistachio Rabri",
    category: "Desserts",
    price: 365,
    description:
      "Melt-in-mouth reduced-milk dumplings steeped in cardamom-rose syrup, served over chilled saffron rabri with 24k edible gold leaf.",
    image: "/dishes/dessert.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "10 mins",
    isSignature: true,
    ingredients: ["Khoya", "Rose Syrup", "Saffron Rabri", "24k Gold Leaf"],
  },
  {
    id: "ds-2",
    name: "Kesar Pista Rasmalai",
    subtitle: "Poached Chhena Discs in Saffron Milk",
    category: "Desserts",
    price: 345,
    description:
      "Feather-light cottage cheese medallions soaked overnight in chilled Pampore saffron cream and topped with slivered Iranian pistachios.",
    image: "/dishes/dessert.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "8 mins",
    ingredients: ["Fresh Chhena", "Pampore Saffron", "Iranian Pistachio", "Cardamom"],
  },
  {
    id: "ds-3",
    name: "Shahi Tukda Mille-Feuille",
    subtitle: "Ghee-Toasted Brioche & Clotted Cream",
    category: "Desserts",
    price: 410,
    description:
      "Crisp saffron-soaked brioche layered with cardamom malai mousse, roasted almonds, and dried Damascus rose petals.",
    image: "/dishes/dessert.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "12 mins",
    ingredients: ["Artisan Brioche", "Malai Mousse", "Roasted Almonds", "Rose Petals"],
  },

  // Beverages
  {
    id: "bv-1",
    name: "Alphonso Saffron Lassi",
    subtitle: "Ratnagiri Mango & Cultured Clay-Pot Curd",
    category: "Beverages",
    price: 275,
    description:
      "Velvety hand-churned matka curd blended with Alphonso mango pulp, Pampore saffron strands, and crushed green cardamom.",
    image: "/dishes/beverage.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "6 mins",
    isSignature: true,
    ingredients: ["Alphonso Mango", "Matka Curd", "Saffron", "Cardamom"],
  },
  {
    id: "bv-2",
    name: "Smoked Rose & Kokum Sharbat",
    subtitle: "Botanical Cooler with Gondhoraj Lime",
    category: "Beverages",
    price: 245,
    description:
      "House-distilled Damascus rose cordial shaken with Konkan kokum reduction, sparkling water, and aromatic Gondhoraj zest.",
    image: "/dishes/beverage.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "5 mins",
    ingredients: ["Damascus Rose", "Konkan Kokum", "Gondhoraj Lime", "Sparkling Water"],
  },
  {
    id: "bv-3",
    name: "Royal Kashmiri Kahwa",
    subtitle: "Saffron Green Tea, Cinnamon & Almond Slivers",
    category: "Beverages",
    price: 225,
    description:
      "Slow-brewed green tea infused with whole green cardamom, Ceylon cinnamon, saffron threads, and toasted Kashmiri almonds.",
    image: "/dishes/beverage.jpg",
    dietary: "veg",
    spice: "Mild",
    prepTime: "8 mins",
    ingredients: ["Green Tea", "Saffron", "Ceylon Cinnamon", "Toasted Almonds"],
  },
]
