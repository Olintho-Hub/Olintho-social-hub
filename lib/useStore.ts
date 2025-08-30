import { create } from "zustand";

export type Post = {
  id: string;
  title: string;
  caption: string;
  hashtags: string;
  when?: string;
  type: "Post" | "Reel" | "Story";
  theme: string;
  status: "draft" | "scheduled";
};

export type DM = { keyword: string; reply: string };
export type Doc = { id: string; title: string; desc?: string; url: string };

type Store = {
  posts: Post[];
  dms: DM[];
  docs: Doc[];
  sets: { id: string; name: string; tags: string }[];
  load: () => void;
  seed: () => void;
  upsertPost: (p: Post) => void;
  removePost: (id: string) => void;
  saveDM: (d: DM) => void;
  deleteDM: (keyword: string) => void;
  saveDoc: (d: Doc) => void;
  deleteDoc: (id: string) => void;
  saveSet: (s: { id: string; name: string; tags: string }) => void;
  deleteSet: (id: string) => void;
};

const KEY = "osh_state_v1";

export const useStore = create<Store>((set, get) => ({
  posts: [],
  dms: [],
  docs: [],
  sets: [],

  load: (): void => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d: Partial<Store> = JSON.parse(raw);
      set({
        posts: (d.posts as Post[]) || [],
        dms: (d.dms as DM[]) || [],
        docs: (d.docs as Doc[]) || [],
        sets: (d.sets as { id: string; name: string; tags: string }[]) || [],
      });
    }
  },

  seed: (): void => {
    const now = new Date();
    const plus = (days: number) =>
      new Date(now.getTime() + days * 86400000).toISOString().slice(0, 16);

    const posts: Post[] = [
      {
        id: crypto.randomUUID(),
        title: "Airport Smile + Coffee",
        caption: "Caffeine in one hand, creativity in the other ☕",
        hashtags: "#AirportVibes #CoffeeInHand #ChefLife #TravelMood",
        when: plus(0),
        type: "Post",
        theme: "Travel & Events",
        status: "scheduled",
      },
      {
        id: crypto.randomUUID(),
        title: "Wellness Tip",
        caption: "Season early, taste often 🧂",
        hashtags: "#HealthyEating #WellnessCooking",
        when: plus(1),
        type: "Reel",
        theme: "Wellness & Tips",
        status: "scheduled",
      },
      {
        id: crypto.randomUUID(),
        title: "Behind the Scenes",
        caption: "Timing, texture, magic.",
        hashtags: "#BehindTheScenes #KitchenDiaries",
        type: "Post",
        theme: "Behind the Scenes",
        status: "draft",
      },
    ];

    const dms: DM[] = [
      {
        keyword: "menu",
        reply:
          "Olá {first_name}! Menu: https://chefolintho.com/menu — reply with DATE to check availability.",
      },
      {
        keyword: "pricing",
        reply:
          "Hi {first_name}, pricing depends on guest count and menu. Send GUESTS and DATE.",
      },
    ];

    const docs: Doc[] = [
      {
        id: crypto.randomUUID(),
        title: "Elegant Dinner Menu",
        desc: "Standard private dinner menu",
        url: "https://chefolintho.com/menu.pdf",
      },
    ];

    const sets = [
      {
        id: crypto.randomUUID(),
        name: "Travel + Coffee",
        tags: "#AirportVibes #TravelMood #CoffeeInHand #ChefLife #GlobetrotterLife",
      },
    ];

    set({ posts, dms, docs, sets });
    localStorage.setItem(KEY, JSON.stringify({ posts, dms, docs, sets }));
  },

  upsertPost: (p: Post): void => {
    const posts: Post[] = [...get().posts];
    const i: number = posts.findIndex((x: Post) => x.id === p.id);
    if (i >= 0) posts[i] = p;
    else posts.push(p);
    set({ posts });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts, dms: get().dms, docs: get().docs, sets: get().sets })
    );
  },

  removePost: (id: string): void => {
    const posts: Post[] = get().posts.filter((x: Post) => x.id !== id);
    set({ posts });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts, dms: get().dms, docs: get().docs, sets: get().sets })
    );
  },

  saveDM: (d: DM): void => {
    const dms: DM[] = [...get().dms];
    const i: number = dms.findIndex((x: DM) => x.keyword === d.keyword);
    if (i >= 0) dms[i] = d;
    else dms.push(d);
    set({ dms });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts: get().posts, dms, docs: get().docs, sets: get().sets })
    );
  },

  deleteDM: (keyword: string): void => {
    const dms: DM[] = get().dms.filter((x: DM) => x.keyword !== keyword);
    set({ dms });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts: get().posts, dms, docs: get().docs, sets: get().sets })
    );
  },

  saveDoc: (d: Doc): void => {
    const docs: Doc[] = [...get().docs, d];
    set({ docs });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts: get().posts, dms: get().dms, docs, sets: get().sets })
    );
  },

  deleteDoc: (id: string): void => {
    const docs: Doc[] = get().docs.filter((x: Doc) => x.id !== id);
    set({ docs });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts: get().posts, dms: get().dms, docs, sets: get().sets })
    );
  },

  saveSet: (s: { id: string; name: string; tags: string }): void => {
    const sets = [...get().sets, s];
    set({ sets });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts: get().posts, dms: get().dms, docs: get().docs, sets })
    );
  },

  deleteSet: (id: string): void => {
    const sets = get().sets.filter((x: { id: string }) => x.id !== id);
    set({ sets });
    localStorage.setItem(
      KEY,
      JSON.stringify({ posts: get().posts, dms: get().dms, docs: get().docs, sets })
    );
  },
}));