export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  url: string;
  salary?: string;
}

function getValue(text: string, key: string): string {
  const match = text.match(new RegExp(`\\b${key}\\s{2,}(.+?)(?:\\s{2,}|$)`));
  return match ? match[1].trim() : "";
}

export function parseJobEmail(email: string): Job | null {
  // Переносы строк и табуляции превращаем в пробелы,
  // так письмо выглядит одинаково и из Gmail, и при копировании вручную
  const text = email.replace(/[\r\n\t]+/g, " ");

  const companyMatch = text.match(/\bcompany\s{2,}(.+?)(?:\s{2,}|$)/);
  if (companyMatch === null) {
    return null;
  }
  const company = companyMatch[1].trim();

  // Название стоит в последнем куске текста перед словом "company"
  const before = text.slice(0, companyMatch.index).trim();
  const chunks = before.split(/\s{2,}/);
  let title = chunks[chunks.length - 1];

  // В начале этого куска стоит имя компании, его убираем
  if (title.startsWith(company)) {
    title = title.slice(company.length).trim();
  }

  if (title === "") {
    return null;
  }

  return {
    id: `${company} - ${title}`,
    title,
    company,
    location: getValue(text, "location"),
    url: "",
    salary: getValue(text, "salary"),
  };
}