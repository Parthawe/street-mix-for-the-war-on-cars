const W = 1200;
const H = 680;
const ink = "#322f2b";
const paper = "#eee0c4";
const pavement = "#aaa69b";
const sidewalk = "#d3bc97";
const market = "#ab4b34";
const teal = "#537c76";

function illustration(g) {
  function box(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }

  function path(points, fill, stroke, width = 1.25) {
    g.beginPath();
    g.moveTo(...points[0]);
    for (const point of points.slice(1)) g.lineTo(...point);
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = width;
      g.stroke();
    }
  }

  function rule(x, y, ex, ey, color = ink, width = 1.25) {
    path([[x,y],[ex,ey]], null, color, width);
  }

  function oval(x, y, rx, ry, color, stroke) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = 1;
      g.stroke();
    }
  }

  function label(text, x, y, color = ink, font = "700 13px monospace") {
    g.font = font;
    g.fillStyle = color;
    g.fillText(text, x, y);
  }

  function tree(x, y, r, hue) {
    oval(x + r * .38, y + r * .56, r * .99, r * .57, "#322d2633");
    rule(x, y + r * .56, x, y + r * 1.02, "#604a33", 3);
    const hues = hue === "gold" ? ["#9e7643", "#c39b56", "#d4ae65"] : ["#46593d", "#68794d", "#889057"];
    for (const [dx, dy, R, shade] of [[0,0,1,0],[-.32,-.11,.71,1],[.36,-.06,.69,1],[-.16,-.37,.7,2],[.34,.16,.43,1],[-.4,.21,.36,0]]) {
      oval(x + r * dx, y + r * dy, r * R, r * R * .78, hues[shade], "#3b403753");
    }
    for (let i = 0; i < 9; i++) {
      const angle = i * 2.39;
      const px = x + Math.sin(angle) * r * .63;
      const py = y + Math.cos(angle) * r * .42;
      rule(px, py, px + 3.8, py - 1, "#e0d7a05c");
    }
  }

  function building(x, y, w, h, wall, roof, sign) {
    path([[x+w,y+10],[x+w+28,y+22],[x+w+27,y+h+39],[x+30,y+h+39],[x,y+h+24]], "#302d293e");
    path([[x+w,y],[x+w+14,y+15],[x+w+14,y+h+25],[x+w,y+h+20]], "#74614a", ink);
    path([[x,y+h],[x+w,y+h],[x+w,y+h+20],[x,y+h+20]], wall, ink);
    path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]], roof, ink, 1.8);
    g.strokeStyle = "#4a463a66";
    g.strokeRect(x + 6, y + 6, w - 12, h - 12);
    for (let i = 13; i < w - 10; i += 10) rule(x+i,y+8,x+i,y+h-8,"#493f3133");
    box(x + w * .1, y + 14, w * .29, h * .27, "#504a414f");
    box(x + w * .1 - 2, y + 11, w * .29, h * .27, "#ddcaaa");
    rule(x + w * .1, y+12, x+w*.39, y+12, "#624d3c");
    box(x+w*.69,y+h*.37,16,13,"#726653");
    box(x+w*.69+2,y+h*.37+2,12,8,"#bbad8f");
    for (let i = 10; i < w - 12; i += 27) {
      box(x+i,y+h+4,13,10,"#594f42");
      box(x+i+2,y+h+5,8,7,"#dac79f");
    }
    if (sign) {
      g.font = "700 11px monospace";
      const width = g.measureText(sign).width + 14;
      box(x+w/2-width/2,y+h+2,width,15,"#352f29");
      label(sign,x+w/2-width/2+7,y+h+13,"#f7e6bf","700 11px monospace");
      for (let i = 0; i < 6; i++) box(x+w/2-width/2+i*width/6,y+h+17,width/6,9,i%2 ? "#e0c69a" : wall);
    }
  }

  function tiles(x,y,w,h) {
    box(x,y,w,h,sidewalk);
    for (let yy=y+6; yy<y+h; yy+=11) {
      rule(x,yy,x+w,yy,"#695a452c");
      for (let xx=x+(yy%3)*8; xx<x+w; xx+=26) rule(xx,yy,xx,Math.min(yy+11,y+h),"#695a4529");
    }
  }

  function table(x,y,cloth) {
    oval(x+4,y+5,16,11,"#362d2846");
    for (const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]) {
      const xx=x+Math.cos(a)*17, yy=y+Math.sin(a)*13;
      oval(xx,yy,4,3,"#74473b",ink);
    }
    oval(x,y,12,9,cloth,ink);
    oval(x-3,y-1,2,2,"#f3e1b2");
    oval(x+3,y+2,2,2,"#514734");
  }

  function stall(x,y,paint) {
    const w=38, h=24;
    path([[x,y],[x+w,y],[x+w+9,y+32],[x+6,y+31]],"#392f2954");
    box(x+2,y+10,w-4,h,paper);
    box(x+3,y+27,w-6,7,"#8a6344");
    for (let i=0;i<6;i++) {
      const u=x+i*w/6;
      path([[u,y],[u+w/6,y],[u+w/6-1,y+h],[u-1,y+h]],i%2 ? "#f1dbad" : paint);
    }
    path([[x,y],[x+w,y],[x+w-1,y+h],[x-1,y+h],[x,y]],null,ink);
    for (let i=0;i<4;i++) oval(x+9+i*6,y+29,2,2,i%2 ? "#48553c" : "#c79853");
  }

  function person(x,y,color,heading=1,phase=0) {
    const step=Math.sin(phase)*2.1;
    oval(x+3,y+6,5.6,3,"#392d2549");
    rule(x-1,y+4,x-2+step,y+9,"#3a3731",1.6);
    rule(x+1,y+4,x+2-step,y+9,"#3a3731",1.6);
    oval(x,y+1,3.5,5.2,color,"#3e322b99");
    oval(x+heading,y-4.5,2.65,2.6,"#a36f51","#412d25");
  }

  function dog(x, y, ownerX, ownerY, phase) {
    const step = Math.sin(phase) * 1.4;
    oval(x + 3, y + 5, 9, 3, "#392d2549");
    rule(ownerX + 2, ownerY + 4, x - 3, y - 1, "#645039");
    rule(x - 3, y + 1, x - 4 + step, y + 5, ink);
    rule(x + 3, y + 1, x + 3 - step, y + 5, ink);
    rule(x - 5, y, x - 8, y - 3, "#704939");
    oval(x, y, 5, 3, "#986348", ink);
    oval(x + 5, y - 2, 2.6, 2.1, "#c39264", ink);
  }

  function bicycle(x,y,color,phase=0) {
    oval(x+3,y+4,17,5,"#332c293f");
    oval(x-10,y,5.5,5.5,paper,ink);
    oval(x+10,y,5.5,5.5,paper,ink);
    path([[x-10,y],[x-2,y-7],[x+2,y],[x-10,y],[x+10,y],[x+5,y-8]],null,ink,1.45);
    person(x,y-7,color,1,phase);
  }

  function car(x,y,paint,direction=1) {
    g.save();
    g.translate(x,y);
    g.scale(direction,1);
    path([[-30,-12],[-24,-16],[24,-16],[33,-9],[33,12],[-24,17],[-34,11]],"#302b2856");
    path([[-33,-10],[-27,-15],[24,-15],[31,-9],[31,9],[24,14],[-26,14],[-33,9]],paint,ink,1.6);
    path([[-13,-10],[11,-10],[17,-7],[17,7],[11,10],[-13,10],[-19,6],[-19,-6]],"#343e3f",ink);
    box(-10,-8,19,16,paint);
    rule(-8,-5,7,-5,"#f4e2b27d");
    box(24,-9,4,5,"#f8e9b9");
    box(24,5,4,5,"#f8e9b9");
    box(-32,-8,4,4,"#8f3d30");
    box(-32,5,4,4,"#8f3d30");
    g.restore();
  }

  function curb(mode) {
    box(159,248,843,70,mode==="bike" ? "#81968a" : mode==="seating" ? "#d5ab8c" : "#9f9d93");
    if (mode === "seating") {
      for (let x=173;x<998;x+=13) rule(x,249,x,317,"#8c654751");
      for (const [x,c] of [[196,market],[323,"#56716d"],[453,market],[684,"#608078"],[815,market],[945,"#8c6546"]]) {
        if (x<700) stall(x-8,253,c);
        table(x+19,299,c);
      }
      for (const [x,y,c] of [[248,285,"#a34b39"],[275,295,"#637780"],[370,279,"#3f5c51"],[512,296,"#7c5155"],[725,285,"#8c6949"],[893,285,"#31585f"]]) person(x,y,c);
      for (const x of [179,404,630,768,986]) {
        box(x,310,14,6,"#805b44");
        oval(x+7,311,6,3,"#536746");
      }
    }
    if (mode === "bike") {
      for (let x=190;x<980;x+=41) rule(x,311,x+9,302,paper,2);
      for (const x of [247,462,687,910]) path([[x-16,280],[x+15,280],[x+6,274],[x+15,280],[x+6,286]],null,"#eee9ce",2);
      box(159,304,843,14,"#bcc1a9");
      for (let x=164;x<997;x+=18) rule(x,316,x+9,305,"#566f624f");
    }
    if (mode === "parking") {
      for (const [x,c] of [[251,"#9e594e"],[452,"#c49a59"],[657,"#627e7c"],[858,"#936f58"]]) {
        rule(x-62,253,x-62,306,"#f3e7d3",2);
        rule(x-62,306,x+63,306,"#f3e7d3",2);
        car(x,280,c);
      }
    }
    rule(159,319,1002,319,"#ece0c5",2);
  }

  function crossing(wide) {
    for (const x of [112,1018]) {
      if (wide) {
        path([[x-12,248],[x+30,248],[x+30,285],[x+24,305],[x-6,305],[x-12,292]],"#d7bd96",ink,1.7);
        path([[x-6,413],[x+24,413],[x+30,429],[x+30,475],[x-12,475],[x-12,429]],"#d7bd96",ink,1.7);
        box(x-4,294,27,8,"#a9644a");
        box(x-4,416,27,8,"#a9644a");
      }
      const first=wide ? 311 : 258;
      const last=wide ? 409 : 469;
      for (let y=first;y<last;y+=17) box(x,y,20,8,"#efe5ca");
    }
  }

  function grain() {
    let seed=1707;
    for (let i=0;i<14000;i++) {
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const x=seed%W;
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const y=(seed>>>5)%H;
      box(x,y,i%17===0 ? 2.2 : 1.1,1,i%3===0 ? "#fff5d526" : "#41311d20");
    }
  }

  function base(mode,wide) {
    box(0,0,W,H,"#cbb691");
    box(42,0,105,H,pavement);
    box(1010,0,121,H,pavement);
    box(0,245,W,230,pavement);
    for (const x of [72,1104]) for (const y of [12,54,96,150,505,550,595,640]) rule(x,y,x,y+24,"#eaddbd",2);
    tiles(150,0,858,247);
    tiles(150,476,858,204);
    box(663,17,322,192,"#8f9367");
    path([[679,42],[738,100],[850,121],[971,185]],null,"#cfbd8b",17);
    path([[758,201],[804,145],[860,61],[954,32]],null,"#c6b783",9);
    g.strokeStyle="#43534391";
    g.strokeRect(668,22,311,181);
    building(168,43,150,147,"#9a5540","#ac7158","CORNER MARKET");
    building(335,10,127,144,"#8d7455","#b19b71","REPAIR");
    building(477,41,142,144,"#3d6661","#7f8b73","LUNCHEONETTE");
    building(178,548,100,118,"#917247","#af9666");
    building(297,523,173,145,"#9f5b48","#b27e60","BOOKS");
    building(494,552,117,118,"#6e7060","#a59c7e");
    building(658,523,174,147,"#916555","#a67c65");
    building(850,550,122,123,"#7d815f","#9da077");
    for (const [x,y,r,hue] of [[156,27,18],[163,204,22],[328,205,19,"gold"],[445,191,17],[640,98,23],[641,198,20,"gold"],[692,58,24],[724,35,24,"gold"],[774,52,28],[812,83,24,"gold"],[883,73,22],[928,92,28],[950,124,19,"gold"],[694,156,23],[794,170,21],[910,176,26],[968,201,17],[172,509,21],[282,520,16,"gold"],[467,500,20],[641,541,22],[830,506,18,"gold"],[985,525,24]]) tree(x,y,r,hue);
    for (const [x,y,c] of [[189,228,"#964e44"],[315,231,"#46675b"],[366,200,"#854b40"],[451,226,"#a57844"],[611,228,"#4b6470"],[768,137,"#986e3d"],[864,152,"#637e75"],[941,184,"#976d54"],[237,511,"#718367"],[305,495,"#9b5949"],[659,503,"#8e5947"],[898,513,"#436b68"]]) person(x,y,c);
    table(561,224,"#ded0a1");
    table(589,224,"#c5a16d");
    rule(0,246,W,246,"#534638",1.65);
    rule(0,475,W,475,"#534638",1.65);
    for (let x=160;x<1002;x+=48) rule(x,385,x+23,385,"#eadab7",2);
    curb(mode);
    crossing(wide);
    label("ORCHARD STREET",484,426,"#514b42","700 17px monospace");
    label("POCKET PARK",755,122,"#404c37","700 12px monospace");
    grain();
    g.strokeStyle="#3e3d3380";
    g.strokeRect(.5,.5,W-1,H-1);
  }

  function walk(from, to, y, coat, seconds, offset) {
    const distance = to - from;
    const step = ((seconds + offset) * 12) % (distance * 2);
    const heading = step < distance ? 1 : -1;
    const x = from + (heading === 1 ? step : distance * 2 - step);
    person(x, y, coat, heading, (seconds + offset) * 7);
  }

  function actors(mode, seconds) {
    car(W+40-(seconds*34+430)%(W+80),354,"#7a8d83",-1);
    car(-40+(seconds*31+390)%(W+80),435,"#b67456");
    if (mode==="bike") {
      bicycle(171+(seconds*44+288)%808,279,"#936448",seconds*7);
      bicycle(171+(seconds*40+638)%808,283,"#3c5c52",seconds*7+1);
    }
    if (mode==="seating") {
      walk(251, 311, 286, "#425f62", seconds, 0);
      walk(392, 439, 283, "#b67554", seconds, 3);
      walk(861, 910, 291, "#9a534a", seconds, 5);
    }
    person(175+(seconds*17+516)%808,234,"#593e64",1,seconds*7);
    walk(724, 819, 131, "#894d36", seconds, 2);
    const walkerX = 182 + (seconds * 15 + 289) % 765;
    dog(walkerX + 13, 505, walkerX, 506, seconds * 8);
    person(walkerX, 506, "#43676b", 1, seconds * 7);
    person(1030,319+(seconds*11+40)%76,"#5b6953",1,seconds*6+3);
  }

  return { base, actors };
}

export function makeStreetDrawing(canvas) {
  const g = canvas.getContext("2d");
  if (!g) return null;
  const background = document.createElement("canvas");
  background.width=W;
  background.height=H;
  const painter=illustration(background.getContext("2d"));
  const foreground=illustration(g);
  let drawnMode;
  let drawnCrossing;

  return function render(mode,wide,seconds) {
    if (drawnMode!==mode || drawnCrossing!==wide) {
      painter.base(mode,wide);
      drawnMode=mode;
      drawnCrossing=wide;
    }
    g.drawImage(background,0,0);
    foreground.actors(mode,seconds);
  };
}
