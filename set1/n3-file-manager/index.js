// Full name: Adam [ADD YOUR FULL NAME]
// IV-BSIT C | N3 | 2026-11-22
const fs = require('node:fs');
const path = require('node:path');
const folder = path.join(__dirname, 'files');
const [command, filename, ...words] = process.argv.slice(2);
const content = words.join(' ');
console.log('Kyerbie Adam Bautista | IV-BSIT C | N3');

function list() {
  const names = fs.readdirSync(folder);
  for (const name of names) {
    const full = path.join(folder, name);
    if (!fs.statSync(full).isFile()) continue;
    console.log('Full path:', full);
    console.log('Name:', path.basename(full));
    console.log('Extension:', path.extname(full));
    console.log('Contents:', fs.readFileSync(full, 'utf8'));
    console.log('---');
  }
}

try {
  fs.mkdirSync(folder, { recursive: true });
  if (command === 'list') {
    list();
  } else {
    if (!filename || /[\\/:*?"<>|]/.test(filename) || path.extname(filename) !== '.txt') throw new Error('Use a simple .txt filename.');
    const target = path.join(folder, filename);
    if (['create', 'update'].includes(command) && words.length === 0) throw new Error('Provide some text.');
    switch (command) {
      case 'create':
        fs.writeFileSync(target, content, { flag: 'wx' });
        console.log('Created', filename);
        break;
      case 'read':
        console.log(fs.readFileSync(target, 'utf8'));
        break;
      case 'update':
        if (!fs.existsSync(target)) throw new Error('File not found.');
        fs.appendFileSync(target, '\n' + content);
        console.log('Appended text.');
        break;
      case 'delete':
        fs.unlinkSync(target);
        console.log('Deleted', filename);
        break;
      default: throw new Error('Use create, read, update, delete, or list.');
    }

  }
} catch (error) {
  if (error.code === 'ENOENT') console.log('Error: File not found.');
  else if (error.code === 'EEXIST') console.log('Error: File already exists.');
  else console.log('Error:', error.message);
  process.exitCode = 1;
}
