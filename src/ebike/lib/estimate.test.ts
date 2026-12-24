import assert from "node:assert/strict";
import { test } from "node:test";
import { laborRates, minimumServiceFee, rateLabel, serviceCategories } from "../data/services";
import { buildEstimate, estimateDetails, startingPriceLabel } from "./estimate";

test("service ids are unique", () => {
  const ids = serviceCategories.flatMap((category) => category.items.map((item) => item.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(serviceCategories.map((category) => category.id)).size, serviceCategories.length);
});

test("rates are flat: $30/hr mechanical, $50/hr electrical, free test rides", () => {
  assert.equal(laborRates.mechanical, 30);
  assert.equal(laborRates.electrical, 50);
  assert.ok(laborRates.electrical > laborRates.mechanical);
  assert.equal(laborRates.free, 0);
  assert.equal(rateLabel("mechanical"), "$30/hr");
  assert.equal(rateLabel("electrical"), "$50/hr");
  assert.equal(rateLabel("free"), "Free");
  assert.equal(minimumServiceFee, 20);
  const items = serviceCategories.flatMap((category) => category.items);
  assert.ok(items.some((item) => item.laborType === "mechanical"));
  assert.ok(items.some((item) => item.laborType === "electrical"));
  assert.ok(items.some((item) => item.id === "test-ride" && item.laborType === "free"));
  for (const item of items) {
    const label = startingPriceLabel(item.id, "standard");
    assert.ok(label.includes(rateLabel(item.laborType)), item.id);
    assert.equal(label, startingPriceLabel(item.id, "fat-cargo"), item.id);
  }
});

test("electrical diagnostics in one visit are counted once", () => {
  const estimate = buildEstimate("standard", ["display-codes", "throttle-pas", "controller-test"]);
  assert.ok(estimate);
  assert.deepEqual(
    estimate.lines.map((line) => line.id),
    ["display-codes"],
  );
  assert.equal(estimate.lines[0]?.rate, "$50/hr");
  assert.match(estimate.notes.join(" "), /covered in the same electrical diagnostic visit/);
  assert.deepEqual(estimate.categoryIds, ["electrical"]);
});

test("battery diagnostics collapse to one check", () => {
  const estimate = buildEstimate("standard", ["charger-diag", "voltage-load"]);
  assert.ok(estimate);
  assert.equal(estimate.lines.length, 1);
  assert.equal(estimate.lines[0]?.id, "charger-diag");
  assert.equal(estimate.lines[0]?.rate, "$50/hr");
});

test("a full tune-up absorbs brake adjustment and derailleur tuning", () => {
  const estimate = buildEstimate("standard", ["tuneup", "brake-adjust", "derailleur", "pads"]);
  assert.ok(estimate);
  assert.deepEqual(
    estimate.lines.map((line) => line.id),
    ["pads", "tuneup"],
  );
  assert.deepEqual(estimate.rates, ["Mechanical labor $30/hr", "Minimum service fee: $20 for the first hour, no matter the time"]);
  assert.match(estimate.notes.join(" "), /included in the full tune-up/);
  assert.match(estimate.notes.join(" "), /one brake/);
  assert.match(estimate.notes.join(" "), /test ride after a tune-up is free/);
  assert.deepEqual(estimate.categoryIds, ["brakes", "tuneup"]);
});

test("bike type does not change the hourly rate", () => {
  for (const bike of ["standard", "fat-cargo", "custom"]) {
    const flat = buildEstimate(bike, ["flat"]);
    const pads = buildEstimate(bike, ["pads"]);
    const hub = buildEstimate(bike, ["hub-setup"]);
    assert.equal(flat?.lines[0]?.rate, "$30/hr");
    assert.equal(pads?.lines[0]?.rate, "$30/hr");
    assert.equal(hub?.lines[0]?.rate, "$30/hr");
  }
});

test("mixed selections list both hourly rates and a free test ride", () => {
  const estimate = buildEstimate("standard", ["chain", "wiring-repair", "test-ride"]);
  assert.ok(estimate);
  assert.deepEqual(estimate.rates, ["Mechanical labor $30/hr", "Electrical labor $50/hr", "Minimum service fee: $20 for the first hour, no matter the time", "Test ride: Free"]);
  const details = estimateDetails(estimate);
  assert.match(details, /Chain: \$30\/hr/);
  assert.match(details, /Wiring harness repair: \$50\/hr/);
  assert.match(details, /Test ride: Free/);
});

test("a test ride alone is free", () => {
  const estimate = buildEstimate("standard", ["test-ride"]);
  assert.ok(estimate);
  assert.deepEqual(estimate.rates, ["Test ride: Free"]);
});

test("duplicate and unknown ids are ignored", () => {
  const estimate = buildEstimate("standard", ["chain", "chain", "not-a-job"]);
  assert.equal(estimate?.lines.length, 1);
  assert.equal(estimate?.lines[0]?.id, "chain");
});

test("an empty selection has no estimate", () => {
  assert.equal(buildEstimate("standard", []), null);
  assert.equal(buildEstimate("nope", ["missing"]), null);
});
