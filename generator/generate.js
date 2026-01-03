
const fs = require('fs');
const { createCanvas, loadImage } = require('canvas');

async function run(){
  let csv = fs.readFileSync('./data/supporters.csv','utf8').trim().split('\n').slice(1);
  let names = csv.map(r=>({name:r.split(',')[0],weight:parseInt(r.split(',')[1])}));

  const canvas = createCanvas(800,800);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'black';
  ctx.fillRect(0,0,800,800);

  ctx.fillStyle='white';
  ctx.font='24px Arial';

  names.forEach((n,i)=>ctx.fillText(n.name,50,80+i*40));

  fs.writeFileSync('./output/jpa1r_live_logo.png', canvas.toBuffer());
}

run();
