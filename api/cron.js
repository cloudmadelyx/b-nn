const {redis,webpush,times,oslo,id,PR}=require("./_lib");
module.exports=async(q,r)=>{
  const s=process.env.CRON_SECRET;
  if(!s||(q.headers.authorization!=="Bearer "+s&&q.query.secret!==s))return r.status(401).end();
  const n=oslo(),row=times.find(x=>x.d===n.date);
  if(!row)return r.json({ok:true,note:"ingen tider for "+n.date});
  const subs=(await redis.hgetall("subs"))||{};let sent=0;
  for(const[sid,v]of Object.entries(subs)){
    const s2=typeof v==="string"?JSON.parse(v):v;
    for(const[k,name]of PR){
      if(!s2.on[k])continue;
      const[h,m]=row[k].split(":").map(Number),t=h*60+m-s2.lead;
      if(n.min<t||n.min>=t+10)continue;
      if(!(await redis.set(`sent:${sid}:${n.date}:${k}:${s2.lead}`,1,{nx:true,ex:90000})))continue;
      const body=s2.lead?`Om ${s2.lead} min, kl. ${row[k]}`:`Det er tid for bønn, kl. ${row[k]}`;
      try{await webpush.sendNotification(s2.sub,JSON.stringify({title:name,body,tag:k}),{TTL:600,urgency:"high"});sent++}
      catch(e){if(e.statusCode===404||e.statusCode===410)await redis.hdel("subs",sid)}
    }
  }
  r.json({ok:true,sent});
};
