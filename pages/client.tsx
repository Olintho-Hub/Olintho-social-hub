import Layout from "../components/Layout";
import Section from "../components/Section";
import { useStore } from "../lib/useStore";
import { useEffect, useState } from "react";

export default function Client(){
  const { docs, saveDoc, deleteDoc, load } = useStore();
  const [title,setTitle]=useState(""); const [desc,setDesc]=useState(""); const [url,setUrl]=useState("");
  useEffect(()=>{ load(); }, [load]);

  return (
    <Layout>
      <div className="grid md:grid-cols-[2fr_1fr] gap-4">
        <Section title="Client Materials">
          <input className="input mb-2" placeholder="Title (e.g., Elegant Dinner Menu)" value={title} onChange={e=>setTitle(e.target.value)} />
          <textarea className="input mb-2" placeholder="Short description" value={desc} onChange={e=>setDesc(e.target.value)} />
          <input className="input mb-2" placeholder="Public file link (PDF/menu/brochure)" value={url} onChange={e=>setUrl(e.target.value)} />
          <button className="btn btn-primary" onClick={()=>{
            if(!title||!url) return alert("Title & link required");
            saveDoc({ id: crypto.randomUUID(), title, desc, url }); setTitle(""); setDesc(""); setUrl("");
          }}>Save Material</button>
        </Section>

        <Section title="Available Materials">
          <div className="flex flex-col gap-2">
            {docs.length===0 && <div className="text-gray-500">No materials yet.</div>}
            {docs.map(d=>(
              <div key={d.id} className="flex items-center justify-between border rounded-2xl px-3 py-2 bg-white" style={{borderColor:"var(--line)"}}>
                <div>
                  <div className="font-medium">{d.title}</div>
                  <div className="text-xs text-gray-500">{d.desc}</div>
                  <div className="text-xs"><span className="text-gray-500">Link:</span> {d.url}</div>
                </div>
                <button className="text-gray-600" onClick={()=>deleteDoc(d.id)}>Delete</button>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </Layout>
  );
}