import { readFileSync } from "node:fs";
import { parseJobEmail } from "./parser.js";

const email = readFileSync(new URL("./sample-email.txt", import.meta.url), "utf-8");
console.log(parseJobEmail(email));