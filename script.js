const formInputs = {
  carKm: document.querySelector("#carKm"),
  electricityKwh: document.querySelector("#electricityKwh"),
  dietType: document.querySelector("#dietType"),
  wasteKg: document.querySelector("#wasteKg")
};

const outputs = {
  car: document.querySelector("#carOutput"),
  electricity: document.querySelector("#electricityOutput"),
  waste: document.querySelector("#wasteOutput"),
  total: document.querySelector("#totalScore"),
  rating: document.querySelector("#rating"),
  bars: document.querySelector("#bars"),
  recommendation: document.querySelector("#recommendation")
};

const categoryLabels = {
  transport: "Transport",
  energy: "Home energy",
  diet: "Food",
  waste: "Waste"
};

function calculateFootprint() {
  const weeklyCarKm = Number(formInputs.carKm.value);
  const monthlyElectricity = Number(formInputs.electricityKwh.value);
  const dietFactor = Number(formInputs.dietType.value);
  const weeklyWasteKg = Number(formInputs.wasteKg.value);

  const footprint = {
    transport: weeklyCarKm * 4.33 * 0.18,
    energy: monthlyElectricity * 0.82,
    diet: dietFactor * 30,
    waste: weeklyWasteKg * 4.33 * 0.45
  };

  const total = Object.values(footprint).reduce((sum, value) => sum + value, 0);
  const biggestCategory = Object.entries(footprint).sort((a, b) => b[1] - a[1])[0][0];

  outputs.car.value = weeklyCarKm;
  outputs.electricity.value = monthlyElectricity;
  outputs.waste.value = weeklyWasteKg;
  outputs.total.textContent = Math.round(total);
  outputs.rating.textContent = getRating(total);
  outputs.recommendation.textContent = getRecommendation(biggestCategory);
  renderBars(footprint, total);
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

function renderBars(footprint, total) {
  outputs.bars.innerHTML = "";

  Object.entries(footprint).forEach(([key, value]) => {
    const row = document.createElement("div");
    row.className = "bar-row";

    const meta = document.createElement("div");
    meta.className = "bar-meta";
    meta.innerHTML = `<span>${categoryLabels[key]}</span><strong>${Math.round(value)} kg</strong>`;

    const track = document.createElement("div");
    track.className = "bar-track";

    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${Math.max((value / total) * 100, 4)}%`;

    track.appendChild(fill);
    row.append(meta, track);
    outputs.bars.appendChild(row);
  });
}

Object.values(formInputs).forEach((input) => {
  input.addEventListener("input", calculateFootprint);
});

calculateFootprint();
