import bcrypt from "bcryptjs";
import {
  BlogArticle,
  Category,
  Coupon,
  Order,
  Product,
  Review,
  SavedAddress,
  SiteSettings,
  UserProfile,
} from "@/types";

export const SEED_CATEGORIES: Category[] = [
  {
    id: "cat-whey",
    slug: "whey-protein",
    name: "Whey Protein",
    description:
      "Fast-absorbing whey isolate and concentrate formulas for daily protein & muscle recovery.",
    image: "/images/prod-whey.jpg",
  },
  {
    id: "cat-creatine",
    slug: "creatine",
    name: "Creatine",
    description:
      "Pure micronized creatine monohydrate to support strength output and training volume.",
    image: "/images/prod-creatine.jpg",
  },
  {
    id: "cat-mass",
    slug: "mass-gainers",
    name: "Mass Gainers",
    description:
      "Calorie-dense protein and complex carb blends crafted for structured weight gain.",
    image: "/images/prod-mass-gainer.jpg",
  },
  {
    id: "cat-plant",
    slug: "plant-based-protein",
    name: "Plant-Based Protein",
    description:
      "Dairy-free pea and brown rice protein blends gentle on digestion.",
    image: "/images/prod-plant-protein.jpg",
  },
  {
    id: "cat-meal",
    slug: "meal-replacements",
    name: "Meal Replacements",
    description:
      "Balanced macros, fiber, and micronutrients for busy workdays and weight management.",
    image: "/images/prod-meal-replacement.jpg",
  },
  {
    id: "cat-other",
    slug: "other-supplements",
    name: "Other Supplements",
    description:
      "Pre-workouts, hydration electrolytes, and recovery amino acids for complete stacks.",
    image: "/images/prod-preworkout.jpg",
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod-whey-gold",
    slug: "fitfuel-pro-whey-isolate-2kg",
    name: "FitFuel Pro Whey Isolate + Concentrate",
    brand: "FitFuel Pakistan",
    categoryId: "cat-whey",
    categorySlug: "whey-protein",
    pricePkr: 16500,
    discountPricePkr: 14500,
    stock: 28,
    rating: 4.9,
    reviewCount: 42,
    popularityScore: 98,
    isBestSeller: true,
    isFeatured: true,
    goals: ["muscle-gain", "daily-protein", "weight-loss", "beginner-fitness"],
    images: ["/images/prod-whey.jpg", "/images/hero-supplements.jpg"],
    shortDescription:
      "Smooth-mixing whey protein blend designed for post-workout recovery and daily protein targets.",
    description:
      "FitFuel Pro Whey Isolate + Concentrate is formulated as a clean, everyday whey protein for gym-goers across Pakistan. Designed to mix effortlessly in cold water or milk without clumping, it helps you hit your daily protein targets consistently without unnecessary fillers.",
    keyBenefits: [
      "Sample demonstration spec: ~24g protein per 32g scoop",
      "Fast-mixing formula suited for post-training shakes or oats",
      "Low added sugar profile for lean muscle and weight-management plans",
      "Batch-coded packaging with editable verification placeholder",
    ],
    ingredients:
      "Sample label placeholder: Whey Protein Isolate, Whey Protein Concentrate, Cocoa Powder (Chocolate variant), Natural & Artificial Flavouring, Sunflower Lecithin, Sucralose. Final verified label details can be updated by the store admin.",
    nutritionSampleNote:
      "Sample demonstration values only — replace with verified lab-tested nutritional panel before commercial launch.",
    nutritionFacts: [
      { label: "Energy (Sample)", amount: "125 kcal" },
      { label: "Protein (Sample)", amount: "24 g" },
      { label: "Total Carbohydrates (Sample)", amount: "3.2 g" },
      { label: "Sugars (Sample)", amount: "1.4 g" },
      { label: "Total Fat (Sample)", amount: "1.8 g" },
      { label: "Sodium (Sample)", amount: "75 mg" },
    ],
    servingSize: "1 Scoop (32g) — Sample Spec",
    servingsCount: "62 Servings (2kg) / 28 Servings (900g)",
    recommendedUsage:
      "Mix 1 scoop (32g) with 250–300ml cold water or skimmed milk within 45 minutes post-workout, or anytime to meet daily protein requirements.",
    targetAudience: [
      "Beginners building consistent daily protein habits",
      "Strength athletes focused on lean muscle maintenance",
      "Busy professionals needing a quick, convenient protein shake",
    ],
    variants: [
      {
        id: "var-whey-2kg-choc",
        productId: "prod-whey-gold",
        size: "2 kg (4.4 lbs)",
        flavour: "Double Rich Chocolate",
        sku: "FF-WHY-2KG-CHOC",
        pricePkr: 16500,
        discountPricePkr: 14500,
        stock: 16,
      },
      {
        id: "var-whey-2kg-van",
        productId: "prod-whey-gold",
        size: "2 kg (4.4 lbs)",
        flavour: "Vanilla Bean",
        sku: "FF-WHY-2KG-VAN",
        pricePkr: 16500,
        discountPricePkr: 14500,
        stock: 6,
      },
      {
        id: "var-whey-900g-choc",
        productId: "prod-whey-gold",
        size: "900 g (2 lbs)",
        flavour: "Double Rich Chocolate",
        sku: "FF-WHY-900G-CHOC",
        pricePkr: 8500,
        discountPricePkr: 7600,
        stock: 6,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-01T10:00:00.000Z",
  },
  {
    id: "prod-creatine-mono",
    slug: "fitfuel-micronized-creatine-monohydrate-300g",
    name: "FitFuel Micronized Creatine Monohydrate",
    brand: "FitFuel Pakistan",
    categoryId: "cat-creatine",
    categorySlug: "creatine",
    pricePkr: 4800,
    discountPricePkr: 3950,
    stock: 45,
    rating: 4.9,
    reviewCount: 64,
    popularityScore: 99,
    isBestSeller: true,
    isFeatured: true,
    goals: ["strength-performance", "muscle-gain", "beginner-fitness"],
    images: ["/images/prod-creatine.jpg", "/images/hero-supplements.jpg"],
    shortDescription:
      "Unflavoured 200-mesh micronized creatine monohydrate for strength, power, and training output.",
    description:
      "A cornerstone supplement for progressive resistance training. FitFuel Micronized Creatine Monohydrate dissolves cleanly in water, juice, or your post-workout whey shake with zero gritty aftertaste.",
    keyBenefits: [
      "Sample spec: 5g pure creatine monohydrate per serving",
      "Fine 200-mesh micronized powder for easier mixing",
      "Unflavoured — stacks seamlessly with whey or pre-workout",
      "60 full daily servings per 300g container",
    ],
    ingredients:
      "Sample label placeholder: 100% Micronized Creatine Monohydrate (no fillers, sweeteners, or artificial colours).",
    nutritionSampleNote:
      "Sample demonstration values only — update with verified batch Certificate of Analysis (COA) details when finalized.",
    nutritionFacts: [
      { label: "Serving Size (Sample)", amount: "5 g" },
      { label: "Creatine Monohydrate (Sample)", amount: "5,000 mg" },
      { label: "Calories (Sample)", amount: "0 kcal" },
    ],
    servingSize: "1 Level Scoop (5g) — Sample Spec",
    servingsCount: "60 Servings (300g) / 100 Servings (500g)",
    recommendedUsage:
      "Take 1 level scoop (5g) daily with 250ml water or your protein shake. Stay well-hydrated throughout the day.",
    targetAudience: [
      "Lifters looking to improve progressive overload and strength",
      "Beginners starting a simple, evidence-backed supplement stack",
      "Sprinters and high-intensity gym athletes",
    ],
    variants: [
      {
        id: "var-cre-300-unfl",
        productId: "prod-creatine-mono",
        size: "300 g",
        flavour: "Unflavoured",
        sku: "FF-CRE-300-UNFL",
        pricePkr: 4800,
        discountPricePkr: 3950,
        stock: 30,
      },
      {
        id: "var-cre-500-unfl",
        productId: "prod-creatine-mono",
        size: "500 g",
        flavour: "Unflavoured",
        sku: "FF-CRE-500-UNFL",
        pricePkr: 7200,
        discountPricePkr: 6200,
        stock: 15,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-03T10:00:00.000Z",
  },
  {
    id: "prod-clean-mass",
    slug: "fitfuel-clean-mass-gainer-3kg",
    name: "FitFuel Clean Mass Gainer",
    brand: "FitFuel Pakistan",
    categoryId: "cat-mass",
    categorySlug: "mass-gainers",
    pricePkr: 13900,
    discountPricePkr: 12400,
    stock: 14,
    rating: 4.7,
    reviewCount: 27,
    popularityScore: 86,
    isBestSeller: true,
    isFeatured: true,
    goals: ["weight-gain", "muscle-gain"],
    images: ["/images/prod-mass-gainer.jpg", "/images/hero-supplements.jpg"],
    shortDescription:
      "Balanced calorie-surplus formula pairing quality whey protein with oat-derived complex carbs.",
    description:
      "Built for hardgainers and slim-framed athletes who struggle to eat enough whole-food calories each day. Instead of pure sugar spikes, this demonstration formula pairs whey protein with complex carbohydrates for steady energy.",
    keyBenefits: [
      "Sample spec: ~620 kcal and 32g protein per 2-scoop serving",
      "Oat and maltodextrin carb blend for steady calorie surplus",
      "Easy to customize with milk, banana, or peanut butter",
      "Smooth chocolate flavour designed for daily consistency",
    ],
    ingredients:
      "Sample label placeholder: Complex Carbohydrate Blend (Oat Flour, Maltodextrin), Whey Protein Concentrate, Milk Protein Isolate, Cocoa Powder, MCT Oil Powder, Digestive Enzyme Blend.",
    nutritionSampleNote:
      "Sample demonstration values only — verify exact macro panel with supplier documentation before launch.",
    nutritionFacts: [
      { label: "Energy (Sample)", amount: "620 kcal" },
      { label: "Protein (Sample)", amount: "32 g" },
      { label: "Total Carbohydrates (Sample)", amount: "108 g" },
      { label: "Dietary Fiber (Sample)", amount: "4 g" },
      { label: "Total Fat (Sample)", amount: "6 g" },
    ],
    servingSize: "2 Scoops (160g) — Sample Spec",
    servingsCount: "18 Full Servings (3kg) or 36 Half Servings",
    recommendedUsage:
      "Blend 1–2 scoops with 400ml cold milk or water between meals or after training to support a controlled daily calorie surplus.",
    targetAudience: [
      "Hardgainers struggling to reach daily calorie surplus goals",
      "Underweight beginners starting strength training",
      "Athletes with high daily energy expenditure",
    ],
    variants: [
      {
        id: "var-mass-3kg-choc",
        productId: "prod-clean-mass",
        size: "3 kg (6.6 lbs)",
        flavour: "Belgian Chocolate",
        sku: "FF-MAS-3KG-CHOC",
        pricePkr: 13900,
        discountPricePkr: 12400,
        stock: 9,
      },
      {
        id: "var-mass-3kg-cook",
        productId: "prod-clean-mass",
        size: "3 kg (6.6 lbs)",
        flavour: "Cookies & Cream",
        sku: "FF-MAS-3KG-COOK",
        pricePkr: 13900,
        discountPricePkr: 12400,
        stock: 5,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-05T10:00:00.000Z",
  },
  {
    id: "prod-plant-protein",
    slug: "fitfuel-earth-plant-protein-1kg",
    name: "FitFuel Earth Plant-Based Protein",
    brand: "FitFuel Pakistan",
    categoryId: "cat-plant",
    categorySlug: "plant-based-protein",
    pricePkr: 9800,
    discountPricePkr: 8900,
    stock: 19,
    rating: 4.8,
    reviewCount: 18,
    popularityScore: 79,
    isBestSeller: false,
    isFeatured: true,
    goals: ["daily-protein", "weight-loss", "beginner-fitness"],
    images: ["/images/prod-plant-protein.jpg"],
    shortDescription:
      "100% dairy-free pea & brown rice protein blend crafted for smooth texture and light digestion.",
    description:
      "Ideal for lactose-sensitive customers and plant-forward lifestyles across Pakistan. Combines pea protein isolate and organic brown rice protein for a complementary amino acid profile without dairy bloating.",
    keyBenefits: [
      "Sample spec: 22g plant protein per 32g scoop",
      "Zero dairy, zero lactose, naturally soy-free formulation",
      "Light texture suitable for shakes, smoothies, and baking",
    ],
    ingredients:
      "Sample label placeholder: Pea Protein Isolate, Brown Rice Protein Concentrate, Natural Cocoa/Vanilla Extract, Stevia Leaf Extract, Sea Salt.",
    nutritionSampleNote:
      "Sample demonstration values only — replace with verified lab nutrition label.",
    nutritionFacts: [
      { label: "Energy (Sample)", amount: "120 kcal" },
      { label: "Protein (Sample)", amount: "22 g" },
      { label: "Total Carbohydrates (Sample)", amount: "4 g" },
      { label: "Dietary Fiber (Sample)", amount: "2.5 g" },
      { label: "Total Fat (Sample)", amount: "2 g" },
    ],
    servingSize: "1 Scoop (32g) — Sample Spec",
    servingsCount: "31 Servings (1kg)",
    recommendedUsage:
      "Shake 1 scoop with 300ml cold water or almond/oat milk once or twice daily to boost daily protein intake.",
    targetAudience: [
      "Lactose-intolerant individuals seeking bloat-free protein",
      "Plant-based or dairy-conscious fitness enthusiasts",
      "Anyone looking for a light everyday protein supplement",
    ],
    variants: [
      {
        id: "var-plant-1kg-choc",
        productId: "prod-plant-protein",
        size: "1 kg (2.2 lbs)",
        flavour: "Dark Cocoa",
        sku: "FF-PLT-1KG-CHOC",
        pricePkr: 9800,
        discountPricePkr: 8900,
        stock: 12,
      },
      {
        id: "var-plant-1kg-chai",
        productId: "prod-plant-protein",
        size: "1 kg (2.2 lbs)",
        flavour: "Vanilla Chai",
        sku: "FF-PLT-1KG-CHAI",
        pricePkr: 9800,
        discountPricePkr: 8900,
        stock: 7,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-08T10:00:00.000Z",
  },
  {
    id: "prod-meal-replacement",
    slug: "fitfuel-lean-meal-replacement-1-2kg",
    name: "FitFuel Lean Meal Replacement Shake",
    brand: "FitFuel Pakistan",
    categoryId: "cat-meal",
    categorySlug: "meal-replacements",
    pricePkr: 10500,
    discountPricePkr: 9400,
    stock: 11,
    rating: 4.7,
    reviewCount: 21,
    popularityScore: 82,
    isBestSeller: true,
    isFeatured: false,
    goals: ["weight-loss", "daily-protein", "beginner-fitness"],
    images: ["/images/prod-meal-replacement.jpg"],
    shortDescription:
      "Calorie-controlled complete shake with protein, prebiotic fiber, and balanced everyday nutrition.",
    description:
      "Designed for busy mornings, office lunches, and structured calorie-deficit diets. Helps replace skipped or high-calorie fast-food meals with a predictable, satisfying shake.",
    keyBenefits: [
      "Sample spec: ~210 kcal, 25g protein, and 6g fiber per serving",
      "Helps manage hunger while staying within daily calorie targets",
      "Ready in 30 seconds — ideal for commuters and students",
    ],
    ingredients:
      "Sample label placeholder: Whey & Milk Protein Blend, Oat Fiber, Flaxseed Powder, Vitamin & Mineral Premix, Natural Flavouring, Xanthan Gum.",
    nutritionSampleNote:
      "Sample demonstration values only — update with verified product formulation sheet.",
    nutritionFacts: [
      { label: "Energy (Sample)", amount: "210 kcal" },
      { label: "Protein (Sample)", amount: "25 g" },
      { label: "Total Carbohydrates (Sample)", amount: "16 g" },
      { label: "Dietary Fiber (Sample)", amount: "6 g" },
      { label: "Total Fat (Sample)", amount: "4.5 g" },
    ],
    servingSize: "1 Scoop (55g) — Sample Spec",
    servingsCount: "22 Meals (1.2kg)",
    recommendedUsage:
      "Blend or shake 1 scoop (55g) in 350ml cold water or low-fat milk as a convenient breakfast or afternoon meal replacement.",
    targetAudience: [
      "People pursuing structured weight management",
      "Busy professionals and university students",
      "Beginners wanting simple portion-controlled nutrition",
    ],
    variants: [
      {
        id: "var-meal-12kg-mocha",
        productId: "prod-meal-replacement",
        size: "1.2 kg",
        flavour: "Iced Mocha",
        sku: "FF-MEL-12KG-MOCH",
        pricePkr: 10500,
        discountPricePkr: 9400,
        stock: 7,
      },
      {
        id: "var-meal-12kg-straw",
        productId: "prod-meal-replacement",
        size: "1.2 kg",
        flavour: "Strawberry Cream",
        sku: "FF-MEL-12KG-STRW",
        pricePkr: 10500,
        discountPricePkr: 9400,
        stock: 4,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-12T10:00:00.000Z",
  },
  {
    id: "prod-preworkout",
    slug: "fitfuel-ignite-pre-workout-300g",
    name: "FitFuel Ignite Pre-Workout",
    brand: "FitFuel Pakistan",
    categoryId: "cat-other",
    categorySlug: "other-supplements",
    pricePkr: 6500,
    discountPricePkr: 5750,
    stock: 22,
    rating: 4.8,
    reviewCount: 33,
    popularityScore: 91,
    isBestSeller: true,
    isFeatured: true,
    goals: ["strength-performance", "muscle-gain"],
    images: ["/images/prod-preworkout.jpg"],
    shortDescription:
      "Clean energy, focus, and pump support pre-workout without excessive crash.",
    description:
      "Formulated for evening and early-morning training sessions alike. Delivers crisp focus and blood-flow support without extreme jittery stimulant overload.",
    keyBenefits: [
      "Sample spec: L-Citrulline, Beta-Alanine, and moderate Caffeine blend",
      "Zero added sugar, refreshing citrus lime profile",
      "30 full training servings per tub",
    ],
    ingredients:
      "Sample label placeholder: L-Citrulline Malate, Beta-Alanine, Anhydrous Caffeine, L-Tyrosine, Citric Acid, Natural Lime Flavour, Sucralose.",
    nutritionSampleNote:
      "Sample demonstration values only — confirm exact stimulant amounts before commercial distribution.",
    nutritionFacts: [
      { label: "L-Citrulline (Sample)", amount: "4,000 mg" },
      { label: "Beta-Alanine (Sample)", amount: "2,000 mg" },
      { label: "Caffeine (Sample)", amount: "175 mg" },
      { label: "Calories (Sample)", amount: "5 kcal" },
    ],
    servingSize: "1 Scoop (10g) — Sample Spec",
    servingsCount: "30 Servings (300g)",
    recommendedUsage:
      "Mix 1 scoop in 250ml cold water 20–30 minutes before training. Assess tolerance with half a scoop first; avoid within 5 hours of sleep.",
    targetAudience: [
      "Gym-goers training after work or university classes",
      "Lifters seeking sharper session focus and endurance",
    ],
    variants: [
      {
        id: "var-pre-300-lime",
        productId: "prod-preworkout",
        size: "300 g (30 Servings)",
        flavour: "Electric Lime",
        sku: "FF-PRE-300-LIME",
        pricePkr: 6500,
        discountPricePkr: 5750,
        stock: 15,
      },
      {
        id: "var-pre-300-berry",
        productId: "prod-preworkout",
        size: "300 g (30 Servings)",
        flavour: "Blue Raspberry",
        sku: "FF-PRE-300-BRY",
        pricePkr: 6500,
        discountPricePkr: 5750,
        stock: 7,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-16T10:00:00.000Z",
  },
  {
    id: "prod-hydrafuel",
    slug: "fitfuel-hydra-electrolytes-eaa",
    name: "FitFuel Hydra Electrolytes + EAA",
    brand: "FitFuel Pakistan",
    categoryId: "cat-other",
    categorySlug: "other-supplements",
    pricePkr: 4400,
    discountPricePkr: null,
    stock: 4, // Low stock demo item for Admin Low Stock alert!
    rating: 4.6,
    reviewCount: 12,
    popularityScore: 72,
    isBestSeller: false,
    isFeatured: false,
    goals: ["strength-performance", "weight-loss", "beginner-fitness"],
    images: ["/images/prod-creatine.jpg"],
    shortDescription:
      "Intra-workout hydration salts and essential amino acids built for Pakistan's warm gym climate.",
    description:
      "Keep hydration steady during humid summer workouts and high-sweat cardio sessions. Combines sodium, potassium, magnesium, and essential amino acids in a refreshing intra-workout drink.",
    keyBenefits: [
      "Sample spec: Balanced electrolyte profile for warm-weather training",
      "Zero sugar refreshing sip during workouts",
      "Supports hydration alongside creatine supplementation",
    ],
    ingredients:
      "Sample label placeholder: Essential Amino Acid Blend, Sodium Citrate, Potassium Chloride, Magnesium Bisglycinate, Citric Acid, Natural Lemon-Lime Flavour.",
    nutritionSampleNote:
      "Sample demonstration values only — replace with verified formulation sheet.",
    nutritionFacts: [
      { label: "EAA Blend (Sample)", amount: "5,000 mg" },
      { label: "Electrolyte Complex (Sample)", amount: "1,100 mg" },
      { label: "Calories (Sample)", amount: "10 kcal" },
    ],
    servingSize: "1 Scoop (11g) — Sample Spec",
    servingsCount: "30 Servings (330g)",
    recommendedUsage:
      "Sip 1 scoop mixed in 500–700ml cold water during your workout or outdoor sports session.",
    targetAudience: [
      "Athletes training in hot/humid gyms or outdoor sports",
      "People cutting calories who want flavoured hydration",
    ],
    variants: [
      {
        id: "var-hyd-330-lemon",
        productId: "prod-hydrafuel",
        size: "330 g (30 Servings)",
        flavour: "Lemon Lime",
        sku: "FF-HYD-330-LEM",
        pricePkr: 4400,
        discountPricePkr: null,
        stock: 4,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-20T10:00:00.000Z",
  },
  {
    id: "prod-starter-whey",
    slug: "fitfuel-daily-whey-900g-starter",
    name: "FitFuel Daily Whey Starter Pack",
    brand: "FitFuel Pakistan",
    categoryId: "cat-whey",
    categorySlug: "whey-protein",
    pricePkr: 7900,
    discountPricePkr: 6950,
    stock: 25,
    rating: 4.8,
    reviewCount: 19,
    popularityScore: 84,
    isBestSeller: false,
    isFeatured: true,
    goals: ["beginner-fitness", "daily-protein", "muscle-gain"],
    images: ["/images/prod-whey.jpg"],
    shortDescription:
      "Entry-sized 900g whey protein pouch for beginners testing their first supplement routine.",
    description:
      "Not ready to commit to a 2kg tub? FitFuel Daily Whey Starter Pack gives first-time buyers an affordable entry point in PKR with straightforward scoop-and-shake guidance.",
    keyBenefits: [
      "Affordable PKR entry size (~28 servings)",
      "Simple nutrition profile ideal for beginners",
      "Mixes smoothly in a standard shaker bottle",
    ],
    ingredients:
      "Sample label placeholder: Whey Protein Concentrate, Whey Protein Isolate, Cocoa Powder, Soy/Sunflower Lecithin, Sucralose.",
    nutritionSampleNote:
      "Sample demonstration values only — replace with verified lab data.",
    nutritionFacts: [
      { label: "Energy (Sample)", amount: "128 kcal" },
      { label: "Protein (Sample)", amount: "23 g" },
      { label: "Total Carbohydrates (Sample)", amount: "3.8 g" },
      { label: "Total Fat (Sample)", amount: "2.0 g" },
    ],
    servingSize: "1 Scoop (32g) — Sample Spec",
    servingsCount: "28 Servings (900g)",
    recommendedUsage:
      "Start with 1 scoop daily after your workout or alongside breakfast to boost overall protein intake.",
    targetAudience: [
      "First-time supplement buyers",
      "Students on a monthly fitness budget",
    ],
    variants: [
      {
        id: "var-stw-900-choc",
        productId: "prod-starter-whey",
        size: "900 g",
        flavour: "Smooth Chocolate",
        sku: "FF-STW-900-CHOC",
        pricePkr: 7900,
        discountPricePkr: 6950,
        stock: 25,
      },
    ],
    isDemoData: true,
    createdAt: "2026-10-25T10:00:00.000Z",
  },
];

export const SEED_REVIEWS: Review[] = [
  {
    id: "rev-1",
    productId: "prod-whey-gold",
    productName: "FitFuel Pro Whey Isolate + Concentrate",
    authorName: "Hamza Tariq (Sample Review)",
    city: "Lahore",
    rating: 5,
    title: "Mixes cleanly with zero stomach heaviness",
    comment:
      "Sample demonstration review: Ordered the 2kg Double Rich Chocolate to DHA Lahore. Arrived in 2 days via COD and mixes easily in cold water without foam or clumps.",
    isDemoReview: true,
    verifiedPurchase: true,
    status: "approved",
    createdAt: "2026-10-18T14:20:00.000Z",
  },
  {
    id: "rev-2",
    productId: "prod-creatine-mono",
    productName: "FitFuel Micronized Creatine Monohydrate",
    authorName: "Saad Mahmood (Sample Review)",
    city: "Karachi",
    rating: 5,
    title: "Best value creatine in Pakistan",
    comment:
      "Sample demonstration review: Fine powder, totally unflavoured, and easy to add to my post-gym shake. WhatsApp support answered my dosage question in 5 minutes.",
    isDemoReview: true,
    verifiedPurchase: true,
    status: "approved",
    createdAt: "2026-10-21T09:15:00.000Z",
  },
  {
    id: "rev-3",
    productId: "prod-clean-mass",
    productName: "FitFuel Clean Mass Gainer",
    authorName: "Bilal Ahmed (Sample Review)",
    city: "Islamabad",
    rating: 5,
    title: "Not overly sweet like other mass gainers",
    comment:
      "Sample demonstration review: Finally a gainer that doesn't taste like pure sugar. I take 1 scoop with milk after evening training and feel steady energy.",
    isDemoReview: true,
    verifiedPurchase: true,
    status: "approved",
    createdAt: "2026-10-24T17:45:00.000Z",
  },
  {
    id: "rev-4",
    productId: "prod-plant-protein",
    productName: "FitFuel Earth Plant-Based Protein",
    authorName: "Ayesha Khan (Sample Review)",
    city: "Rawalpindi",
    rating: 5,
    title: "Great dairy-free option",
    comment:
      "Sample demonstration review: Whey never suited my digestion, so switching to FitFuel Earth Plant Protein in Dark Cocoa made hitting my daily protein much easier.",
    isDemoReview: true,
    verifiedPurchase: true,
    status: "approved",
    createdAt: "2026-11-02T11:30:00.000Z",
  },
  {
    id: "rev-5",
    productId: "prod-preworkout",
    productName: "FitFuel Ignite Pre-Workout",
    authorName: "Usman Raza (Sample Review)",
    city: "Faisalabad",
    rating: 5,
    title: "Clean focus for 9 PM sessions",
    comment:
      "Sample demonstration review: Electric Lime tastes crisp and gives solid focus after a long workday without keeping me awake all night.",
    isDemoReview: true,
    verifiedPurchase: true,
    status: "approved",
    createdAt: "2026-11-05T19:10:00.000Z",
  },
];

export const SEED_COUPONS: Coupon[] = [
  {
    id: "coup-1",
    code: "FITFUEL10",
    type: "percent",
    value: 10,
    minOrderPkr: 5000,
    active: true,
    description: "10% off orders above PKR 5,000",
    usageCount: 14,
  },
  {
    id: "coup-2",
    code: "WELCOME500",
    type: "fixed",
    value: 500,
    minOrderPkr: 3500,
    active: true,
    description: "Flat PKR 500 off orders above PKR 3,500",
    usageCount: 9,
  },
  {
    id: "coup-3",
    code: "PAKGAIN15",
    type: "percent",
    value: 15,
    minOrderPkr: 15000,
    active: true,
    description: "15% off stack orders above PKR 15,000",
    usageCount: 3,
  },
];

export const SEED_BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "blog-1",
    slug: "protein-powder-for-beginners-pakistan",
    title: "Protein Powder for Beginners: A Practical Guide",
    excerpt:
      "New to the gym? Learn what whey protein actually does, when to take it, and whether you even need it alongside Pakistani home meals.",
    category: "Beginner Guides",
    readTime: "5 min read",
    publishedAt: "2026-10-15T09:00:00.000Z",
    author: "FitFuel Editorial Team",
    image: "/images/prod-whey.jpg",
    tags: ["Beginners", "Whey Protein", "Daily Protein"],
    sections: [
      {
        heading: "Food First, Supplements Second",
        body: [
          "Protein powder is simply concentrated food protein—usually filtered from milk (whey) or plants (pea and rice). It is not a shortcut or a steroid; it is a convenient scoopable protein source.",
          "If your daily meals (chicken, eggs, daal, yogurt, fish) already give you enough protein, you do not strictly need a tub. Where FitFuel Whey shines is convenience: one scoop delivers ~24g of protein in 30 seconds for around the cost of a cafe coffee.",
        ],
      },
      {
        heading: "How Much & When to Take It",
        body: [
          "Most beginners do well starting with 1 scoop daily after training or between meals. Mix it in cold water if you want fewer calories, or in milk if you prefer a thicker shake and extra calories.",
          "Consistency across 8–12 weeks matters far more than exact timing within the minute after your workout.",
        ],
      },
    ],
    disclaimer:
      "Educational fitness content only — not medical advice. Consult a qualified healthcare professional if you have pre-existing kidney, liver, or dietary conditions.",
  },
  {
    id: "blog-2",
    slug: "understanding-creatine-monohydrate",
    title: "Understanding Creatine: Benefits, Dosage & Myths",
    excerpt:
      "Clear up the confusion around creatine monohydrate—loading phases, water retention, hair myths, and how to take 5g daily.",
    category: "Strength & Science",
    readTime: "6 min read",
    publishedAt: "2026-10-20T09:00:00.000Z",
    author: "FitFuel Editorial Team",
    image: "/images/prod-creatine.jpg",
    tags: ["Creatine", "Strength", "Performance"],
    sections: [
      {
        heading: "Why Creatine Monohydrate Is the Gold Standard",
        body: [
          "Creatine monohydrate is one of the most widely studied sports nutrition ingredients. It helps replenish rapid cellular energy (ATP) during heavy sets and explosive sprints, supporting extra reps over time.",
          "Skip expensive 'exotic' creatine blends—plain micronized creatine monohydrate remains the benchmark for purity and value.",
        ],
      },
      {
        heading: "Do You Need a Loading Phase?",
        body: [
          "No. Taking 5g once every day saturates muscle stores in roughly 3–4 weeks without the stomach discomfort some people experience during a 20g/day loading week.",
          "Because creatine draws water inside muscle cells (which is helpful for fullness and performance), aim to drink plenty of water daily, especially in warmer Pakistani cities.",
        ],
      },
    ],
    disclaimer:
      "Educational fitness content only — not medical advice. Consult a healthcare professional before starting any new supplement.",
  },
  {
    id: "blog-3",
    slug: "whey-protein-vs-mass-gainer",
    title: "Whey Protein vs Mass Gainer: Which One Fits Your Goal?",
    excerpt:
      "Compare calories, carbs, and cost per serving so you pick the right tub for lean muscle or healthy weight gain.",
    category: "Nutrition Comparisons",
    readTime: "4 min read",
    publishedAt: "2026-10-26T09:00:00.000Z",
    author: "FitFuel Editorial Team",
    image: "/images/prod-mass-gainer.jpg",
    tags: ["Whey Protein", "Mass Gainer", "Weight Gain"],
    sections: [
      {
        heading: "The Core Difference: Calories",
        body: [
          "Whey protein is mostly pure protein (~120–130 kcal per scoop) designed to raise protein intake without adding many extra carbs or fats.",
          "Mass gainers combine protein with higher amounts of carbohydrates (~500–700+ kcal per serving) to help underweight or hardgaining lifters reach a daily calorie surplus.",
        ],
      },
      {
        heading: "Smart Homemade Alternative",
        body: [
          "If you want maximum control over your calories, you can always buy Whey Protein and blend 1 scoop with oats, milk, banana, and peanut butter at home. Choose a Clean Mass Gainer if you need rapid convenience on busy college or work schedules.",
        ],
      },
    ],
    disclaimer:
      "Educational guidance for healthy adults. Nutrition needs vary by individual activity level and metabolism.",
  },
  {
    id: "blog-4",
    slug: "daily-protein-requirements-guide",
    title: "Daily Protein Requirements: How Much Do You Actually Need?",
    excerpt:
      "Practical protein targets per kg of bodyweight for fat loss, maintenance, and muscle growth using everyday foods.",
    category: "Nutrition Basics",
    readTime: "5 min read",
    publishedAt: "2026-11-01T09:00:00.000Z",
    author: "FitFuel Editorial Team",
    image: "/images/prod-plant-protein.jpg",
    tags: ["Daily Protein", "Macros", "Meal Planning"],
    sections: [
      {
        heading: "Simple Bodyweight Targets",
        body: [
          "General fitness enthusiasts and lifters typically aim for roughly 1.4g to 2.0g of protein per kilogram of bodyweight daily, depending on training volume and goals.",
          "For example, a 70kg person training 3–4 days a week often targets around 100g–135g of protein spread across 3–4 meals.",
        ],
      },
      {
        heading: "Building a Balanced Pakistani Plate",
        body: [
          "Combine staples like chicken breast, eggs, Greek yogurt/dahi, chickpeas, lentils, and fish—and use 1 scoop of FitFuel Whey or Plant Protein on days when lunch or dinner falls short.",
        ],
      },
    ],
    disclaimer:
      "General nutritional information only. Individual clinical needs should be reviewed with a registered dietitian.",
  },
  {
    id: "blog-5",
    slug: "muscle-gain-nutrition-blueprint",
    title: "Muscle-Gain Nutrition: Beyond Just Lifting Heavy",
    excerpt:
      "Why progressive overload fails without a modest calorie surplus, consistent sleep, and evenly spaced protein meals.",
    category: "Muscle Gain",
    readTime: "6 min read",
    publishedAt: "2026-11-08T09:00:00.000Z",
    author: "FitFuel Editorial Team",
    image: "/images/lifestyle-banner.jpg",
    tags: ["Muscle Gain", "Hypertrophy", "Recovery"],
    sections: [
      {
        heading: "The Lean Surplus Sweet Spot",
        body: [
          "You don't need an aggressive 1,000-calorie 'dirty bulk' that mainly adds waist fat. A steady 250–350 kcal daily surplus paired with strength progression builds lean tissue cleanly.",
        ],
      },
      {
        heading: "Prioritize Sleep & Hydration",
        body: [
          "Supplements support training, but muscle tissue adapts while you rest. Aim for 7–8 hours of quality sleep and 3+ litres of water per day alongside your protein and creatine routine.",
        ],
      },
    ],
    disclaimer:
      "Educational fitness content only — results depend on training consistency, nutrition, and recovery.",
  },
  {
    id: "blog-6",
    slug: "basic-dieting-guide-for-fat-loss",
    title: "Basic Dieting Guide: Sustainable Fat Loss Without Starving",
    excerpt:
      "How to create a realistic calorie deficit, stay full with high-protein meals, and avoid crash diets.",
    category: "Weight Management",
    readTime: "5 min read",
    publishedAt: "2026-11-15T09:00:00.000Z",
    author: "FitFuel Editorial Team",
    image: "/images/prod-meal-replacement.jpg",
    tags: ["Weight Loss", "Dieting", "Meal Replacement"],
    sections: [
      {
        heading: "Moderate Deficit Beats Crash Dieting",
        body: [
          "Cutting out entire food groups or starving on 900 calories usually ends in burnout. Start with a sustainable 300–500 kcal daily deficit, track liquid calories (sugary chai, sodas, excess oil), and walk 8,000+ steps daily.",
        ],
      },
      {
        heading: "Keep Protein High While Cutting",
        body: [
          "Keeping protein steady helps preserve hard-earned muscle and controls hunger. Swapping an unpredictable fast-food lunch for a FitFuel Lean Meal Replacement shake is an easy way to save 400+ calories without feeling deprived.",
        ],
      },
    ],
    disclaimer:
      "Educational nutrition guidance only. Seek medical supervision for significant weight-loss plans.",
  },
];

export const SEED_SETTINGS: SiteSettings = {
  announcementText:
    "Premium Fitness Nutrition Delivered Across Pakistan • Free Shipping Above PKR 12,000",
  heroHeadline: "FUEL YOUR FITNESS GOALS.",
  heroSubheadline:
    "Discover trusted protein, creatine and nutrition supplements designed to support your fitness journey across Pakistan.",
  promoHeadline: "YOUR FITNESS JOURNEY STARTS HERE.",
  promoSubheadline:
    "Clean formulations, transparent PKR pricing, Cash on Delivery nationwide, and real guidance on WhatsApp.",
  whatsappNumber: "923000000000",
  supportEmail: "support@fitfuel.pk",
  supportPhone: "+92 300 0000000 (Demo Placeholder)",
  warehouseCity: "Lahore, Pakistan (Demo Dispatch Hub)",
  shippingFlatPkr: 350,
  freeShippingThresholdPkr: 12000,
  lowStockThreshold: 8,
  authenticityPlaceholderNote:
    "Verification Placeholder: Batch verification codes, supplier invoices, and third-party lab COA links should be uploaded here once verified commercial inventory is connected.",
  paymentAccounts: {
    bankName: "Meezan Bank Limited (Configure in Admin)",
    bankAccountTitle: "FITFUEL PAKISTAN (DEMO ACCOUNT)",
    bankAccountNumber: "0000-0000000000-0",
    bankIban: "PK00MEZN0000000000000000",
    easypaisaTitle: "FitFuel Pakistan (Demo Wallet)",
    easypaisaNumber: "0300-0000000",
    jazzcashTitle: "FitFuel Pakistan (Demo Wallet)",
    jazzcashNumber: "0301-0000000",
  },
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
  },
};

export function createSeedUsers(): UserProfile[] {
  const adminHash = bcrypt.hashSync("Admin@FitFuel2026", 10);
  const customerHash = bcrypt.hashSync("Customer@FitFuel2026", 10);

  return [
    {
      id: "user-admin-1",
      email: "admin@fitfuel.pk",
      fullName: "FitFuel Store Admin",
      phone: "0300-0000000",
      role: "admin",
      passwordHash: adminHash,
      wishlistProductIds: [],
      createdAt: "2026-10-01T08:00:00.000Z",
    },
    {
      id: "user-cust-1",
      email: "ali.hassan@example.pk",
      fullName: "Ali Hassan (Demo Customer)",
      phone: "0321-5550192",
      role: "customer",
      passwordHash: customerHash,
      wishlistProductIds: ["prod-whey-gold", "prod-creatine-mono"],
      createdAt: "2026-10-10T08:00:00.000Z",
    },
  ];
}

export const SEED_ADDRESSES: SavedAddress[] = [
  {
    id: "addr-1",
    userId: "user-cust-1",
    label: "Home (Lahore)",
    fullName: "Ali Hassan",
    phone: "0321-5550192",
    city: "Lahore",
    address: "House 42, Block K, Gulberg III",
    postalCode: "54660",
    isDefault: true,
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: "ord-demo-1001",
    orderNumber: "FF-PK-261001",
    userId: "user-cust-1",
    fullName: "Ali Hassan",
    phone: "0321-5550192",
    email: "ali.hassan@example.pk",
    city: "Lahore",
    address: "House 42, Block K, Gulberg III",
    postalCode: "54660",
    deliveryInstructions: "Call 15 minutes before arrival.",
    paymentMethod: "cod",
    paymentReference: "",
    paymentStatus: "cod_due",
    status: "Out for Delivery",
    subtotalPkr: 18450,
    shippingPkr: 0,
    discountPkr: 0,
    couponCode: null,
    totalPkr: 18450,
    items: [
      {
        id: "oi-1",
        orderId: "ord-demo-1001",
        productId: "prod-whey-gold",
        productSlug: "fitfuel-pro-whey-isolate-2kg",
        productName: "FitFuel Pro Whey Isolate + Concentrate",
        productImage: "/images/prod-whey.jpg",
        variantId: "var-whey-2kg-choc",
        size: "2 kg (4.4 lbs)",
        flavour: "Double Rich Chocolate",
        unitPricePkr: 14500,
        quantity: 1,
        lineTotalPkr: 14500,
      },
      {
        id: "oi-2",
        orderId: "ord-demo-1001",
        productId: "prod-creatine-mono",
        productSlug: "fitfuel-micronized-creatine-monohydrate-300g",
        productName: "FitFuel Micronized Creatine Monohydrate",
        productImage: "/images/prod-creatine.jpg",
        variantId: "var-cre-300-unfl",
        size: "300 g",
        flavour: "Unflavoured",
        unitPricePkr: 3950,
        quantity: 1,
        lineTotalPkr: 3950,
      },
    ],
    statusHistory: [
      {
        status: "Order Placed",
        note: "Demo order placed via Cash on Delivery.",
        timestamp: "2026-11-26T10:15:00.000Z",
      },
      {
        status: "Confirmed",
        note: "Order verified by FitFuel Pakistan dispatch team.",
        timestamp: "2026-11-26T12:00:00.000Z",
      },
      {
        status: "Processing",
        note: "Packed with protective seal at Lahore hub.",
        timestamp: "2026-11-27T09:30:00.000Z",
      },
      {
        status: "Shipped",
        note: "Handed over to courier partner.",
        timestamp: "2026-11-28T08:45:00.000Z",
      },
      {
        status: "Out for Delivery",
        note: "Rider is en route in Lahore.",
        timestamp: "2026-11-29T09:10:00.000Z",
      },
    ],
    createdAt: "2026-11-26T10:15:00.000Z",
    updatedAt: "2026-11-29T09:10:00.000Z",
  },
  {
    id: "ord-demo-1002",
    orderNumber: "FF-PK-261002",
    userId: null,
    fullName: "Zainab Malik",
    phone: "0333-4449911",
    email: "zainab.m@example.pk",
    city: "Islamabad",
    address: "Street 14, Sector F-10/2",
    postalCode: "44000",
    deliveryInstructions: "",
    paymentMethod: "easypaisa",
    paymentReference: "EP-DEMO-8821",
    paymentStatus: "awaiting_verification",
    status: "Processing",
    subtotalPkr: 9400,
    shippingPkr: 350,
    discountPkr: 940,
    couponCode: "FITFUEL10",
    totalPkr: 8810,
    items: [
      {
        id: "oi-3",
        orderId: "ord-demo-1002",
        productId: "prod-meal-replacement",
        productSlug: "fitfuel-lean-meal-replacement-1-2kg",
        productName: "FitFuel Lean Meal Replacement Shake",
        productImage: "/images/prod-meal-replacement.jpg",
        variantId: "var-meal-12kg-mocha",
        size: "1.2 kg",
        flavour: "Iced Mocha",
        unitPricePkr: 9400,
        quantity: 1,
        lineTotalPkr: 9400,
      },
    ],
    statusHistory: [
      {
        status: "Order Placed",
        note: "Demo order submitted with Easypaisa reference EP-DEMO-8821.",
        timestamp: "2026-11-28T15:00:00.000Z",
      },
      {
        status: "Confirmed",
        note: "Demo payment reference acknowledged by store.",
        timestamp: "2026-11-28T16:30:00.000Z",
      },
      {
        status: "Processing",
        note: "Preparing parcel for Islamabad dispatch.",
        timestamp: "2026-11-29T11:00:00.000Z",
      },
    ],
    createdAt: "2026-11-28T15:00:00.000Z",
    updatedAt: "2026-11-29T11:00:00.000Z",
  },
];
