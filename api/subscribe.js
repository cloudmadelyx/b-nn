const {redis,id}=require("./_lib");
module.exports=async(q,r)=>{
  if(q.method!=="POST")return r.status(405).end();
  const{sub,lead,on}=q.body||{};
  if(!sub||!sub.endpoint)return r.status(400).json({error:"mangler abonnement"});
  const rec={sub,lead:[0,10,20,30].includes(+lead)?+lead:0,on:on||{}};
  await redis.hset("subs",{[id(sub.endpoint)]:JSON.stringify(rec)});
  r.json({ok:true});
};
