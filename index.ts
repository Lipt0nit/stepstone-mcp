/// <reference types="node" />

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { readFileSync } from "node:fs";
import { z } from "zod";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
}
const jobs: Job[] = [
  { id: "1", title: "Junior Webentwickler (m/w/d)", company: "Beispiel GmbH", location: "Aachen", url: "https://example.com/job/1" },
  { id: "2", title: "Fullstack Developer", company: "Muster AG", location: "Köln", url: "https://example.com/job/2" },
  { id: "3", title: "Frontend Entwickler React", company: "Demo Digital", location: "Remote", url: "https://example.com/job/3" },
];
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
server.tool(
  "search_jobs",
  "Searches saved jobs by a word in the job title",
  { query: z.string() },
  async ({ query }) => {
    const q = query.toLowerCase();
    const found: Job[] = [];

    for (const job of jobs) {
      if (job.title.toLowerCase().includes (q)){
        found.push(job);
      }
    }

    const text = found.length === 0
      ? "Ничего не найдено"
      : found.map(j => `${j.title} | ${j.company} | ${j.location} | ${j.url}`).join("\n");

    return { content: [{ type: "text", text }] };
  }
);

await server.connect(new StdioServerTransport());