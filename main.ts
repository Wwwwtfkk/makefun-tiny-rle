a='/'+require('fs').readdirSync(process.env.MAKEFUN_INPUT_DIR),require('fs').writeFileSync(process.env.MAKEFUN_OUTPUT_DIR+a.replace(/in$/,'out'),require('fs').readFileSync(process.env.MAKEFUN_INPUT_DIR+a,'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,a=>a.length+a[0]))
// tiny RLE, revised after local grading
