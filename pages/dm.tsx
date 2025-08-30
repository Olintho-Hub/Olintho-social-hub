import Layout from "../components/Layout";
import Section from "../components/Section";
import { useStore } from "../lib/useStore";
import { useEffect, useState } from "react";

export default function DM(){
  const { dms, saveDM, deleteDM, load } = useStore();
  const [kw,setKw] = useState(""); const [reply,setReply] = useState("");
  useEffect(()=>{ load(); }, [load]);

  return (
    <Layout>
      <div className="grid md:grid-cols-[2fr_1fr] gap-4">
        <Section title="DM Triggers">
          <input className="input mb-2" placeholder="Keyword (e.g., menu)" value={kw} onChange={e=>setKw(e.target.value)} />
          <textarea className="input mb-2" placeholder="Auto-reply (use {first_name})" value={reply} onChange={e=>setReply(e.target.value)} />
          <button className="btn btn-primary" onClick={()=>{
            if(!kw||!reply) return alert("Keyword & reply required");
            saveDM({ keyword: kw.toLowerCase(), reply }); setKw(""); setReply("");
          }}>Save Trigger</button>
        </Section>

        <Section title="Active Triggers">
          <div className="flex flex-col gap-2">
            {dms.length===0 && <div className="text-gray-500">No triggers yet.</div>}
            {dms.map(d=>(
              <div key={d.keyword} className="flex items-center justify-between border rounded-2xl px-3 py-2 bg-white" style={{borderColor:"var(--line)"}}>
                <div><b>{d.keyword}</b><div className="text-xs text-gray-500">{d.reply}</div></div>
                <button className="text-gray-600" onClick={()=>deleteDM(d.keyword)}>Delete</button>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </Layout>
  );
}