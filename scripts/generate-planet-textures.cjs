const fs = require("fs"), zlib = require("zlib"), path = require("path");
const out = process.argv[2];
const N = 1400, R = N / 2.6, C = N / 2;
const palettes = {
 venus:[[70,24,8],[190,86,24],[255,199,104]],
 earth:[[12,41,83],[30,107,163],[128,165,85]],
 mars:[[62,22,15],[165,60,34],[242,130,79]],
 jupiter:[[83,43,24],[181,113,68],[249,218,172]],
 saturn:[[83,59,32],[177,135,79],[249,219,157]],
 uranus:[[10,59,72],[31,159,171],[148,234,225]],
 neptune:[[12,26,89],[31,72,187],[93,169,255]]
};
function hash(x,y) {
 let h=Math.imul(x,374761393)+Math.imul(y,668265263);
 h=Math.imul(h^(h>>>13),1274126177);
 return ((h^(h>>>16))>>>0)/4294967295;
}
function noise(x,y) {
 const a=Math.floor(x),b=Math.floor(y);
 let u=x-a,v=y-b; u=u*u*(3-2*u);v=v*v*(3-2*v);
 return (hash(a,b)*(1-u)+hash(a+1,b)*u)*(1-v)+(hash(a,b+1)*(1-u)+hash(a+1,b+1)*u)*v;
}
function smooth(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
const crcTable=Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});
function chunk(type, data) {
 const name=Buffer.from(type), body=Buffer.concat([name,data]);let crc=0xffffffff;
 for(const v of body)crc=crcTable[(crc^v)&255]^(crc>>>8);
 const len=Buffer.alloc(4),end=Buffer.alloc(4);len.writeUInt32BE(data.length);end.writeUInt32BE((crc^0xffffffff)>>>0);
 return Buffer.concat([len,body,end]);
}
function save(file, rgba) {
 const header=Buffer.alloc(13);header.writeUInt32BE(N,0);header.writeUInt32BE(N,4);header[8]=8;header[9]=6;
 const raw=Buffer.alloc((N*4+1)*N);
 for(let y=0;y<N;y++)rgba.copy(raw,y*(N*4+1)+1,y*N*4,(y+1)*N*4);
 fs.writeFileSync(file,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",header),chunk("IDAT",zlib.deflateSync(raw,{level:6})),chunk("IEND",Buffer.alloc(0))]));
}
fs.mkdirSync(out,{recursive:true});
for(const [id,pal] of Object.entries(palettes)) {
 const buf=Buffer.alloc(N*N*4), gas=["venus","jupiter","saturn","uranus","neptune"].includes(id);
 for(let py=Math.floor(C-R-1);py<=C+R+1;py++) for(let px=Math.floor(C-R-1);px<=C+R+1;px++){
  const x=(px-C)/R,y=(py-C)/R,rr=x*x+y*y;if(rr>=1)continue;
  const z=Math.sqrt(1-rr),u=Math.atan2(x,z)/Math.PI+.5,v=Math.asin(y)/Math.PI+.5;
  const broad=noise(u*9+3,v*11), med=noise(u*36,v*42), fine=noise(u*145,v*170), micro=noise(u*510,v*570);
  let t=.45*broad+.27*med+.18*fine+.1*micro, cloud=0;
  if(gas){
   let flow=v+(.018*noise(u*15,v*19)+.006*noise(u*47,v*55))-.012;
   if(id==="jupiter" || id==="neptune"){
    const dx=(u-.61)/.08,dy=(v-.62)/.038,dist=dx*dx+dy*dy;
    flow+=.025*Math.exp(-dist)*Math.sin(Math.atan2(dy,dx)*2);
   }
   const freq=id==="saturn"?180:id==="jupiter"?110:70;
   const band=Math.sin(flow*freq+noise(u*12,v*18)*3);
   const streak=noise(u*32+med*2,flow*390);
   t=.46+band*.19+(broad-.5)*.22+(med-.5)*.19+(fine-.5)*.22+(streak-.5)*.22+(micro-.5)*.1;
  }
  let colors=pal, blend=t;
  if(id==="earth"){
   const land=.55*noise(u*8+12,v*9)+.25*noise(u*23,v*25)+.13*noise(u*70,v*72)+.07*fine;
   if(land<.50){colors=[[4,20,55],[13,65,122],[48,141,186]];blend=t;}
   else {colors=[[32,71,42],[94,127,60],[203,173,110]];blend=Math.min(1,(land-.46)*4+.23*(fine-.5));}
   const clouds=.5*noise(u*26+med*2,v*33)+.3*noise(u*85,v*95)+.2*micro;
   cloud=smooth(.58,.79,cloud)*.8;
  }
  blend=Math.max(0,Math.min(1,blend));
  const a=blend<.5?colors[0]:colors[1],b=blend<.5?colors[1]:colors[2],f=blend<.5?blend*2:(blend-.5)*2;
  const grain=(hash(px+41,py+71)-.5)*.15;
  const light=Math.max(.10,Math.min(1.25,.16+.98*Math.max(0,-.53*x-.40*y+.74*z)));
  const i=(py*N+px)*4;
  for(let c=0;c<3;c++){let col=a[c]+(b[c]-a[c])*f;col=col*(1-cloud)+235*cloud;buf[i+c]=Math.max(0,Math.min(255,col*light*(1+grain)));}
  buf[i+3]=Math.min(255,(1-rr)*R*255);
 }
 // Stamp small directional crater rims onto rocky worlds.
 if(id==="mars" || id==="venus"){
  let seed=8421;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  for(let k=0;k<1800;k++){
   const rho=Math.sqrt(rand())*.97,angle=rand()*Math.PI*2;
   const cx=C+Math.cos(angle)*rho*R,cy=C+Math.sin(angle)*rho*R,rad=1+Math.pow(rand(),3)*12;
   for(let y=Math.max(0,Math.floor(cy-rad-2));y<Math.min(N,cy+rad+2);y++)
   for(let x=Math.max(0,Math.floor(cx-rad-2));x<Math.min(N,cx+rad+2);x++){
    const dx=(x-cx)/rad,dy=(y-cy)/rad,d=Math.sqrt(dx*dx+dy*dy);if(d>1.15)continue;
    const rim=Math.exp(-Math.pow((d-.89)*rad/1.2,2))*(-dx-dy)*.29;
    const shade=-Math.max(0,1-d)*.28,idx=(y*N+x)*4;
    if(!buf[idx+3])continue;
    for(let c=0;c<3;c++)buf[idx+c]=Math.max(0,Math.min(255,buf[idx+c]*(1+rim+shade)));
   }
  }
 }
 save(path.join(out,id+".png"),buf);process.stdout.write(id+" ");
}
