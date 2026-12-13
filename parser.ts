export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  salary?: string;
}

function getValue(lines: string[], key: string): string {
  const pattern = new RegExp(`^${key}\\s{2,}(.+)$`);
  for (const line of lines) {
    const match = line.match(pattern);
    if (match) {
      return match[1].trim();
    }
  }
  return "";
}

export function parseJobEmail(email: string): Job | null {
  const lines = email
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

  const companyIndex = lines.findIndex(line => /^company\s{2,}/.test(line));
  if (companyIndex < 1) {
    return null;
  }

  const title = lines[companyIndex - 1];
  const company = getValue(lines, "company");

  return {
    id: `${company} - ${title}`,
    title,
    company,
    location: getValue(lines, "location"),
    url: "",
    salary: getValue(lines, "salary"),
  };
}