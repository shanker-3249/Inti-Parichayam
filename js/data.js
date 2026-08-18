/* ==========================================================================
   INTI PARICHAYAM - Master Data Repository
   Official Logo: Baked with Love • Made from Pure Ingredients
   ========================================================================== */

const INTI_DATA = {
  storeName: "INTI PARICHAYAM",
  tagline: "Baked with Love • Made from Pure Ingredients",
  logoImage: "assets/images/inti_logo.jpg",
  phoneNumber: "918498984818",
  whatsappNumber: "918498984818",
  contactPhone: "+91 8498984818",
  instagram: "@IntiParichayam",
  youtube: "@IntiParichayamBakes",
  facebook: "IntiParichayamOfficial",
  freeShippingThreshold: 499,
  defaultDeliveryFee: 50,

  categories: [
    { id: "all", name: "All Products", icon: "✨" },
    { id: "cookies", name: "Homemade Cookies", icon: "🍪", image: "assets/images/choco_burst_cookie.jpg" },
    { id: "chocolates", name: "Handcrafted Chocolates", icon: "🍫", image: "assets/images/artisan_chocolates.jpg" },
    { id: "combos", name: "Gift Boxes & Packs", icon: "🎁", image: "assets/images/combo_box_gift.jpg" }
  ],

  banners: [
    {
      id: 1,
      image: "assets/images/inti_banner_1.jpg",
      title: "Inti Parichayam • Homemade Cookies & Chocolates",
      subtitle: "Bahar dorkevi tinni bor kottinda? Melt-in-your-mouth pure butter cookies & chocolates try cheyandi!",
      linkText: "Shop Bestsellers 🛒",
      categoryLink: "cookies"
    },
    {
      id: 2,
      image: "assets/images/artisan_chocolates.jpg",
      title: "Handcrafted Premium Dark Chocolates",
      subtitle: "Pure cocoa, zero palm oil. Handcrafted truffles & rich chocolate slabs made with maternal care.",
      linkText: "Explore Chocolates 🍫",
      categoryLink: "chocolates"
    },
    {
      id: 3,
      image: "assets/images/hero_cookie_spread.jpg",
      title: "100% Pure Amul Butter & Home Hygiene",
      subtitle: "Na intiki chesinantha hygiene ga, pure butter tho bake chesinavi. Prathi bite lo asaluaina ruchulu!",
      linkText: "Order on WhatsApp 💬",
      categoryLink: "all"
    }
  ],

  products: [
    // COOKIES
    {
      id: "choco-burst",
      sku: "SKU-0018",
      categoryId: "cookies",
      name: "The Ultimate Choco-Burst Cookie",
      weight: "250g Jar",
      mrp: 399,
      salePrice: 199,
      discount: "50% OFF",
      rating: 4.9,
      reviewCount: 142,
      image: "assets/images/choco_burst_cookie.jpg",
      badge: "Bestseller 🔥",
      isBestseller: true,
      description: "Rich cocoa base loaded with melt-in-your-mouth chocolate chips. Handcrafted with 100% pure butter in home kitchen batch.",
      ingredients: ["Pure Amul Butter", "Belgian Dark Choc Chips", "Dutch Cocoa", "Wheat Flour", "Raw Sugar"],
      hygieneNote: "Baked in sanitized home ovens. Zero palm oil, margarine, or artificial preservatives."
    },
    {
      id: "nutty-choco",
      sku: "SKU-0016",
      categoryId: "cookies",
      name: "Nutty Choco-Chunk Cookie",
      weight: "250g Jar",
      mrp: 399,
      salePrice: 219,
      discount: "45% OFF",
      rating: 4.8,
      reviewCount: 98,
      image: "assets/images/nutty_choco_chunk.jpg",
      badge: "Chef's Special 🌟",
      isBestseller: true,
      description: "Roasted almonds and cashew chunks mixed with rich dark chocolate. High crunch, pure buttery aroma in every bite.",
      ingredients: ["Pure Butter", "California Almonds", "Roasted Cashews", "Dark Chocolate Chunks", "Wheat Flour"],
      hygieneNote: "Nuts are slow-roasted in-house for maximum crunch and natural hygiene."
    },
    {
      id: "red-velvet",
      sku: "SKU-0009",
      categoryId: "cookies",
      name: "Red Velvet Cookies (White Choc Chunks)",
      weight: "400g Pack",
      mrp: 399,
      salePrice: 249,
      discount: "38% OFF",
      rating: 5.0,
      reviewCount: 104,
      image: "assets/images/red_velvet_cookie.jpg",
      badge: "Customer Favorite 🌟",
      isBestseller: true,
      description: "Soft-baked vibrant red velvet cookies with a rich cocoa flavor loaded with Belgian white chocolate chunks.",
      ingredients: ["Pure Butter", "White Chocolate Chunks", "Red Cocoa", "Wheat Flour", "Vanilla"],
      hygieneNote: "Freshly prepared on order dispatch. Zero palm oil or artificial preservatives."
    },
    {
      id: "ragi-almond",
      sku: "SKU-0012",
      categoryId: "cookies",
      name: "Guilt-Free Ragi Almond Crunch",
      weight: "250g Jar",
      mrp: 350,
      salePrice: 210,
      discount: "40% OFF",
      rating: 5.0,
      reviewCount: 156,
      image: "assets/images/ragi_almond_crunch.jpg",
      badge: "Zero Maida 🌿",
      isBestseller: true,
      description: "Pure organic ragi, jaggery (bellam), and loaded with sliced almonds. Zero maida! Perfect healthy teatime companion for kids & adults.",
      ingredients: ["Organic Ragi (Finger Millet)", "Pure Desi Jaggery (Bellam)", "Sliced Almonds", "Pure Butter", "Cardamom"],
      hygieneNote: "100% natural organic ragi flour sourced directly from local certified farmers."
    },
    {
      id: "multi-millet",
      sku: "SKU-0015",
      categoryId: "cookies",
      name: "Multi-Millet Oats Cookie",
      weight: "250g Jar",
      mrp: 329,
      salePrice: 199,
      discount: "40% OFF",
      rating: 4.7,
      reviewCount: 64,
      image: "assets/images/multi_millet_oats.jpg",
      badge: "High Fiber 💪",
      isBestseller: false,
      description: "Packed with fiber, oats, and multi-grains for your tea-time energy boost. Low guilt, high crunch!",
      ingredients: ["Rolled Oats", "Jowar & Foxtail Millet", "Flaxseeds", "Pure Butter", "Organic Jaggery"],
      hygieneNote: "Hand-kneaded with whole grains. No added refined sugars."
    },

    // CHOCOLATES
    {
      id: "artisan-chocolates-box",
      sku: "SKU-0050",
      categoryId: "chocolates",
      name: "Handcrafted Dark & Milk Chocolate Truffles",
      weight: "200g Gift Box (12 Truffles)",
      mrp: 599,
      salePrice: 349,
      discount: "41% OFF",
      rating: 5.0,
      reviewCount: 88,
      image: "assets/images/artisan_chocolates.jpg",
      badge: "Pure Cocoa 🍫",
      isBestseller: true,
      description: "Signature handcrafted Belgian dark & milk chocolate truffles dusted with cocoa powder and roasted hazelnut crunch.",
      ingredients: ["Belgian Dark Cocoa", "Milk Chocolate", "Hazelnut Crunch", "Butter", "Vanilla"],
      hygieneNote: "Handmade in small temperature-controlled batches with 100% pure cocoa butter."
    },
    {
      id: "fudgy-brownie",
      sku: "SKU-0030",
      categoryId: "chocolates",
      name: "Fudgy Dark Chocolate Brownies (Pack of 6)",
      weight: "350g Box",
      mrp: 499,
      salePrice: 299,
      discount: "40% OFF",
      rating: 5.0,
      reviewCount: 165,
      image: "assets/images/fudgy_brownie.jpg",
      badge: "Gooey Center 👨‍🍳",
      isBestseller: true,
      description: "Ultra rich, dense dark chocolate brownies with a signature shiny crackly crust and melted chocolate core.",
      ingredients: ["Dark Couverture Chocolate", "Pure Butter", "Dutch Cocoa", "Wheat Flour", "Raw Sugar"],
      hygieneNote: "Baked fresh on order to guarantee maximum moistness."
    },

    // COMBOS
    {
      id: "trio-combo",
      sku: "SKU-0020",
      categoryId: "combos",
      name: "Inti Parichayam Bestseller Trio Box",
      weight: "3 Jars (450g)",
      mrp: 899,
      salePrice: 579,
      discount: "35% OFF",
      rating: 4.9,
      reviewCount: 110,
      image: "assets/images/combo_box_gift.jpg",
      badge: "Free Delivery 🎁",
      isBestseller: true,
      description: "The ultimate tasting hamper! 1 Choco Burst + 1 Ragi Almond + 1 Multi Millet. Save ₹320 + FREE Hyderabad Shipping!",
      ingredients: ["Assorted Premium Ingredients", "Pure Butter", "Organic Jaggery & Belgian Choco"],
      hygieneNote: "Packaged in an eco-friendly luxury gift presentation box."
    },
    {
      id: "choco-duo",
      sku: "SKU-0040",
      categoryId: "combos",
      name: "Cookie & Chocolate Celebration Hamper",
      weight: "1 Cookie Jar + 1 Chocolate Box",
      mrp: 999,
      salePrice: 599,
      discount: "40% OFF",
      rating: 5.0,
      reviewCount: 72,
      image: "assets/images/inti_banner_1.jpg",
      badge: "Luxury Hamper ✨",
      isBestseller: true,
      description: "1x Ultimate Choco-Burst Cookie Jar + 1x Handcrafted Chocolate Truffle Gift Box with custom ribbon.",
      ingredients: ["Belgian Dark Choco", "Roasted Almonds", "Pure Butter", "Dutch Cocoa"],
      hygieneNote: "Sealed in protective gift hampers with custom greeting note on request."
    }
  ],

  reviews: [
    {
      id: 1,
      rating: 5,
      author: "Sravanthi K.",
      location: "Dilsukhnagar, Hyderabad",
      comment: "Asalu open cheyagane pure butter smell vachindi! Inti Parichayam logo looking so authentic. Kids loved the Choco Burst cookies & chocolates!",
      product: "The Ultimate Choco-Burst Cookie",
      date: "2 days ago",
      verified: true
    },
    {
      id: 2,
      rating: 5,
      author: "Karthik R.",
      location: "LB Nagar, Hyderabad",
      comment: "Evening tea ki perfect match. Ragi cookies aithe super crunch unnai and chocolates are pure cocoa bliss.",
      product: "Guilt-Free Ragi Almond Crunch",
      date: "4 days ago",
      verified: true
    },
    {
      id: 3,
      rating: 5,
      author: "Anusha P.",
      location: "Gachibowli, Hyderabad",
      comment: "Zero maida in Ragi cookies gave total peace of mind for my parents. Super fast WhatsApp delivery!",
      product: "Handcrafted Chocolates & Ragi Jars",
      date: "1 week ago",
      verified: true
    },
    {
      id: 4,
      rating: 5,
      author: "Vinay Kumar M.",
      location: "Kukatpally, Hyderabad",
      comment: "Order process on WhatsApp was so simple. Clicked button, sent location, got fresh cookies next morning!",
      product: "Inti Parichayam Trio Box",
      date: "1 week ago",
      verified: true
    }
  ],

  faqs: [
    {
      q: "How long do Inti Parichayam cookies and chocolates stay fresh?",
      a: "Our cookies remain fresh and crunchy for up to 30 days in airtight sealed jars. Handcrafted chocolates stay fresh for 45 days when kept in a cool dry place."
    },
    {
      q: "Are all Inti Parichayam cookies & chocolates 100% eggless?",
      a: "Yes! All our cookies, chocolates, and brownies are 100% eggless, handcrafted with pure butter and vegetarian ingredients in clean home-kitchen conditions."
    },
    {
      q: "How does 1-Click WhatsApp Ordering work?",
      a: "Select your favorite cookie jar or chocolate box on the website and click 'Buy on WhatsApp'. It automatically redirects to our WhatsApp (+91 8498984818) with prefilled order details!"
    },
    {
      q: "What are the delivery charges in Hyderabad?",
      a: "We offer FREE delivery across Hyderabad on all orders above ₹499! For orders below ₹499, a nominal flat delivery charge of ₹50 applies."
    },
    {
      q: "What payment methods are available?",
      a: "We accept UPI (GPay, PhonePe, Paytm, BHIM), Netbanking, Credit/Debit cards, and Cash on Delivery (COD)."
    }
  ],

  localities: [
    "Madhapur",
    "Gachibowli",
    "Kukatpally",
    "Dilsukhnagar",
    "LB Nagar",
    "Secunderabad",
    "Banjara Hills",
    "Jubilee Hills",
    "Kondapur",
    "Miyapur",
    "Ameerpet",
    "Hitec City",
    "Other Hyderabad Locality"
  ]
};
