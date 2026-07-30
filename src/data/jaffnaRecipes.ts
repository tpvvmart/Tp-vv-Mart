import { Product } from '../types';

export interface JaffnaRecipe {
  id: string;
  titleTa: string;
  titleEn: string;
  prepTime: string;
  servings: string;
  difficultyTa: string;
  difficultyEn: string;
  icon: string;
  descriptionTa: string;
  descriptionEn: string;
  stepsTa: string[];
  stepsEn: string[];
  chefTipTa: string;
  chefTipEn: string;
  requiredProductIds: string[]; // Store product IDs needed for this recipe
  matchingCategories?: string[];
}

export const JAFFNA_RECIPES: JaffnaRecipe[] = [
  {
    id: 'r1',
    titleTa: 'யாழ்ப்பாணக் கருவாட்டுக் குழம்பு (Jaffna Dry Fish Curry)',
    titleEn: 'Authentic Jaffna Dry Fish Curry',
    prepTime: '25 mins',
    servings: '3-4 persons',
    difficultyTa: 'எளிதானது',
    difficultyEn: 'Easy',
    icon: '🍲',
    descriptionTa: 'யாழ்ப்பாணத்து வறுத்த மிளகாய்த்தூள் மற்றும் தூய நல்லெண்ணெய் வாசத்துடன் தயாராகும் அருமையான கருவாட்டுக் குழம்பு.',
    descriptionEn: 'Authentic Jaffna style dry fish gravy slow-cooked with dark roasted chili powder, tamarind juice, and cold-pressed gingelly oil.',
    stepsTa: [
      'கருவாட்டை வெதுவெதுப்பான நீரில் 10 நிமிடங்கள் ஊறவைத்து சுத்தமாகக் கழுவவும்.',
      'சட்டியில் தூய நல்லெண்ணெய் ஊற்றி கடுகும் கருவேப்பிலையும் தாளிக்கவும்.',
      'யாழ்ப்பாண வறுத்த மிளகாய்த்தூள், மஞ்சள் தூள் மற்றும் புளித்தண்ணீர் சேர்த்து கொதிக்கவிடவும்.',
      'கருவாட்டைச் சேர்த்து மிதமான தீயில் எண்ணெய் பிரியும் வரை 10 நிமிடங்கள் வேகவைக்கவும்.'
    ],
    stepsEn: [
      'Soak dry fish in warm water for 10 minutes and rinse thoroughly.',
      'Heat virgin sesame/gingelly oil in a clay pot and temper with mustard seeds and curry leaves.',
      'Add Jaffna roasted chili powder, turmeric, and tamarind water; bring to a rich simmer.',
      'Add dry fish slices and simmer on low heat for 10 minutes until oil separates.'
    ],
    chefTipTa: 'கருவாட்டுக் குழம்பிற்கு யாழ்ப்பாண வறுத்த மிளகாய்த்தூளும் மரச்செக்கு நல்லெண்ணெயும் சேர்க்கும் போதுதான் உண்மையான மண் வாசனை கிடைக்கும்!',
    chefTipEn: 'Using dark roasted Jaffna chili powder with cold-pressed gingelly oil gives the signature dark rich aroma!',
    requiredProductIds: ['p5', 'p3', 'p4', 'p7'],
    matchingCategories: ['dry_fish', 'spices', 'cooking_essentials'],
  },
  {
    id: 'r2',
    titleTa: 'சிவப்பு அரிசிப் புட்டும் பயறுச் சுண்டலும் (Red Rice Puttu & Mung)',
    titleEn: 'Jaffna Red Rice Puttu with Spiced Green Gram',
    prepTime: '20 mins',
    servings: '2-3 persons',
    difficultyTa: 'நடுத்தரம்',
    difficultyEn: 'Medium',
    icon: '🍚',
    descriptionTa: 'ஊட்டச்சத்து நிறைந்த சிவப்பு குத்தல் அரிசிப் புட்டு மற்றும் தேங்காய்த் துருவலுடன் கூடிய ஆரோக்கியமான சிறுபயறுச் சுண்டல்.',
    descriptionEn: 'Traditional high-fiber Sri Lankan Red Rice Puttu served alongside seasoned boiled green gram with freshly grated coconut.',
    stepsTa: [
      'சிவப்பு அரிசி மாவில் வெதுவெதுப்பான உப்பு நீர் தெளித்து பிசறி புட்டுக் குழலில் ஆவியில் வேகவைக்கவும்.',
      'சிறுபயறை நன்றாக வேகவைத்து எடுத்துக் கொள்ளவும்.',
      'சட்டியில் தேங்காய் எண்ணெய் ஊற்றி கடுகு, காய்ந்த மிளகாய் தாளித்து வேகவைத்த பயறைச் சேர்க்கவும்.',
      'தேங்காய்த் துருவல் தூவி புட்டுடன் சூடாகப் பரிமாறவும்.'
    ],
    stepsEn: [
      'Moisten red rice flour with warm salted water and steam in a puttu steamer tube.',
      'Boil whole green gram until tender and drain excess water.',
      'Temper mustard seeds and dry chilies in pure coconut oil, then toss in the boiled green gram.',
      'Garnish with fresh coconut shreds and serve piping hot with red rice puttu.'
    ],
    chefTipTa: 'சிவப்பு அரிசியில் அதிக நார்ச்சத்தும் இரும்புச்சத்தும் உள்ளதால் காலை உணவுக்கு மிகவும் நல்லது.',
    chefTipEn: 'Red rice provides rich dietary fiber and low glycemic index energy for island breakfasts.',
    requiredProductIds: ['p1', 'p9', 'p8', 'p4'],
    matchingCategories: ['rice', 'grains', 'cooking_essentials'],
  },
  {
    id: 'r3',
    titleTa: 'யாழ்ப்பாணப் பருப்புக் குழம்பு (Jaffna Tempering Dal Curry)',
    titleEn: 'Jaffna Creamy Coconut Dal Curry',
    prepTime: '20 mins',
    servings: '4 persons',
    difficultyTa: 'மிக எளிது',
    difficultyEn: 'Easy',
    icon: '🍛',
    descriptionTa: 'தேங்காய்ப்பால் மற்றும் தூய மஞ்சள் தூள் நறுமணத்துடன் கெட்டியாகச் செய்யப்படும் பிரசித்தமான யாழ்ப்பாண பருப்புக் கறி.',
    descriptionEn: 'Rich coconut milk based tempered yellow dal curry flavored with authentic curry leaves and pure turmeric.',
    stepsTa: [
      'கடலைப்பருப்பு / துவரம்பருப்பை மஞ்சள் தூள் சேர்த்து நன்றாக வேகவைக்கவும்.',
      'வெங்காயம், பச்சை மிளகாய், தக்காளி மற்றும் கெட்டித் தேங்காய்ப்பால் சேர்த்து கொதிக்கவிடவும்.',
      'வேறொரு தாளிப்புச் சட்டியில் தேங்காய் எண்ணெய் ஊற்றி கடுகு, பெருங்காயம், சீரகம் தாளித்துக் கொட்டவும்.'
    ],
    stepsEn: [
      'Boil yellow dal with pure turmeric powder until thoroughly soft and mashable.',
      'Add sliced shallots, green chilies, and thick fresh coconut milk; simmer for 5 minutes.',
      'Temper mustard seeds, cumin, and curry leaves in pure coconut oil and pour over the dal.'
    ],
    chefTipTa: 'பருப்பு வெந்ததும் கடைசியாகத் தேங்காய்ப்பால் சேர்த்தால் குழம்பு நல்ல கெட்டிப் பதமும் சுவையும் தரும்.',
    chefTipEn: 'Adding thick coconut milk right at the end creates a velvety texture unique to Jaffna curries.',
    requiredProductIds: ['p10', 'p4', 'p3', 'p8', 'p2'],
    matchingCategories: ['grains', 'spices', 'cooking_essentials', 'rice'],
  },
  {
    id: 'r4',
    titleTa: 'மொறுமொறு நெத்திலி கருவாடு வறுவல் (Crispy Dried Nettili Fry)',
    titleEn: 'Crispy Jaffna Roasted Dried Anchovies Fry',
    prepTime: '15 mins',
    servings: '2-3 persons',
    difficultyTa: 'மிக எளிது',
    difficultyEn: 'Super Easy',
    icon: '🐟',
    descriptionTa: 'யாழ்ப்பாணத் தனி மிளகாய்த்தூள் மற்றும் மஞ்சள் தூள் தடவி மொறுமொறுப்பாக எண்ணெயில் பொரிக்கப்படும் நெத்திலி.',
    descriptionEn: 'Crispy fried dried anchovies tossed in Jaffna roasted chili powder, garlic, and curry leaves.',
    stepsTa: [
      'நெத்திலி கருவாட்டைத் தூய்மையாகக் கழுவி நீரை வடிக்கவும்.',
      'மஞ்சள் தூள் மற்றும் யாழ்ப்பாண மிளகாய்த்தூள் சிறிதளவு தூவி பிசறவும்.',
      'தேங்காய் எண்ணெயில் மொறுமொறுப்பாகும் வரை பொரித்து எடுக்கவும்.'
    ],
    stepsEn: [
      'Wash dried anchovies clean and pat completely dry.',
      'Coat evenly with pure turmeric and a dash of Jaffna roasted chili powder.',
      'Shallow fry in pure coconut oil with curry leaves until crisp and golden brown.'
    ],
    chefTipTa: 'பொரிக்கும் போது சிறிதளவு பூண்டுத் பற்களைத் தட்டிப் போட்டால் நறுமணம் தூக்கலாக இருக்கும்.',
    chefTipEn: 'Tossing crushed garlic pods during frying adds an unforgettable fragrant crunch.',
    requiredProductIds: ['p5', 'p3', 'p4', 'p8'],
    matchingCategories: ['dry_fish', 'spices', 'cooking_essentials'],
  },
  {
    id: 'r5',
    titleTa: 'யாழ்ப்பாணக் கட்டா கருவாட்டுச் சம்பல் (Spiced Katta Fish Sambal)',
    titleEn: 'Authentic Jaffna Katta Dry Fish Sambal',
    prepTime: '15 mins',
    servings: '4 persons',
    difficultyTa: 'எளிதானது',
    difficultyEn: 'Easy',
    icon: '🥘',
    descriptionTa: 'வறுத்த கட்டா கருவாடு, மிளகாய்த்தூள் மற்றும் வெங்காயம் சேர்த்து இடித்துச் செய்யப்படும் சுவையான காரச் சம்பல்.',
    descriptionEn: 'Spicy pounded dry fish sambal prepared with roasted Katta fish, chili flakes, and cold-pressed sesame oil.',
    stepsTa: [
      'கட்டா கருவாட்டுத் துண்டுகளை எண்ணெயில் பொரித்து எடுக்கவும்.',
      'சின்ன வெங்காயம், காய்ந்த மிளகாய்த்தூள் மற்றும் உப்பு சேர்த்து உரலில் ஒண்ணும் பாதியுமாக இடிக்கவும்.',
      'பொரித்த கருவாட்டைச் சேர்த்து இடித்து, கடைசியாக மரச்செக்கு நல்லெண்ணெய் விட்டுப் பிசறவும்.'
    ],
    stepsEn: [
      'Shallow fry thick Katta dry fish slices in a pan until golden.',
      'Coarsely pound red shallots, chili powder, and salt in a mortar and pestle.',
      'Add roasted dry fish, crush together, and drizzle with pure cold-pressed gingelly oil.'
    ],
    chefTipTa: 'இந்தச் சம்பல் சிவப்பு அரிசிச் சோறு மற்றும் பொன்னி அரிசிச் சோற்றுக்கு மிகச் சிறந்த ஜோடி!',
    chefTipEn: 'This dry sambal pairs fantastically with warm red rice or steaming Ponni rice.',
    requiredProductIds: ['p6', 'p3', 'p7', 'p1'],
    matchingCategories: ['dry_fish', 'spices', 'cooking_essentials', 'rice'],
  },
  {
    id: 'r6',
    titleTa: 'யாழ்ப்பாண மாலைத் தேநீர் விருந்து (Ceylon Tea & Murukku Combo)',
    titleEn: 'Classic Jaffna Afternoon Ceylon Tea & Snacks',
    prepTime: '10 mins',
    servings: '2-3 persons',
    difficultyTa: 'மிக எளிது',
    difficultyEn: 'Super Easy',
    icon: '🫖',
    descriptionTa: 'சுடச்சுட சீலோன் தேநீருடன் யாழ்ப்பாணத்து கை முறுக்கு மற்றும் அவித்த பயறு இணைந்த மாலைநேரச் சிற்றுண்டி.',
    descriptionEn: 'Classic Jaffna afternoon tea setup featuring freshly brewed Ceylon black tea with crisp rice murukku and boiled mung bean.',
    stepsTa: [
      'சீலோன் பிளாக் டீ தூளைக் கொதிநீரில் போட்டு கெட்டியாக டீ டிகாக்ஷன் எடுக்கவும்.',
      'அவித்த சிறுபயறுடன் தேங்காய்த் துருவல் சேர்த்து லேசாகத் தாளிக்கவும்.',
      'மொறுமொறுப்பான கை முறுக்குடன் சூடான தேநீரைப் பரிமாறி மகிழவும்.'
    ],
    stepsEn: [
      'Brew Ceylon BOP tea leaves in boiling water for a strong, fragrant aroma.',
      'Toss boiled green gram with fresh coconut shreds and pinch of salt.',
      'Serve alongside crispy Jaffna homemade rice murukku for a perfect island tea time.'
    ],
    chefTipTa: 'சீலோன் தேநீருக்கு ஏலக்காய் அல்லது இஞ்சி தட்டிப் போட்டால் பித்தத்தைத் தணிக்கும்.',
    chefTipEn: 'Adding crushed cardamom or ginger to Ceylon tea enhances freshness and digestion.',
    requiredProductIds: ['p12', 'p11', 'p9'],
    matchingCategories: ['beverages', 'snacks', 'grains'],
  },
];

/**
 * Get recipe suggestions matching a given product
 */
export function getRecipesForProduct(product: Product, allProducts: Product[] = []): JaffnaRecipe[] {
  // 1. Direct product ID matches
  const directMatches = JAFFNA_RECIPES.filter((r) =>
    r.requiredProductIds.includes(product.id)
  );

  // 2. Category matches
  const categoryMatches = JAFFNA_RECIPES.filter(
    (r) =>
      !directMatches.some((dm) => dm.id === r.id) &&
      r.matchingCategories?.includes(product.category)
  );

  const combined = [...directMatches, ...categoryMatches];

  // If no specific match, fallback to the first 2 recipes
  if (combined.length === 0) {
    return JAFFNA_RECIPES.slice(0, 2);
  }

  return combined;
}
