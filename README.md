# stepstone-mcp
 
A small [MCP](https://modelcontextprotocol.io) (Model Context Protocol) server written in TypeScript. It lets an AI assistant such as Claude compare a job posting with my own skills.
 
This is a learning project. I'm a first-year IT student in Germany building it to learn TypeScript, Node.js and how MCP servers work. The long-term goal is to connect it to job listings from [StepStone](https://www.stepstone.de).
 
## Status
 
Early stage. Right now the server has one working tool. Everything under [Roadmap](#roadmap) is planned, not built yet.
 
## Tools
 
| Tool | Description |
| --- | --- |
| `match_job` | Takes a job description as text and returns which of my skills appear in it, e.g. `Совпало 3 из 8: html, css, mysql`. |
 
### Known limitation
 
Matching uses simple substring search, so the skill `java` also matches inside the word `JavaScript`. Matching whole words only is the next planned fix.
 
## Tech stack
 
- TypeScript (Node.js, ES modules)
- [`@modelcontextprotocol/sdk`](https://www.npmjs.com/package/@modelcontextprotocol/sdk): official MCP SDK
- [`zod`](https://zod.dev): input validation
- [`tsx`](https://tsx.is): runs TypeScript directly, no build step
 
## Getting started
 
Requirements: Node.js 20 or newer.
 
```bash
git clone https://github.com/Lipt0nit/stepstone-mcp.git
cd stepstone-mcp
npm install
```
 
### Try it in the MCP Inspector
 
```bash
npx @modelcontextprotocol/inspector npx tsx index.ts
```
 
Open the page that appears, click **Connect**, then **Tools → List Tools**, choose `match_job` and run it with a text like:
 
```
We need a Junior developer with HTML, CSS and MySQL
```
 
### Use it with Claude Desktop
 
Add this to your `claude_desktop_config.json` (use the real path to your copy of the project):
 
```json
{
  "mcpServers": {
    "stepstone": {
      "command": "npx",
      "args": ["tsx", "D:/path/to/stepstone-mcp/index.ts"]
    }
  }
}
```
 
Restart Claude Desktop, then ask something like: *"Compare this job posting with my skills: ..."*
 
### Use it with Claude Code
 
```bash
claude mcp add stepstone -- npx tsx /path/to/stepstone-mcp/index.ts
```
 
## Customizing your skills
 
The skill list is currently a plain array at the top of `index.ts`. Edit it to match your own skills:
 
```ts
const mySkills = ["html", "css", "php", "java", "mysql", "javascript", "typescript", "git"];
```
 
## Roadmap
 
- [x] Match whole words only (so `java` no longer matches `JavaScript`)
- [ ] Load skills from a config file instead of the source code
- [ ] `search_jobs` and `get_job` tools, fed by StepStone job alert emails
- [ ] Store jobs and application status in MySQL
- [ ] Small web page (HTML/CSS + TypeScript) to browse saved jobs
 
## Author
 
Mark Zhurynskyi, [@Lipt0nit](https://github.com/Lipt0nit)
 