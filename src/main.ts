#! /usr/bin/env node
import { Tilox } from "./tilox.js";

async function main() {
  const args = process.argv.slice(2);

  if (args.length > 1) {
    console.error("Usage: tilox [file_name]");
    process.exit(64);
  }

  if (args.length === 1) {
    await Tilox.runFromFile(args[0]);
  } else {
    Tilox.runRepl();
  }
}

main();
