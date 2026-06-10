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

function calculateFootprint() {
  const weeklyCarKm = Number(formInputs.carKm.value);
  const monthlyElectricity = Number(formInputs.electricityKwh.value);
  const dietFactor = Number(formInputs.dietType.value);
  const weeklyWasteKg = Number(formInputs.wasteKg.value);

  const result = CarbonCalculator.calculateFootprint({
    weeklyCarKm,
    monthlyElectricity,
    dietFactor,
    weeklyWasteKg
  });

  outputs.car.value = weeklyCarKm;
  outputs.electricity.value = monthlyElectricity;
  outputs.waste.value = weeklyWasteKg;
  outputs.total.textContent = Math.round(result.total);
  outputs.rating.textContent = result.rating;
  outputs.recommendation.textContent = result.recommendation;
  renderBars(result.footprint, result.total);
}

function renderBars(footprint, total) {
  outputs.bars.innerHTML = "";

  Object.entries(footprint).forEach(([key, value]) => {
    const row = document.createElement("div");
    row.className = "bar-row";

    const meta = document.createElement("div");
    meta.className = "bar-meta";
    meta.innerHTML = `<span>${CarbonCalculator.categoryLabels[key]}</span><strong>${Math.round(value)} kg</strong>`;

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
