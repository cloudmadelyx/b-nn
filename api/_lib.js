const {Redis}=require("@upstash/redis"),webpush=require("web-push");
const e=process.env;
const redis=new Redis({url:e.UPSTASH_REDIS_REST_URL||e.KV_REST_API_URL,token:e.UPSTASH_REDIS_REST_TOKEN||e.KV_REST_API_TOKEN});
if(e.VAPID_PUBLIC_KEY)webpush.setVapidDetails("mailto:"+(e.VAPID_EMAIL||"post@example.com"),e.VAPID_PUBLIC_KEY,e.VAPID_PRIVATE_KEY);
const times=require("../public/times.json");
const oslo=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Oslo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{date:`${p.year}-${p.month}-${p.day}`,min:+p.hour*60+ +p.minute}};
const id=ep=>require("crypto").createHash("sha1").update(ep).digest("hex");
const PR=[["fajr","Fajr"],["duhr","Duhr"],["asr","Asr"],["mag","Maghrib"],["isha","Isha"]];
module.exports={redis,webpush,times,oslo,id,PR};
