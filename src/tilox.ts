import { resolve } from "node:path";
import { readFile } from "node:fs/promises";
import * as readline from "node:readline/promises";
import { Scanner } from "./scanner.js";

export class Tilox {
  public static async runFromFile(filePath: string) {
    try {
      const fileContent = await readFile(resolve(filePath), {
        encoding: "utf-8",
        flag: "r",
      });

      this.run(fileContent);
    } catch (error) {
      console.error("Error opening source file:", filePath);
    }
  }

  public static runRepl() {
    const stream = readline.createInterface({
      input: process.stdin,
    });

    stream.on("line", (input) => {
      process.stdout.write("> ");
      this.run(input);
    });
  }

  public static error(line: number, message: string, where?: string) {
    console.error(`[Line: ${line}] Error ${where ?? ""} ${message}`);
  }

  private static run(sourceFile: string): void {
    const scanner = new Scanner(sourceFile);
    const tokens = scanner.scanTokens();
    console.log("Tokens found ", tokens);
  }
}
