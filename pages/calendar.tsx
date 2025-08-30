import Layout from "../components/Layout";
import Section from "../components/Section";
import { useEffect } from "react";
import { useStore } from "../lib/useStore";

export default function Cal(){
  const { posts, load } = useStore();
  useEffect(()=>{ load(); }, [load]);

  const days = Array.from({length:31}, (_,i)=>i+1);
  const itemsByDay = (d:number)=> posts.filter(p=> p.status==="scheduled" && p.when && new Date(p.when).getDate()===d);

  return (
    <Layout>
      <Section title="August Content Calendar (Demo)">
        <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
          {days.map(d=>(
            <div key={d} className="border rounded-2xl p-2 bg-white" style={{borderColor:"var(--line)"}}>
              <div className="text-xs text-gray-500">
                {new Date(new Date().getFullYear(),7,d).toLocaleDateString(undefined,{month:"short",day:"numeric"})}
              </div>
              {itemsByDay(d).map(i=>(<div key={i.id} className="pill">{i.title||"(untitled)"}</div>))}
            </div>
          ))}
        </div>
      </Section>
    </Layout>
  );
}