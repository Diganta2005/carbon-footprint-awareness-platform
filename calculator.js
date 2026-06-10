(function attachCalculator(globalScope) {
  const categoryLabels = {
    transport: "Transport",
    energy: "Home energy",
    diet: "Food",
    waste: "Waste"
  };

  function calculateFootprint({ weeklyCarKm, monthlyElectricity, dietFactor, weeklyWasteKg }) {
    const footprint = {
      transport: weeklyCarKm * 4.33 * 0.18,
      energy: monthlyElectricity * 0.82,
      diet: dietFactor * 30,
      waste: weeklyWasteKg * 4.33 * 0.45
    };

    const total = Object.values(footprint).reduce((sum, value) => sum + value, 0);
    const biggestCategory = Object.entries(footprint).sort((a, b) => b[1] - a[1])[0][0];

    return {
      footprint,
      total,
      biggestCategory,
      rating: getRating(total),
      recommendation: getRecommendation(biggestCategory)
    };
  }

  function getRating(total) {
    if (total < 180) return "Low impact";
    if (total < 320) return "Moderate impact";
    return "High impact";
  }

  function getRecommendation(category) {
    const recommendations = {
      transport: "Your largest area is transport. Try replacing two short car trips each week with shared or active travel.",
      energy: "Your largest area is home energy. Reduce idle power use and schedule heavy appliances for efficient use.",
      diet: "Your largest area is food. Add more plant-forward meals and plan portions to avoid waste.",
      waste: "Your largest area is waste. Reuse containers, repair items, compost scraps, and recycle correctly."
    };

    return recommendations[category];
  }

  const api = {
    categoryLabels,
    calculateFootprint,
    getRating,
    getRecommendation
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  globalScope.CarbonCalculator = api;
})(typeof window !== "undefined" ? window : globalThis);
