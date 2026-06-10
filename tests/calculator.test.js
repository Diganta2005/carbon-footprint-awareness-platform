const test = require("node:test");
const assert = require("node:assert/strict");
const {
  calculateFootprint,
  getRating,
  getRecommendation
} = require("../calculator");

test("calculates category emissions and total footprint", () => {
  const result = calculateFootprint({
    weeklyCarKm: 80,
    monthlyElectricity: 160,
    dietFactor: 1.2,
    weeklyWasteKg: 8
  });

  assert.equal(Math.round(result.footprint.transport), 62);
  assert.equal(Math.round(result.footprint.energy), 131);
  assert.equal(Math.round(result.footprint.diet), 36);
  assert.equal(Math.round(result.footprint.waste), 16);
  assert.equal(Math.round(result.total), 245);
});

test("assigns the correct impact rating", () => {
  assert.equal(getRating(120), "Low impact");
  assert.equal(getRating(240), "Moderate impact");
  assert.equal(getRating(420), "High impact");
});

test("returns a recommendation for the highest emission category", () => {
  const result = calculateFootprint({
    weeklyCarKm: 15,
    monthlyElectricity: 500,
    dietFactor: 0.55,
    weeklyWasteKg: 4
  });

  assert.equal(result.biggestCategory, "energy");
  assert.match(getRecommendation(result.biggestCategory), /home energy/i);
});
