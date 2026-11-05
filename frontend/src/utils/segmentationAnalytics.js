// Advanced analytics engine for customer segmentation by Age, Gender, Areas, and Value
export function computeSegmentationMetrics(customers = []) {
  if (!customers || customers.length === 0) {
    return {
      totalCount: 0,
      avgAge: 0,
      totalSpend: 0,
      avgSpend: 0,
      avgPurchases: 0,
      ageStats: [],
      genderStats: [],
      areaStats: [],
      personaStats: [],
      crossTabAgeGender: [],
      dominantGender: null,
      dominantAgeGroup: null,
      topArea: null,
      aiInsights: [],
    };
  }

  const totalCount = customers.length;
  let totalAgeSum = 0;
  let totalSpendSum = 0;
  let totalPurchasesSum = 0;

  // Age group buckets
  const AGE_ORDER = ['Under 18', '18-24', '25-34', '35-44', '45-54', '55-64', '65+'];
  const ageMap = {};
  AGE_ORDER.forEach((g) => {
    ageMap[g] = { count: 0, totalSpend: 0, totalPurchases: 0 };
  });

  // Gender map
  const genderMap = {
    Female: { count: 0, totalSpend: 0 },
    Male: { count: 0, totalSpend: 0 },
    'Non-Binary': { count: 0, totalSpend: 0 },
    Other: { count: 0, totalSpend: 0 },
  };

  // Area map
  const areaMap = {};

  // Persona map
  const personaMap = {};

  // Cross tab age x gender
  const crossTab = {};

  customers.forEach((c) => {
    const age = Number(c.age) || 0;
    const spend = Number(c.spend) || 0;
    const purchases = Number(c.purchases) || 1;
    const gender = c.gender || 'Other';
    const area = c.area || 'Unknown Area';
    const ageGroup = c.ageGroup || '25-34';
    const persona = c.segmentTag || 'Active Regular';

    totalAgeSum += age;
    totalSpendSum += spend;
    totalPurchasesSum += purchases;

    // Age
    if (!ageMap[ageGroup]) {
      ageMap[ageGroup] = { count: 0, totalSpend: 0, totalPurchases: 0 };
    }
    ageMap[ageGroup].count += 1;
    ageMap[ageGroup].totalSpend += spend;
    ageMap[ageGroup].totalPurchases += purchases;

    // Gender
    if (!genderMap[gender]) {
      genderMap[gender] = { count: 0, totalSpend: 0 };
    }
    genderMap[gender].count += 1;
    genderMap[gender].totalSpend += spend;

    // Area
    if (!areaMap[area]) {
      areaMap[area] = { count: 0, totalSpend: 0, totalPurchases: 0 };
    }
    areaMap[area].count += 1;
    areaMap[area].totalSpend += spend;
    areaMap[area].totalPurchases += purchases;

    // Persona
    if (!personaMap[persona]) {
      personaMap[persona] = { count: 0, totalSpend: 0 };
    }
    personaMap[persona].count += 1;
    personaMap[persona].totalSpend += spend;

    // Cross tab
    const crossKey = `${ageGroup}__${gender}`;
    crossTab[crossKey] = (crossTab[crossKey] || 0) + 1;
  });

  const avgAge = Math.round(totalAgeSum / totalCount);
  const avgSpend = Math.round(totalSpendSum / totalCount);
  const avgPurchases = (totalPurchasesSum / totalCount).toFixed(1);

  // Format Age Stats
  const ageStats = Object.keys(ageMap)
    .filter((k) => ageMap[k].count > 0)
    .map((k) => ({
      ageGroup: k,
      count: ageMap[k].count,
      percentage: Math.round((ageMap[k].count / totalCount) * 100),
      totalSpend: ageMap[k].totalSpend,
      avgSpend: Math.round(ageMap[k].totalSpend / ageMap[k].count),
      avgPurchases: (ageMap[k].totalPurchases / ageMap[k].count).toFixed(1),
    }));

  // Format Gender Stats
  const genderStats = Object.keys(genderMap)
    .filter((k) => genderMap[k].count > 0)
    .map((k) => ({
      gender: k,
      count: genderMap[k].count,
      percentage: Math.round((genderMap[k].count / totalCount) * 100),
      totalSpend: genderMap[k].totalSpend,
      avgSpend: Math.round(genderMap[k].totalSpend / genderMap[k].count),
    }))
    .sort((a, b) => b.count - a.count);

  // Format Area Stats
  const areaStats = Object.keys(areaMap)
    .map((k) => ({
      area: k,
      count: areaMap[k].count,
      percentage: Math.round((areaMap[k].count / totalCount) * 100),
      totalSpend: areaMap[k].totalSpend,
      avgSpend: Math.round(areaMap[k].totalSpend / areaMap[k].count),
    }))
    .sort((a, b) => b.count - a.count);

  // Format Persona Stats
  const personaStats = Object.keys(personaMap)
    .map((k) => ({
      persona: k,
      count: personaMap[k].count,
      percentage: Math.round((personaMap[k].count / totalCount) * 100),
      totalSpend: personaMap[k].totalSpend,
      avgSpend: Math.round(personaMap[k].totalSpend / personaMap[k].count),
    }))
    .sort((a, b) => b.count - a.count);

  // Dominant attributes
  const dominantAgeGroup = [...ageStats].sort((a, b) => b.count - a.count)[0] || null;
  const dominantGender = genderStats[0] || null;
  const topArea = areaStats[0] || null;

  // Cross tab array for grouped bars
  const crossTabAgeGender = ageStats.map((item) => {
    return {
      ageGroup: item.ageGroup,
      Female: crossTab[`${item.ageGroup}__Female`] || 0,
      Male: crossTab[`${item.ageGroup}__Male`] || 0,
      Other: (crossTab[`${item.ageGroup}__Non-Binary`] || 0) + (crossTab[`${item.ageGroup}__Other`] || 0),
    };
  });

  // Dynamic AI Insights Generation
  const aiInsights = [];

  if (dominantAgeGroup) {
    aiInsights.push({
      type: 'age',
      title: `Dominant Demographic: ${dominantAgeGroup.ageGroup} Years`,
      badge: `${dominantAgeGroup.percentage}% of Audience`,
      description: `Customers in the ${dominantAgeGroup.ageGroup} bracket form your primary customer base with an average spend of ₹${dominantAgeGroup.avgSpend.toLocaleString('en-IN')}. Focus WhatsApp & Instagram messaging on their lifestyle preferences.`,
      recommendedAction: `Create a targeted campaign for ${dominantAgeGroup.ageGroup}`,
    });
  }

  if (dominantGender) {
    aiInsights.push({
      type: 'gender',
      title: `${dominantGender.gender} Audience Driving Engagement`,
      badge: `${dominantGender.percentage}% Representation`,
      description: `${dominantGender.gender} customers generate ₹${dominantGender.totalSpend.toLocaleString('en-IN')} in total revenue with ₹${dominantGender.avgSpend.toLocaleString('en-IN')} average cart size.`,
      recommendedAction: `Target ${dominantGender.gender} cohort with curated bundle deals`,
    });
  }

  if (topArea) {
    aiInsights.push({
      type: 'area',
      title: `Top Geographic Hotspot: ${topArea.area}`,
      badge: `${topArea.percentage}% Density`,
      description: `${topArea.area} is your highest density market (${topArea.count} buyers). Prioritize localized delivery offers, event popups, and pin-code specific promotions here.`,
      recommendedAction: `Deploy localized promotion for ${topArea.area}`,
    });
  }

  // Find highest spending age group
  const highestSpendAge = [...ageStats].sort((a, b) => b.avgSpend - a.avgSpend)[0];
  if (highestSpendAge && highestSpendAge.ageGroup !== dominantAgeGroup?.ageGroup) {
    aiInsights.push({
      type: 'value',
      title: `High LTV Opportunity in ${highestSpendAge.ageGroup}`,
      badge: `₹${highestSpendAge.avgSpend.toLocaleString('en-IN')} Avg Spend`,
      description: `While not the largest group, ${highestSpendAge.ageGroup} buyers have the highest basket value. Upselling premium items or VIP loyalty rewards will maximize margin.`,
      recommendedAction: `Launch VIP Exclusive Offer for ${highestSpendAge.ageGroup}`,
    });
  }

  return {
    totalCount,
    avgAge,
    totalSpend: totalSpendSum,
    avgSpend,
    avgPurchases,
    ageStats,
    genderStats,
    areaStats,
    personaStats,
    crossTabAgeGender,
    dominantGender,
    dominantAgeGroup,
    topArea,
    aiInsights,
  };
}
