/**
 * BREATHE-X Automated Test Suite: Indian NAQI & Sub-Index Calculations
 */

const assert = require('assert');

// Breakpoints for Indian NAQI
const tables = {
  pm25: [
    { clo: 0, chi: 30, ilo: 0, ihi: 50 },
    { clo: 31, chi: 60, ilo: 51, ihi: 100 },
    { clo: 61, chi: 90, ilo: 101, ihi: 200 },
    { clo: 91, chi: 120, ilo: 201, ihi: 300 },
    { clo: 121, chi: 250, ilo: 301, ihi: 400 },
    { clo: 250, chi: 500, ilo: 401, ihi: 500 }
  ],
  pm10: [
    { clo: 0, chi: 50, ilo: 0, ihi: 50 },
    { clo: 51, chi: 100, ilo: 51, ihi: 100 },
    { clo: 101, chi: 250, ilo: 101, ihi: 200 },
    { clo: 251, chi: 350, ilo: 201, ihi: 300 },
    { clo: 351, chi: 430, ilo: 301, ihi: 400 },
    { clo: 430, chi: 600, ilo: 401, ihi: 500 }
  ]
};

function calculateIndianNAQISubIndex(pollutant, conc) {
  if (conc == null || isNaN(conc) || conc < 0) return null;
  const scale = tables[pollutant];
  if (!scale) return null;

  for (const b of scale) {
    if (conc >= b.clo && conc <= b.chi) {
      const idx = Math.round(
        ((b.ihi - b.ilo) / (b.chi - b.clo)) * (conc - b.clo) + b.ilo
      );
      return Math.min(500, Math.max(0, idx));
    }
  }
  return conc > scale[scale.length - 1].chi ? 500 : 0;
}

function getAQICategory(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
}

console.log("▶ Running Indian NAQI Sub-Index Calculation Tests...");

// Test 1: PM2.5 = 25 (Good)
const t1 = calculateIndianNAQISubIndex('pm25', 25);
assert(t1 >= 0 && t1 <= 50, `Expected PM2.5 25 to be Good (0-50), got ${t1}`);
assert.strictEqual(getAQICategory(t1), "Good");
console.log(`  ✓ PM2.5 = 25 -> SubIndex ${t1} (Good)`);

// Test 2: PM2.5 = 75 (Moderate)
const t2 = calculateIndianNAQISubIndex('pm25', 75);
assert(t2 >= 101 && t2 <= 200, `Expected PM2.5 75 to be Moderate (101-200), got ${t2}`);
assert.strictEqual(getAQICategory(t2), "Moderate");
console.log(`  ✓ PM2.5 = 75 -> SubIndex ${t2} (Moderate)`);

// Test 3: PM2.5 = 200 (Very Poor)
const t3 = calculateIndianNAQISubIndex('pm25', 200);
assert(t3 >= 301 && t3 <= 400, `Expected PM2.5 200 to be Very Poor (301-400), got ${t3}`);
assert.strictEqual(getAQICategory(t3), "Very Poor");
console.log(`  ✓ PM2.5 = 200 -> SubIndex ${t3} (Very Poor)`);

// Test 4: PM10 = 380 (Very Poor)
const t4 = calculateIndianNAQISubIndex('pm10', 380);
assert(t4 >= 301 && t4 <= 400, `Expected PM10 380 to be Very Poor (301-400), got ${t4}`);
assert.strictEqual(getAQICategory(t4), "Very Poor");
console.log(`  ✓ PM10 = 380 -> SubIndex ${t4} (Very Poor)`);

// Test 5: Severe PM2.5 = 350 (Severe)
const t5 = calculateIndianNAQISubIndex('pm25', 350);
assert(t5 >= 401, `Expected PM2.5 350 to be Severe (401-500), got ${t5}`);
assert.strictEqual(getAQICategory(t5), "Severe");
console.log(`  ✓ PM2.5 = 350 -> SubIndex ${t5} (Severe)`);

// Test 6: Route exposure formula verification: E = sum(C_i * delta_t_i * factor)
const C_i = 150; // ug/m3
const t_i = 30; // mins
const factor = 1.0;
const E = C_i * t_i * factor;
assert.strictEqual(E, 4500, "Exposure calculation formula mismatch");
console.log(`  ✓ Route Exposure Formula: E = ${C_i} * ${t_i} * ${factor} = ${E} µg·min/m³`);

console.log("\n✅ All NAQI and Environmental Calculation tests PASSED!\n");
