import assert from "node:assert/strict";
import { test } from "node:test";
import { getServiceItem, serviceCategories } from "../data/services";
import { roundToFive } from "./format";
import { buildEstimate } from "./estimate";

test("service ids are unique", () => {
  const ids = serviceCategories.flatMap((category) => category.items.map((item) => item.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(serviceCategories.map((category) => category.id)).size, serviceCategories.length);
});

test("fat-tire rates are higher than the standard rate", () => {
  for (const category of serviceCategories) {
    for (const item of category.items) {
      if (item.fatLabor !== undefined) assert.ok(item.fatLabor > item.startingLabor);
    }
  }
});

test("electrical diagnostics in one visit charge the higher rate only", () => {
  const estimate = buildEstimate("standard", ["display-codes", "throttle-pas", "controller-test"]);
  const controller = getServiceItem("controller-test");
  assert.ok(estimate);
  assert.ok(controller);
  assert.deepEqual(
    estimate.lines.map((line) => line.id),
    ["controller-test"],
  );
  assert.equal(estimate.lines[0]?.amount, controller.item.startingLabor);
  assert.match(estimate.notes.join(" "), /covered in the same electrical diagnostic visit/);
  assert.deepEqual(estimate.categoryIds, ["electrical"]);
});

test("battery diagnostics collapse to the higher check", () => {
  const estimate = buildEstimate("standard", ["charger-diag", "voltage-load"]);
  const load = getServiceItem("voltage-load");
  assert.ok(estimate);
  assert.ok(load);
  assert.equal(estimate.lines.length, 1);
  assert.equal(estimate.lines[0]?.id, "voltage-load");
  assert.equal(estimate.lines[0]?.amount, load.item.startingLabor);
});

test("a full tune-up absorbs brake adjustment and derailleur tuning", () => {
  const estimate = buildEstimate("standard", ["tuneup", "brake-adjust", "derailleur", "pads"]);
  const tuneup = getServiceItem("tuneup");
  const pads = getServiceItem("pads");
  assert.ok(estimate);
  assert.ok(tuneup);
  assert.ok(pads);
  assert.deepEqual(
    estimate.lines.map((line) => line.id),
    ["pads", "tuneup"],
  );
  assert.equal(
    estimate.low,
    tuneup.item.startingLabor + pads.item.startingLabor,
  );
  assert.match(estimate.notes.join(" "), /included in the full tune-up/);
  assert.match(estimate.notes.join(" "), /one brake/);
  assert.deepEqual(estimate.categoryIds, ["brakes", "tuneup"]);
});

test("fat-tire flats use the heavier rate and do not also take the percent add-on", () => {
  const flat = getServiceItem("flat");
  const estimate = buildEstimate("fat-cargo", ["flat"]);
  assert.ok(flat);
  assert.ok(estimate);
  assert.equal(estimate.lines[0]?.amount, flat.item.fatLabor);
  assert.equal(estimate.low, flat.item.fatLabor);
  assert.equal(estimate.high, roundToFive((flat.item.fatLabor ?? 0) * 1.15));
});

test("fat-tire bikes add 20% to jobs that have a single rate", () => {
  const pads = getServiceItem("pads");
  const estimate = buildEstimate("fat-cargo", ["pads"]);
  assert.ok(pads);
  assert.ok(estimate);
  const expected = Math.round(pads.item.startingLabor * 1.2);
  assert.equal(estimate.lines[0]?.amount, expected);
  assert.match(estimate.lines[0]?.detail ?? "", /20%/);
});

test("custom bikes use the heavier wheel rate and 15% on other shop jobs", () => {
  const flat = getServiceItem("flat");
  const pads = getServiceItem("pads");
  const wheels = buildEstimate("custom", ["flat"]);
  const brakes = buildEstimate("custom", ["pads"]);
  assert.ok(flat?.item.fatLabor);
  assert.ok(pads);
  assert.equal(wheels?.lines[0]?.amount, flat.item.fatLabor);
  assert.equal(brakes?.lines[0]?.amount, Math.round(pads.item.startingLabor * 1.15));
});

test("custom installation labor is not given a second bike-type multiplier", () => {
  const hub = getServiceItem("hub-setup");
  const estimate = buildEstimate("custom", ["hub-setup"]);
  assert.ok(hub);
  assert.ok(estimate);
  assert.equal(estimate.low, hub.item.startingLabor);
  assert.equal(estimate.high, roundToFive(hub.item.startingLabor * 1.5));
  assert.match(estimate.notes.join(" "), /starting point/);
});

test("variable repairs use the wider range and fixed jobs use the narrow one", () => {
  const wiring = getServiceItem("wiring-repair");
  const chain = getServiceItem("chain");
  const variable = buildEstimate("standard", ["wiring-repair"]);
  const fixed = buildEstimate("standard", ["chain"]);
  assert.ok(wiring);
  assert.ok(chain);
  assert.equal(variable?.high, roundToFive(wiring.item.startingLabor * 1.35));
  assert.equal(fixed?.high, roundToFive(chain.item.startingLabor * 1.15));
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
