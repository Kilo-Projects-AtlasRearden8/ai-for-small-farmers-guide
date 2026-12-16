"use strict";

// A small, dependency-free record-log helper for small farmers.
// It stores animal, equipment, and crop records in memory and formats them
// as plain-text printable log lines. All processing is local and offline.

function addAnimalRecord(records, record) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array");
  }
  const entry = {
    kind: "animal",
    id: String(record.id || ""),
    name: String(record.name || ""),
    breed: String(record.breed || ""),
    birthDate: String(record.birthDate || ""),
    lastBred: String(record.lastBred || ""),
    lastVaccinated: String(record.lastVaccinated || ""),
    notes: String(record.notes || ""),
    createdAt: new Date().toISOString(),
  };
  records.push(entry);
  return entry;
}

function addEquipmentRecord(records, record) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array");
  }
  const entry = {
    kind: "equipment",
    id: String(record.id || ""),
    name: String(record.name || ""),
    type: String(record.type || ""),
    lastService: String(record.lastService || ""),
    nextService: String(record.nextService || ""),
    notes: String(record.notes || ""),
    createdAt: new Date().toISOString(),
  };
  records.push(entry);
  return entry;
}

function addCropRecord(records, record) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array");
  }
  const entry = {
    kind: "crop",
    id: String(record.id || ""),
    field: String(record.field || ""),
    crop: String(record.crop || ""),
    plantedDate: String(record.plantedDate || ""),
    expectedHarvest: String(record.expectedHarvest || ""),
    notes: String(record.notes || ""),
    createdAt: new Date().toISOString(),
  };
  records.push(entry);
  return entry;
}

function formatPrintableLine(record) {
  switch (record.kind) {
    case "animal":
      return [
        "ANIMAL",
        "id=" + record.id,
        "name=" + record.name,
        "breed=" + record.breed,
        "born=" + record.birthDate,
        "lastBred=" + record.lastBred,
        "lastVaccinated=" + record.lastVaccinated,
        "notes=" + record.notes,
      ].join(" | ");
    case "equipment":
      return [
        "EQUIPMENT",
        "id=" + record.id,
        "name=" + record.name,
        "type=" + record.type,
        "lastService=" + record.lastService,
        "nextService=" + record.nextService,
        "notes=" + record.notes,
      ].join(" | ");
    case "crop":
      return [
        "CROP",
        "id=" + record.id,
        "field=" + record.field,
        "crop=" + record.crop,
        "planted=" + record.plantedDate,
        "expectedHarvest=" + record.expectedHarvest,
        "notes=" + record.notes,
      ].join(" | ");
    default:
      return "UNKNOWN RECORD";
  }
}

function formatPrintableLog(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must be an array");
  }
  const lines = ["FARM RECORD LOG", "Printed: " + new Date().toISOString(), ""];
  for (const record of records) {
    lines.push(formatPrintableLine(record));
  }
  lines.push("", "End of log.");
  return lines.join("\n");
}

function validateRecord(record) {
  const errors = [];
  if (!record || typeof record !== "object") {
    return { ok: false, errors: ["record must be an object"] };
  }
  if (!record.kind || !["animal", "equipment", "crop"].includes(record.kind)) {
    errors.push("kind must be animal, equipment, or crop");
  }
  if (!String(record.name || record.field || record.id || "").trim()) {
    errors.push("record needs a name, field, or id");
  }
  return { ok: errors.length === 0, errors };
}

module.exports = {
  addAnimalRecord,
  addEquipmentRecord,
  addCropRecord,
  formatPrintableLine,
  formatPrintableLog,
  validateRecord,
};
