import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const line =
  "Tidak — air hujan buat mandi, air laut buat garam, air galon buat minum, air PAM buat tagihan naik tiap bulan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), line + "\n", "utf8");
