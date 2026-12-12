# stepstone-mcp

A small [MCP](https://modelcontextprotocol.io) (Model Context Protocol) server
written in TypeScript. It lets an AI assistant such as Claude compare a job
posting with my own skills.

This is a learning project. I'm a first-year IT student in Germany
building it to learn TypeScript, Node.js and how MCP servers work. The long-term
goal is to connect it to job listings from
[StepStone](https://www.stepstone.de).

## Status

Early stage. Right now the server has one working tool. The unchecked
[Roadmap](#roadmap) items are planned, not built yet.

## Tools

The table below lists the available tool and what it does.

| Tool | Description |
| --- | --- |
| `match_job` | Matches skills in a job description. |

Example result: `Совпало 3 из 8: html, css, mysql`.

### How matching works

Matching lowercases the job description and splits it into complete tokens, so
`java` does not match inside `JavaScript`. Skills are configured in
`skills.json`.

## Tech stack

- TypeScript with Node.js and ES modules (JavaScript’s standard import/export
  system)
- [`@modelcontextprotocol/sdk`][sdk]: official MCP SDK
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

Open the page that appears, click **Connect**, then **Tools → List Tools**,
choose `match_job` and run it with a text like:

```text
We need a Junior developer with HTML, CSS and MySQL
```

### Use it with Claude Desktop

Add this to your `claude_desktop_config.json` (use the real path to your copy
of the project):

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

Restart Claude Desktop, then ask something like: *"Compare this job posting
with my skills: ..."*

### Use it with Claude Code

```bash
claude mcp add stepstone -- npx tsx /path/to/stepstone-mcp/index.ts
```

## Customizing your skills

The skill list is configured in `skills.json`. Edit the array to match your own
skills:

```json
["html", "css", "php", "java", "mysql", "javascript", "typescript", "git"]
```

## Roadmap

- [x] Match whole words only (so `java` no longer matches `JavaScript`)
- [x] Load skills from a config file instead of the source code
- [ ] `search_jobs` and `get_job` tools, fed by StepStone job alert emails
- [ ] Store jobs and application status in MySQL
- [ ] Small web page (HTML/CSS + TypeScript) to browse saved jobs

## Author

Mark Zhurynskyi, [@Lipt0nit](https://github.com/Lipt0nit)

[sdk]: https://www.npmjs.com/package/@modelcontextprotocol/sdk
