/// <reference types="node" />

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { readFileSync } from "node:fs";
import { z } from "zod";
import { parseJobEmail, type Job } from "./parser.js";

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
    const result = `Matched ${matched.length} from ${mySkills.length}: ${matched.join(", ")}`;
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

server.tool(
  "add_job_from_email",
  "Parses the text of a StepStone job email and saves the job",
  { email: z.string() },
  async ({ email }) => {
    const job = parseJobEmail(email);

    if (job === null) {
      return { content: [{ type: "text", text: "Не удалось распознать вакансию в письме" }] };
    }

    jobs.push(job);
    return { content: [{ type: "text", text: `Добавлено: ${job.title} | ${job.company}` }] };
  }
);

server.tool(
  "add_job",
  "Saves one job. Claude reads the email and passes the fields in",
  {
    title: z.string(),
    company: z.string(),
    location: z.string(),
    salary: z.string().optional(),
    url: z.string().optional(),
  },
  async ({ title, company, location, salary, url }) => {
    jobs.push({ id: `${company} - ${title}`, title, company, location, url: url ?? "", salary });
    return { content: [{ type: "text", text: `Добавлено: ${title} | ${company}` }] };
  }
);

await server.connect(new StdioServerTransport());