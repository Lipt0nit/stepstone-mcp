/// <reference types="node" />

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { readFileSync } from "node:fs";
import { z } from "zod";

const server = new McpServer({ name: "stepstone-mcp", version: "0.1.0" });
const skillsPath = new URL("./skills.json", import.meta.url);
const mySkills: string[] = JSON.parse(readFileSync(skillsPath, "utf-8"));

server.tool(
  "match_job",
  "Checks which of my skills appear in a job description",
  { description: z.string() },
  async ({ description }) => {
    const text = description.toLowerCase();
    const words = text.split(/[^a-z0-9]+/);
    const matched: string[] = [];
    for (const skill of mySkills){
        if (words.includes(skill)) {
            matched.push(skill);
        }
    }
    const result = `Совпало ${matched.length} из ${mySkills.length}: ${matched.join(", ")}`;
    return { content: [{ type: "text", text: result }] };
  });

await server.connect(new StdioServerTransport());