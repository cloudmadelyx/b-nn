module.exports=(q,r)=>r.json({key:process.env.VAPID_PUBLIC_KEY||""});
