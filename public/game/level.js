// AETHERIA — a massive explorable 3D sky world built as one long ascent.
const P = [];
const plat = (x,y,z,w=5,d=5,color,body) => P.push({type:"platform",at:[x,y,z],size:[w,1.6,d],...(color?{color}:{}),...(body?{body}:{})});
const block=(x,y,z,w,h,d,color)=>P.push({type:"block",at:[x,y,z],size:[w,h,d],...(color?{color}:{})});
const pick=(x,y,z,shape="orb",color)=>P.push({type:"pickup",at:[x,y,z],shape,...(color?{color}:{})});
const deco=(type,x,y,z,scale=1,turn=0)=>P.push({type,at:[x,y,z],scale,turn});
const check=(x,y,z)=>P.push({type:"checkpoint",at:[x,y,z]});
const mov=(x,y,z,w,d,move,time=2.6,color)=>P.push({type:"moving",at:[x,y,z],size:[w,0.6,d],move,time,...(color?{color}:{})});
const hazard=(x,y,z,move,time=2)=>P.push({type:"hazard",at:[x,y,z],...(move?{move,time}:{})});

// ZONE 1 — Spawn Meadows (z +6 to -30)
plat(0,0,0,24,24);
deco("tree",-8,0,6,1.6); deco("tree",9,0,4,1.3,40); deco("pine",-9,0,-6,1.4); deco("pine",8,0,-9,1.2,80);
deco("rock",6,0,9); deco("bush",-7,0,-3); deco("lamp",-4,0,2); deco("lamp",4,0,-4);
pick(-3,0.8,-2,"star"); pick(3,0.8,-6,"coin"); pick(0,0.8,7,"orb");
block(-5,0.5,0,2,1,2,"wood"); pick(-5,1.6,0,"gem","accent");
// steps up east side
plat(10,1,-14,6,6,"ground"); plat(10,2,-19,5,5); plat(8,3,-24,5,5,"stone");
pick(10,1.8,-14); pick(10,2.8,-19,"gem"); check(8,3,-24);

// ZONE 2 — Ferry Chain over the void (z -27 to -58)
mov(4,3,-28,4,4,[0,0,-7],2.8,"wood");
plat(0,3,-38,7,7,"stone");
pick(0,3.8,-38,"star");
mov(-2,4,-44,3.5,3.5,[0,0,-7],2.4,"wood");
mov(2,5,-52,3.5,3.5,[0,0,-6],2.2,"accent");
plat(0,5.5,-61,9,8);
check(-3,5.5,-58); deco("crystal",3,5.5,-63,1.4); deco("pine",-3.5,5.5,-63);
pick(2,6.3,-61); pick(-2,6.3,-61,"coin");

// ZONE 3 — Canyon Spinner Arena (z -64 to -92)
plat(0,6,-72,14,10,"earth","earth");
P.push({type:"spinner",at:[0,6,-73],length:11,speed:1.4});
pick(-4,6.8,-70,"gem"); pick(4,6.8,-76,"star");
hazard(0,6.4,-68,[8,0,0],3);
deco("cactus",-5,6,-78); deco("cactus",5.5,6,-69,1.2,70); deco("rock",-5,6,-69);
check(4,6,-80);
plat(0,7,-84,7,6,"stone");
mov(0,7.5,-90,4,4,[0,0,-6],2.4,"wood");

// ZONE 4 — Bounce Spiral Tower (climbing y 8 -> 28, spiralling)
plat(0,8,-98,8,8); check(-2.5,8,-95); pick(0,8.8,-100,"orb");
P.push({type:"bounce",at:[0,8,-102],power:18});
pick(0,13,-104,"star");
// spiral platforms circling a central pillar
const spiral=[[5,13,-104],[-1,14.5,-109],[-6,16,-104],[-6,17.5,-98],[0,19,-94],[6,20.5,-97],[6,22,-103],[0,23.5,-108],[-5,25,-103]];
spiral.forEach(([x,y,z],i)=>{ plat(x,y,z,4.5,4.5, i%2?"stone":"ground"); pick(x,y+0.8,z, i%3?"coin":"gem"); if(i===4) check(x,y,z); });
plat(0,26.5,-104,8,8,"accent"); check(2.5,26.5,-101); deco("crystal",-2.5,26.5,-107,1.6); deco("crystal",2.8,26.5,-107,1.1);
P.push({type:"arch",at:[0,26.5,-104]});

// ZONE 5 — Sky Bridges West (z -108 to -145)
plat(-8,27,-112,6,6); plat(-13,27.5,-120,5,5,"wood"); plat(-8,28,-128,5,5);
pick(-13,28.3,-120); pick(-8,28.8,-128,"star");
hazard(-8,28.4,-128,[0,0,-4],2.5);
mov(-4,28,-134,3.5,3.5,[0,0,-7],2.6,"wood");
plat(0,28.5,-143,10,8); check(-3.5,28.5,-140); deco("tree",3.5,28.5,-146,1.3); deco("lamp",0,28.5,-143);

// ZONE 6 — Lava Gauntlet (z -146 to -180)
plat(0,29,-152,12,8,"stone","stone");
P.push({type:"lava",at:[0,29.06,-152],size:[9,0.4,2]});
P.push({type:"lava",at:[-3,29.06,-156],size:[3,0.4,3]});
pick(3,29.8,-154,"gem","danger");
plat(-6,29.5,-160,4,4,"earth"); plat(0,30,-164,4,4,"earth"); plat(6,30.5,-168,4,4,"earth");
pick(-6,30.3,-160); pick(0,30.8,-164); pick(6,31.3,-168,"star");
hazard(0,30.4,-164,[5,0,0],2.2);
plat(0,31,-176,9,8); check(3,31,-173); deco("rock",-3,31,-179);

// PORTAL to the Crystal Peaks
P.push({type:"portal",at:[0,31,-179],to:[0,34,-188],color:"accent"});
plat(0,34,-188,7,7); pick(0,34.8,-188,"gem");
// bouncing up to the peaks
P.push({type:"bounce",at:[0,34,-192],power:20});
plat(0,39,-198,10,9,"stone"); check(-3.5,39,-195); pick(0,39.8,-200,"star");
deco("pine",-4,39,-202,1.5); deco("pine",4,39,-194,1.2); deco("crystal",3.5,39,-201,1.3);

// FINAL ASCENT — Grand Stair to the Sky Temple (z -202 to -260, y 39 -> 52)
for(let i=0;i<9;i++){ const z=-206-i*4.5, y=40+i*1.4; plat(0,y,z,5,4.5, i%2?"stone":"ground"); pick(0,y+0.8,z, i%3?"coin":"orb"); if(i===0) hazard(0,y+0.4,z,[3.5,0,0],2); if(i===5) P.push({type:"spinner",at:[0,y,z],length:4.5,speed:2}); }
plat(0,52,-250,16,14,"stone"); check(-5,52,-244);
deco("lamp",-6,52,-254,1.4); deco("lamp",6,52,-254,1.4); deco("crystal",-6,52,-246,1.6); deco("crystal",6,52,-246,1.6);
deco("tree",-7,52,-258,1.5); deco("tree",7,52,-258,1.5);
P.push({type:"arch",at:[0,52,-248]});
P.push({type:"warden",at:[0,52,-253]});
P.push({type:"finish",at:[0,52,-256]});
pick(-4,52.8,-252,"star"); pick(4,52.8,-252,"star"); pick(0,53.6,-256,"gem","accent");

export default {
  title: "AETHERIA",
  tagline: "The Shattered Sky Archipelago — a massive 3D ascent",
  intro: "Cross meadow, void-ferries, spinner canyons and a bounce spiral tower, brave the lava gauntlet, portal through the peaks, then face the VOID WARDEN at the Sky Temple: stomp its head 5 times to open the gate. Play daily to grow your 🔥 streak!",
  text: { win: "SKY TEMPLE REACHED!", winKicker: "You conquered Aetheria", pickups: "Orbs" },
  look: "dusk",
  lookDark: "neon",
  goal: "finish",
  timeLimit: 0,
  hud: ["pickups","timer","deaths","checkpoints","score"],
  player: { speed: 8, jump: 11, doubleJump: 1, lives: 0, hat: "crown", start: [0, 0, 5] },
  camera: { mode: "follow", distance: 10 },
  scenery: { clouds: 42, islands: 32, grass: true, seed: 7 },
  pieces: P,
};
