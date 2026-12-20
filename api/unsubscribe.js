const {redis,id}=require("./_lib");
module.exports=async(q,r)=>{const ep=(q.body||{}).endpoint;if(ep)await redis.hdel("subs",id(ep));r.json({ok:true})};
