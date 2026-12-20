// Bruk: node scripts/add-month.js data/Bonnetid_xxx.csv  (slår sammen i public/times.json)
const fs=require("fs"),f="public/times.json";
const old=fs.existsSync(f)?JSON.parse(fs.readFileSync(f,"utf8")):[];
const rows=fs.readFileSync(process.argv[2],"utf8").replace(/^\uFEFF/,"").trim().split(/\r?\n/).slice(1).map(l=>l.split(",").map(c=>c.replace(/"/g,"")));
const add=rows.map(c=>{const[d,m,y]=c[0].split("-");return{d:`${y}-${m}-${d}`,h:c[1],fajr:c[2],sun:c[3],duhr:c[4],asr:c[5],mag:c[8],isha:c[9]}});
const map=new Map(old.concat(add).map(r=>[r.d,r]));
fs.writeFileSync(f,JSON.stringify([...map.values()].sort((a,b)=>a.d<b.d?-1:1)));
console.log(map.size+" dager i times.json");
