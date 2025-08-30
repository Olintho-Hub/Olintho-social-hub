import Layout from "../components/Layout";
import Section from "../components/Section";
import { useStore } from "../lib/useStore";
import { useEffect, useState } from "react";

export default function Hashtags(){
  const { sets, saveSet, deleteSet, load } = useStore();
  const [name,setName] = useState(""); const [tags,setTags] = useState("");
  useEffect(()=>{ load(); }, [load]);

  return (
    <Layout>
      <div className="grid md:grid-cols-[2fr_1fr] gap-4">
        <Section title="Hashtag Library">
          <div className="flex gap-2 mb-2">
            <input className="input" placeholder="Set name (e.g., Travel + Coffee)" value={name} onChange={e=>setName(e.target.value)} />
            <button className="btn btn-primary" onClick={()=>{
              if(!name||!tags) return alert("Name & tags required");
              saveSet({id:crypto.randomUUID(), name, tags}); setName(""); setTags("");
            }}>Save Set</button>
          </div>
          <textarea className="input" placeholder="#AirportVibes #TravelMood #CoffeeInHand #ChefLife #SanDiegoEats" value={tags} onChange={e=>setTags(e.target.value)} />
        </Section>

        <Section title="Saved">
          <div className="flex flex-col gap-2">
            {sets.length===0 && <div className="text-gray-500">No sets yet.</div>}
            {sets.map(s=>(
              <div key={s.id} className="flex items-center justify-between border rounded-2xl px-3 py-2 bg-white" style={{borderColor:"var(--line)"}}>
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-gray-500">{s.tags}</div>
                </div>
                <button className="text-gray-600" onClick={()=>deleteSet(s.id)}>Delete</button>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </Layout>
  );
}