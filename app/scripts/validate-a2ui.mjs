#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = path.resolve(import.meta.dirname, "../..");
const args = process.argv.slice(2);

function usage() {
  console.error(
    [
      "Usage: npm run validate:a2ui -- <file> [--version v0_9] [--schema server_to_client_list_wrapper.json]",
      "",
      "Input may be JSON, an array of messages, a wrapper object, or JSONL.",
    ].join("\n"),
  );
  process.exit(2);
}

const fileArg = args.find((arg) => !arg.startsWith("--"));
if (!fileArg) usage();

const getFlag = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : fallback;
};

const version = getFlag("--version", "v0_9");
const schemaName = getFlag("--schema", "server_to_client_list_wrapper.json");
const schemaDir = path.join(root, "schemas/a2ui", version);
const inputPath = path.resolve(process.cwd(), fileArg);

if (!fs.existsSync(schemaDir)) {
  throw new Error(`Missing schema directory: ${schemaDir}`);
}

const ajv = new Ajv2020({
  allErrors: true,
  strict: false,
  allowUnionTypes: true,
});
addFormats(ajv);

const addedIds = new Set();
for (const entry of fs.readdirSync(schemaDir)) {
  if (!entry.endsWith(".json")) continue;
  const schemaPath = path.join(schemaDir, entry);
  const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
  if (!schema.$id || !addedIds.has(schema.$id)) {
    ajv.addSchema(schema);
    if (schema.$id) addedIds.add(schema.$id);
  }

  const url = `https://a2ui.org/specification/${version}/${entry}`;
  if (!addedIds.has(url)) {
    const alias = structuredClone(schema);
    alias.$id = url;
    ajv.addSchema(alias);
    addedIds.add(url);
  }
}

const schemaUrl = `https://a2ui.org/specification/${version}/${schemaName}`;
const validate = ajv.getSchema(schemaUrl) ?? ajv.getSchema(path.join(schemaDir, schemaName));
if (!validate) {
  throw new Error(`Could not load schema: ${schemaName}`);
}

function parseInput(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    const lines = raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => JSON.parse(line));
    return { messages: lines };
  }
}

const parsed = parseInput(fs.readFileSync(inputPath, "utf8"));
const data = Array.isArray(parsed) ? { messages: parsed } : parsed;
const ok = validate(data);

if (!ok) {
  console.error(`A2UI validation failed for ${inputPath}`);
  console.error(JSON.stringify(validate.errors, null, 2));
  process.exit(1);
}

console.log(`A2UI validation passed: ${path.relative(root, inputPath)}`);
