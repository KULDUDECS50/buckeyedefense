import { JOIN_URL } from "./site";

export default function SubpageCta({ line }: { line: string }) {
  return (
    <div className="subpage-cta">
      <p>{line}</p>
      <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Join Buckeye Defense</a>
    </div>
  );
}
