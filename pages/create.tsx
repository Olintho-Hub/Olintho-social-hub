import Layout from "../components/Layout";
import Section from "../components/Section";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { useStore, type Post } from "../lib/useStore";

const themes = ["Chef Lifestyle","Behind the Scenes","Wellness & Tips","Travel & Events","Client Testimonial"] as const;
const types = ["Post","Reel","Story"] as const;

export default function Create(){
  const r = useRouter();
  const { posts, upsertPost, load, sets } = useStore();
  useEffect(()=>{ load(); }, [load]);

  const editing = useMemo(()=> posts.find(p=>p.id === r.query.id), [posts, r.query.id]);

  const [title,setTitle] = useState(editing?.title||"");
  const [caption,setCaption] = useState(editing?.caption||"");
  const [hashtags,setHashtags] = useState(editing?.hashtags||"");
  const [when,setWhen] = useState(editing?.when||"");
  const [type,setType] = useState<Post["type"]>(editing?.type||"Post");
  const [theme,setTheme] = useState<string>(editing?.theme||themes[0]);

  useEffect(()=>{ if(editing){
    setTitle(editing.title||""); setCaption(editing.caption||"");
    setHashtags(editing.hashtags||""); setWhen(editing.when||"");
    setType(editing.type); setTheme(editing.theme);
  }}, [editing]);

  function generate(){
    let c = "Grateful for clients who trust the craft. Cooking memories you can taste ✨";
    if(theme==="Chef Lifestyle") c="Caffeine in one hand, creativity in the other ☕👨‍🍳 Bringing warm flavors to life — one plate at a time.";
    if(theme==="Behind the Scenes") c="Behind the pass: timing, texture, and a little bit of magic. Tonight’s menu is all heart.";
    if(theme==="Wellness & Tips") c="Simple tip: season early, taste often. Your palate is the best tool in the kitchen 🧂✨";
    if(theme==="Travel & Events") c="Airport vibes, chef’s smile, and a carry-on full of ideas ✈️ Ready for the next table.";

    const base = ["#ChefLife","#PrivateChef","#SanDiegoEats","#FoodIsMemory","#Olintho","#FineDiningAtHome","#InstaFood","#CulinaryArts","#MenuDesign","#DinnerParty","#WellnessCooking"];
    const extra = theme==="Travel & Events" ? ["#AirportVibes","#TravelMood","#CoffeeInHand","#CatchFlightsNotFeelings"]
      : theme==="Wellness & Tips" ? ["#HealthyEating","#MindBodySoul","#RealFood","#EatWellLiveWell"]
      : theme==="Behind the Scenes" ? ["#BehindTheScenes","#KitchenDiaries","#PrepLife"] : [];
    const tags = [...base, ...extra];
    if(type==="Reel") tags.push("#IGReels","#ReelsOfInstagram");

    // shuffle a bit for variety
    for (let i=tags.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [tags[i],tags[j]]=[tags[j],tags[i]];}

    setCaption(c);
    setHashtags(tags.slice(0,18).join(" "));
  }

  function save(status:Post["status"]){
    const id = editing?.id || crypto.randomUUID();
    const p: Post = { id, title, caption, hashtags, when, type, theme, status };
    if(status==="scheduled" && !when){ alert("Pick a date/time"); return; }
    upsertPost(p);
    r.push("/");
  }

  return (
    <Layout>
      <div className="grid md:grid-cols-[2fr_1fr] gap-4">
        <Section title="Create Post">
          <div className="grid gap-3">
            <div className="flex gap-2 flex-wrap items-center">
              <label className="label">Type</label>
              <select className="input max-w-[160px]" value={type} onChange={e=>setType(e.target.value as Post["type"])}>
                {types.map(t=><option key={t}>{t}</option>)}
              </select>
              <label className="label">Theme</label>
              <select className="input max-w-[220px]" value={theme} onChange={e=>setTheme(e.target.value)}>
                {themes.map(t=><option key={t}>{t}</option>)}
              </select>
            </div>

            <input className="input" placeholder="Title (internal)" value={title} onChange={e=>setTitle(e.target.value)} />
            <textarea className="input" placeholder="Caption..." value={caption} onChange={e=>setCaption(e.target.value)} />
            <textarea className="input" placeholder="#Hashtags" value={hashtags} onChange={e=>setHashtags(e.target.value)} />

            <div className="flex gap-2 flex-wrap items-center">
              <input className="input max-w-[240px]" type="datetime-local" value={when} onChange={e=>setWhen(e.target.value)} />
              <button className="btn btn-primary" onClick={generate}>✨ Generate Caption + Hashtags</button>
            </div>

            <div className="flex gap-2">
              <button className="btn btn-primary" onClick={()=>save("draft")}>Save Draft</button>
              <button className="btn btn-ghost" onClick={()=>save("scheduled")}>Schedule</button>
            </div>
          </div>
        </Section>

        <Section title="Saved Hashtag Sets">
          <div className="flex gap-2 flex-wrap">
            {sets.map(s=>(
              <button key={s.id} className="btn btn-ghost" onClick={()=>setHashtags(s.tags)}>{s.name}</button>
            ))}
          </div>
        </Section>
      </div>
    </Layout>
  );
}