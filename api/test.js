const {webpush}=require("./_lib");
module.exports=async(q,r)=>{
  try{await webpush.sendNotification((q.body||{}).sub,JSON.stringify({title:"Testvarsel",body:"Varsler fungerer",tag:"test"}));r.json({ok:true})}
  catch(e){r.status(500).json({error:String(e.statusCode||e.message)})}
};
