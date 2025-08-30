export default function Section({ title, children }:{title:string; children:any}) {
  return <div className="card"><h2 className="text-lg font-semibold mb-2">{title}</h2>{children}</div>;
}