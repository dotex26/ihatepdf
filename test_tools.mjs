import fs from 'fs';

const csv = fs.readFileSync('src/data/tools.ts', 'utf-8');
const csvDataMatch = csv.match(/export const TOOLS_CSV = `([\s\S]+?)`;/);
if (!csvDataMatch) {
  console.log("No CSV match");
  process.exit();
}
const csvData = csvDataMatch[1];
const makeSlug = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

const lines = csvData.split('\n').filter(Boolean).slice(1);
const tools = lines.map(line => {
  let category = '';
  let name = '';
  let description = '';

  const firstComma = line.indexOf(',');
  const secondComma = line.indexOf(',', firstComma + 1);

  if (firstComma > -1 && secondComma > -1) {
    category = line.substring(0, firstComma);
    name = line.substring(firstComma + 1, secondComma);
    description = line.substring(secondComma + 1);
  }

  return { id: makeSlug(name), categoryId: makeSlug(category) };
});
console.log('Tools id strict equal pdf? ', tools[0].categoryId === 'pdf');
console.log('Merge pdf slug strict equal merge-pdf? ', tools[0].id === 'merge-pdf');
console.log('Last tool:', tools[tools.length - 1]);

