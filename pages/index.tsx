import Layout from "../components/Layout";
import Section from "../components/Section";
import Link from "next/link";
import { useEffect } from "react";
import { useStore } from "../lib/useStore";
import type { Post } from "../lib/useStore";

export default function Home() {
  const { posts, seed, load } = useStore();

  // Load saved state from localStorage on mount
  useEffect(() => { load(); }, [load]);

const upcoming = posts
  .filter((p: Post) => p.status === "scheduled")
  .sort((a: Post, b: Post) =>
    new Date(a.when || "").getTime() - new Date(b.when || "").getTime()
  )
  .slice(0, 5);

const scheduled = posts.filter((p: Post) => p.status === "scheduled").length;
const drafts = posts.filter((p: Post) => p.status === "draft").length;

  return (
    <Layout>
      <div className="grid md:grid-cols-[2fr_1fr] gap-4">
        <Section title="This Week">
          <div className="grid grid-cols-3 gap-3 mb-3">
            <div className="card border-dashed">
              <div className="text-sm text-gray-600">Scheduled</div>
              <div className="text-2xl font-bold">{scheduled}</div>
            </div>
            <div className="card border-dashed">
              <div className="text-sm text-gray-600">Drafts</div>
              <div className="text-2xl font-bold">{drafts}</div>
            </div>
            <div className="card border-dashed">
              <div className="text-sm text-gray-600">Auto-DM Triggers</div>
              <div className="text-2xl font-bold">—</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Link href="/create" className="btn btn-primary">New Post</Link>
            <button className="btn btn-ghost" onClick={()=>seed()}>Load Demo</button>
          </div>
        </Section>

        <Section title="Upcoming">
          <div className="flex flex-col gap-2">
            {upcoming.length===0 && <div className="text-gray-500">No scheduled posts yet.</div>}
            {upcoming.map(p=>(
              <div key={p.id} className="flex items-center justify-between border border-[var(--line)] rounded-2xl px-3 py-2 bg-white">
                <div>
                  <div className="font-medium">
                    {p.title||"(untitled)"} <span className="pill">{p.type}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {p.when ? new Date(p.when).toLocaleString() : ""}
                  </div>
                </div>
                <Link href={`/create?id=${p.id}`} className="text-gray-600">Edit</Link>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </Layout>
  );
}