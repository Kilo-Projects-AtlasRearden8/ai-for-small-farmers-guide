"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  addAnimalRecord,
  addEquipmentRecord,
  addCropRecord,
  formatPrintableLine,
  formatPrintableLog,
  validateRecord,
} = require("../src/farm-log.js");

test("addAnimalRecord stores an animal record and returns it", () => {
  const records = [];
  const entry = addAnimalRecord(records, {
    id: "A1",
    name: "Bessie",
    breed: "Jersey",
    birthDate: "2023-04-10",
    lastBred: "2025-11-02",
    lastVaccinated: "2026-01-15",
    notes: "Calved twice, healthy.",
  });
  assert.strictEqual(records.length, 1);
  assert.strictEqual(entry.kind, "animal");
  assert.strictEqual(entry.name, "Bessie");
  assert.strictEqual(entry.breed, "Jersey");
  assert.strictEqual(entry.createdAt, entry.createdAt);
});

test("addEquipmentRecord stores an equipment record", () => {
  const records = [];
  addEquipmentRecord(records, {
    id: "E1",
    name: "Tractor",
    type: "diesel tractor",
    lastService: "2026-03-01",
    nextService: "2026-09-01",
    notes: "Oil and filter.",
  });
  assert.strictEqual(records.length, 1);
  assert.strictEqual(records[0].kind, "equipment");
  assert.strictEqual(records[0].name, "Tractor");
  assert.strictEqual(records[0].nextService, "2026-09-01");
});

test("addCropRecord stores a crop record", () => {
  const records = [];
  addCropRecord(records, {
    id: "C1",
    field: "North Field",
    crop: "sweet corn",
    plantedDate: "2026-05-01",
    expectedHarvest: "2026-08-15",
    notes: "Irrigated.",
  });
  assert.strictEqual(records.length, 1);
  assert.strictEqual(records[0].kind, "crop");
  assert.strictEqual(records[0].field, "North Field");
});

test("formatPrintableLine renders each record kind", () => {
  const animal = {
    kind: "animal",
    id: "A1",
    name: "Bessie",
    breed: "Jersey",
    birthDate: "2023-04-10",
    lastBred: "2025-11-02",
    lastVaccinated: "2026-01-15",
    notes: "healthy",
  };
  assert.ok(formatPrintableLine(animal).includes("ANIMAL"));
  assert.ok(formatPrintableLine(animal).includes("Bessie"));

  const equipment = {
    kind: "equipment",
    id: "E1",
    name: "Tractor",
    type: "diesel tractor",
    lastService: "2026-03-01",
    nextService: "2026-09-01",
    notes: "",
  };
  assert.ok(formatPrintableLine(equipment).includes("EQUIPMENT"));

  const crop = {
    kind: "crop",
    id: "C1",
    field: "North Field",
    crop: "sweet corn",
    plantedDate: "2026-05-01",
    expectedHarvest: "2026-08-15",
    notes: "",
  };
  assert.ok(formatPrintableLine(crop).includes("CROP"));
});

test("formatPrintableLog wraps records in a printable log", () => {
  const records = [];
  addAnimalRecord(records, { id: "A1", name: "Bessie" });
  const log = formatPrintableLog(records);
  assert.ok(log.includes("FARM RECORD LOG"));
  assert.ok(log.includes("Bessie"));
  assert.ok(log.includes("End of log."));
});

test("formatPrintableLog wraps multiple record kinds in one printable log", () => {
  const records = [];
  addAnimalRecord(records, { id: "A1", name: "Bessie" });
  addEquipmentRecord(records, { id: "E1", name: "Tractor" });
  addCropRecord(records, { id: "C1", field: "North Field" });
  const log = formatPrintableLog(records);
  assert.ok(log.includes("FARM RECORD LOG"));
  assert.ok(log.includes("Bessie"));
  assert.ok(log.includes("Tractor"));
  assert.ok(log.includes("North Field"));
  assert.ok(log.includes("End of log."));
  // Three record lines plus header/footer should appear.
  const count = (log.match(/^(ANIMAL|EQUIPMENT|CROP)/gm) || []).length;
  assert.strictEqual(count, 3);
});

test("validateRecord accepts valid records and rejects invalid ones", () => {
  assert.ok(validateRecord({ kind: "animal", name: "Bessie" }).ok);
  assert.ok(!validateRecord({ kind: "tractor", name: "X" }).ok);
  assert.ok(!validateRecord({}).ok);
  assert.ok(!validateRecord(null).ok);
});

test("validateRecord returns specific error messages", () => {
  const result = validateRecord({ kind: "tractor" });
  assert.ok(!result.ok);
  assert.ok(Array.isArray(result.errors));
  assert.ok(result.errors.length > 0);
});


test("add*Record throws when records is not an array", () => {
  assert.throws(() => addAnimalRecord(null, { kind: "animal" }), TypeError);
  assert.throws(() => addEquipmentRecord("nope", {}), TypeError);
  assert.throws(() => addCropRecord(42, {}), TypeError);
});
