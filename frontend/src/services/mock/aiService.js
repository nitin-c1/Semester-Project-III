// Mock AI service simulating OpenAI/Gemini/Anthropic with 400-800ms delays
import { sleep } from '@/lib/utils';

export async function generateContentVariations({
  contentType,
  topic,
  tone = "Warm & Artisanal",
  language = "Hinglish",
  length = "Medium"
}) {
  await sleep(650);

  const cleanTopic = topic || "Festive Diwali Hampers & Eggless Cakes";

  if (contentType === "Instagram caption") {
    return [
      {
        id: `gen-${Date.now()}-1`,
        title: "Celebratory & Community Vibe",
        text: `Nothing brings Pune together like fresh aromas from the oven! 🪔✨ For this festive season, Sweet Crumbs is introducing our handcrafted specials featuring ${cleanTopic}.\n\nBaked fresh in Koregaon Park with 100% natural ingredients, zero artificial essences, and lots of love. Tap the link in our bio to book your hamper or drop by our FC Road outlet today! ❤️\n\nWhat are you most excited to try this festival? Tell us in the comments! 👇`,
        hashtags: "#SweetCrumbsPune #PuneBakery #PuneFoodies #KoregaonPark #FestiveSeason #ArtisanCakes #PuneEats",
        engagementScore: "96% predicted high engagement"
      },
      {
        id: `gen-${Date.now()}-2`,
        title: "Punchy & Direct Call-to-Action",
        text: `Pune dessert lovers, your festive cravings are covered! 🥐🔥 Introducing our exclusive batch for: ${cleanTopic}.\n\n✨ Limited 50 batches baked fresh daily\n✨ 100% Eggless options available\n✨ Same-day delivery across Pune & PCMC\n\nDM 'ORDER' now or click the bio link to get 10% off your first festive box with code FESTIVE10! 🎁📦`,
        hashtags: "#PuneFoodBlogger #ArtisanBaking #DiwaliGifts #PuneDessertLovers #CakesOfPune #HandmadeWithLove",
        engagementScore: "92% strong conversion potential"
      },
      {
        id: `gen-${Date.now()}-3`,
        title: "Warm Hinglish Storytelling",
        text: `Ek garam chai, and Sweet Crumbs ka freshly baked treat — that's Pune's sweetest monsoon & festive feeling! ☕🍰\n\nWe spent weeks perfecting our recipe for ${cleanTopic}, combining traditional flavors with European baking techniques. Pure butter, aromatic spices, and crunch in every bite.\n\nPre-orders are filling fast! WhatsApp us on +91 98230 45890 or order online. Khushiyan baanto! 🪔💫`,
        hashtags: "#HinglishVibes #PuneLife #MaharashtraFood #SweetCrumbsSpecial #PuneFestivals #MithaiAlternative",
        engagementScore: "94% high shareability"
      }
    ];
  } else if (contentType === "Hashtags") {
    return [
      {
        id: `gen-${Date.now()}-1`,
        title: "Pune Local Foodie Cluster",
        text: "#PuneBakery #PuneFoodies #PuneFoodBlogger #PuneEats #KoregaonParkPune #FCRoadPune #PuneCafes #MaharashtraFoodies #PuneDesserts",
        hashtags: "#PuneBakery #PuneFoodies #PuneEats #KoregaonPark #PuneCafes",
        engagementScore: "Optimal 30k - 150k reach pool"
      },
      {
        id: `gen-${Date.now()}-2`,
        title: "Festive & Gifting Niche",
        text: "#DiwaliHampersPune #CorporateGiftsPune #IndianFestivals2026 #DiwaliGifting #ArtisanalSweets #FestiveBakes #EgglessCakesPune #LuxuryHampers",
        hashtags: "#DiwaliHampersPune #CorporateGiftsPune #FestiveBakes #ArtisanalSweets",
        engagementScore: "High purchase intent tags"
      },
      {
        id: `gen-${Date.now()}-3`,
        title: "Artisanal & Sourdough Connoisseurs",
        text: "#SourdoughPune #WildFerment #RealBreadCampaign #BakersOfInstagram #PureButterCroissant #BriochePune #FrenchPatisserieIndia",
        hashtags: "#SourdoughPune #RealBreadCampaign #BakersOfInstagram #FrenchPatisserieIndia",
        engagementScore: "Loyal foodie community reach"
      }
    ];
  } else if (contentType === "SMS") {
    return [
      {
        id: `gen-${Date.now()}-1`,
        title: "Standard VIP Notification",
        text: `Namaste {{name}}! Sweet Crumbs Pune is ready with ${cleanTopic}. Pre-order now & enjoy 15% Early Bird off with code FESTIVE15: sweetcrumbs.in/offer`,
        charCount: 153,
        segments: 1
      },
      {
        id: `gen-${Date.now()}-2`,
        title: "Urgent Flash SMS",
        text: `Flash treat {{name}}! Show this SMS at Sweet Crumbs FC Road for a complimentary muffin on any purchase over Rs. 350 today. Valid till 8 PM! Opt-out: bit.ly/unsub`,
        charCount: 159,
        segments: 1
      },
      {
        id: `gen-${Date.now()}-3`,
        title: "Corporate / Gifting Inquiry",
        text: `Hi {{name}}, planning gifts for your team or family? Check Sweet Crumbs handcrafted hamper brochure: sweetcrumbs.in/hampers or call +91 98230 45890.`,
        charCount: 151,
        segments: 1
      }
    ];
  } else if (contentType === "Email") {
    return [
      {
        id: `gen-${Date.now()}-1`,
        title: "Festive Catalog Announcement",
        subject: `Namaste {{name}} 🪔 ${cleanTopic} is here to brighten your celebrations!`,
        previewText: "Handcrafted pure butter bakes, mawa specials, and luxury gifting boxes...",
        text: `Dear {{name}},\n\nFestivals in Pune are all about heartfelt warmth, laughter, and sharing the very best treats with the people who matter most.\n\nAt Sweet Crumbs, we are thrilled to unveil our limited seasonal edition: ${cleanTopic}.\n\nEvery box is packed with care, featuring:\n- 100% pure Indapur cow ghee and Belgian chocolate\n- Freshly baked upon order confirmation\n- Elegant, gold-embossed keepsake gift packaging\n- Handwritten festive greeting card included\n\nUse code FESTIVE15 for flat 15% off on all pre-orders before October 15th.\n\nWarm regards,\nChef Priya Sharma\nSweet Crumbs Bakery, Koregaon Park & FC Road`,
        engagementScore: "预计 42% Open Rate, 18% Click-through"
      },
      {
        id: `gen-${Date.now()}-2`,
        title: "Weekend Indulgence Newsletter",
        subject: `Sweeten your weekend, {{name}}! Fresh out of the oven in Koregaon Park 🥐`,
        previewText: "Sourdough bread drops, warm cinnamon rolls, and chef specials inside...",
        text: `Hello {{name}},\n\nStart your weekend on a delightful note! We've just pulled fresh batches of ${cleanTopic} from our stone deck ovens.\n\nWhether you are hosting friends in Kothrud or enjoying a quiet breakfast in Koregaon Park, treat yourself to real artisanal baking.\n\nDrop by before 2 PM for warm loaves or order doorstep delivery via our direct store link.\n\nHappy Weekend!\nTeam Sweet Crumbs`,
        engagementScore: "预计 38% Open Rate, 14% Click-through"
      }
    ];
  } else {
    // Ad Copy
    return [
      {
        id: `gen-${Date.now()}-1`,
        title: "Meta / Instagram Sponsored Ad",
        text: `Pune's favorite artisanal bakery is taking festive pre-orders! ✨ Skip generic sweets this season. Gift handcrafted hampers with pure ghee mawa cakes and Belgian dark truffles.\n\n👉 Pre-order today & save 15% with code PUNE15. Fast delivery across Pune!`,
        hashtags: "#Sponsored #PuneBakery #FestiveGifts",
        engagementScore: "High CTR Expected (3.8%)"
      },
      {
        id: `gen-${Date.now()}-2`,
        title: "Google / Local Search Ad",
        text: `Handcrafted Cakes & Hampers in Pune | Sweet Crumbs Bakery\nFreshly baked daily in Koregaon Park & FC Road. 100% Eggless options available. 4.9★ rated by 2,000+ Pune food lovers. Order online now!`,
        hashtags: "",
        engagementScore: "High Quality Score (8/10)"
      }
    ];
  }
}

export async function generatePosterIdeas({ prompt, style = "Festive", size = "Post 1:1" }) {
  await sleep(750);

  const styleColors = {
    Festive: { bg: "#FFF8F0", accent: "#F59E0B", text: "#78350F" },
    Minimal: { bg: "#F8FAFC", accent: "#475569", text: "#0F172A" },
    Bold: { bg: "#4F46E5", accent: "#FDE047", text: "#FFFFFF" },
    Elegant: { bg: "#1E1B4B", accent: "#FB7185", text: "#FFFFFF" },
  };

  const selectedPalette = styleColors[style] || styleColors.Festive;

  return [
    {
      id: `ai-poster-${Date.now()}-1`,
      title: `${style} Edition: ${prompt || "Festive Celebration"}`,
      style,
      size,
      headline: prompt ? `${prompt.toUpperCase()}! 🪔` : "FESTIVE SPECIALS ARE HERE! ✨",
      subtext: "Handcrafted pure butter bakes by Chef Priya",
      imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80",
      colors: selectedPalette
    },
    {
      id: `ai-poster-${Date.now()}-2`,
      title: `${style} Edition: Artisan Delight`,
      style,
      size,
      headline: "SWEET CRUMBS ARTISAN BATCH 🥐",
      subtext: "Freshly baked every morning in Koregaon Park",
      imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
      colors: selectedPalette
    },
    {
      id: `ai-poster-${Date.now()}-3`,
      title: `${style} Edition: Chef's Gold Reserve`,
      style,
      size,
      headline: "100% EGGLESS LUXURY CAKES 🎂",
      subtext: "Pre-order for birthdays & celebrations",
      imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
      colors: selectedPalette
    },
    {
      id: `ai-poster-${Date.now()}-4`,
      title: `${style} Edition: Weekend Treat`,
      style,
      size,
      headline: "FLAT 15% OFF EARLY BIRD CODE: FESTIVE15 🎁",
      subtext: "Doorstep delivery across Pune & PCMC",
      imageUrl: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80",
      colors: selectedPalette
    }
  ];
}

export async function rewriteHeadline(currentHeadline) {
  await sleep(450);
  const options = [
    `Experience Pune's Most Loved ${currentHeadline || 'Artisanal Bakes'}! ✨`,
    `Handcrafted With Love: ${currentHeadline || 'Sweet Treats for Every Celebration'} 🪔`,
    `Pre-Orders Now Open: ${currentHeadline || 'Fresh Festive Hampers'} 🥐`,
    `Taste Pure Perfection with ${currentHeadline || 'Sweet Crumbs Specials'}! 🍰`
  ];
  return options[Math.floor(Math.random() * options.length)];
}

export async function suggestColorPalettes() {
  await sleep(400);
  return [
    { name: "Royal Diwali Gold", bg: "#1A102F", primary: "#F59E0B", accent: "#FCD34D", text: "#FFFFFF" },
    { name: "Pistachio & Warm Cream", bg: "#F4F7F2", primary: "#15803D", accent: "#86EFAC", text: "#14532D" },
    { name: "Artisan Sourdough & Slate", bg: "#FAF8F5", primary: "#4F46E5", accent: "#FB923C", text: "#1E293B" },
    { name: "Belgian Dark Ganache", bg: "#181414", primary: "#E11D48", accent: "#FDA4AF", text: "#FFF1F2" }
  ];
}
