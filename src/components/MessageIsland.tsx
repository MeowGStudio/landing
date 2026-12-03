import { Link } from "gatsby";
import { IslandShape } from "./IslandShape";
import { PalmTree } from "./PalmTree";

interface MessageIslandProps {
  tag: string;
  title: string;
  text: string;
  logo?: string;
  children?: React.ReactNode;
}

// Isla estática para las páginas interiores
export function MessageIsland({
  tag,
  title,
  text,
  logo,
  children,
}: MessageIslandProps) {
  return (
    <main className="main page">
      <article className="island island--static">
        <div className="island-float">
          <IslandShape blob={5} />
          <PalmTree />
          <div className="island-body">
            <span className="tag">{tag}</span>
            {logo && (
              <div className="island-logo" aria-hidden="true">
                <img src={logo} alt="" />
              </div>
            )}
            <h1>{title}</h1>
            <p>{text}</p>
            {children}
            <ul className="links">
              <li>
                <Link to="/">Volver al inicio</Link>
              </li>
            </ul>
          </div>
        </div>
      </article>
    </main>
  );
}
