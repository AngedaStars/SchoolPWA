import { deliver, type Subscription } from "./webpush12.ts";
const service = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const url = Deno.env.get("SUPABASE_URL")! + "/rest/v1/rpc/angeda_period_jobs";
type Job = {device:string; starts:number; subscription:Subscription};
Deno.serve(async req=>{
  if(req.method!=="POST")return new Response(null,{status:405});
  try {
    // A database-generated, one-use ticket authorises only the currently due batch.
    const ticket=req.headers.get("x-period-ticket");
    if(!ticket||!/^[0-9a-f-]{36}$/.test(ticket))return new Response(null,{status:403});
    async function rpc(results:unknown=null){
      const res=await fetch(url,{method:"POST",headers:{apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json"},body:JSON.stringify({ticket,results})});
      if(!res.ok)throw new Error("Dispatch unavailable");
      return res.json();
    }
    const batch=await rpc();
    if(!batch?.jobs)return new Response(null,{status:403});
    const results=await Promise.all(batch.jobs.map(async (job:Job)=>({
      device:job.device,starts:job.starts,status:await deliver(batch.pair,job.subscription,job.starts)
    })));
    await rpc(results);
    return new Response(null,{status:204});
  } catch {return new Response(null,{status:503})}
});
