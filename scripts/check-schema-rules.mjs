// Tests rules of json-schema/schema.json that the examples cannot show: an item
// in examples/ is always valid, so it never proves that the schema rejects a
// wrong value. Each case is one `monty:hazard_detail` object and its expected result.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

// Ajv comes with stac-node-validator.
const require = createRequire(import.meta.url);
const Ajv = createRequire(require.resolve("stac-node-validator/package.json"))("ajv");

const schema = JSON.parse(readFileSync(new URL("../json-schema/schema.json", import.meta.url), "utf8"));

/** Find the one definition of a property in the schema. */
function findProperty(node, name) {
  if (node === null || typeof node !== "object") return undefined;
  if (node.properties?.[name]?.type) return node.properties[name];
  for (const child of Object.values(node)) {
    const found = findProperty(child, name);
    if (found) return found;
  }
  return undefined;
}

const hazardDetail = findProperty(schema, "monty:hazard_detail");
if (!hazardDetail) {
  console.error("monty:hazard_detail is not in json-schema/schema.json");
  process.exit(1);
}
const validate = new (Ajv.default ?? Ajv)({ strict: false }).compile({
  definitions: schema.definitions,
  ...hazardDetail,
});

const CASES = [
  // [expected, name, monty:hazard_detail]
  [true, "known severity", { severity_value: 56, severity_unit: "km2" }],
  [true, "real zero", { severity_value: 0, severity_unit: "GDACS Severity Score" }],
  [true, "unknown severity", { severity_value: null, severity_unit: null }],
  [true, "unknown severity with other fields", { severity_value: null, severity_unit: null, severity_label: "Yellow", estimate_type: "primary" }],
  [false, "unknown severity with a unit", { severity_value: null, severity_unit: "glide" }],
  [false, "number with no unit", { severity_value: 56, severity_unit: null }],
  [false, "severity_value is missing", { severity_unit: null }],
  [false, "severity_unit is missing", { severity_value: null }],
  [false, "severity_value is a text", { severity_value: "7.1", severity_unit: "mww" }],
];

let failures = 0;
for (const [expected, name, detail] of CASES) {
  if (validate(detail) !== expected) {
    failures += 1;
    console.error(`FAIL monty:hazard_detail, ${name}: must be ${expected ? "valid" : "invalid"}: ${JSON.stringify(detail)}`);
  }
}
if (failures) process.exit(1);
console.log(`The schema gives the expected result for the ${CASES.length} cases of monty:hazard_detail.`);
