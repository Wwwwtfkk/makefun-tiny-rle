// Readable source for the tiny RLE encoder, revised after grading.
const fs = require('fs');
const a = '/' + fs.readdirSync(process.env.MAKEFUN_INPUT_DIR);
fs.writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + a.replace(/in$/, 'out'),
  fs.readFileSync(process.env.MAKEFUN_INPUT_DIR + a, 'utf8')
    .replace(/.+\n/, '')
    .replace(/(.)\1*/g, (m: string) => m.length + m[0]));
