import { Fragment } from "react";
import { Link } from "gatsby";
import type { IslandBlock, IslandData, ProjectItem } from "../types";
import { IslandShape } from "./IslandShape";
import { PalmTree } from "./PalmTree";
import { PixelIcon } from "./PixelIcon";

const Chips = ({ items }: { items: string[] }) => (
  <ul className="chips">
    {items.map((item) => (
      <li key={item} className="chip">
        {item}
      </li>
    ))}
  </ul>
);

const PathBlock = ({ title, text }: { title: string; text: string }) => (
  <div className="path">
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

const ProjectIcon = ({ item }: { item: ProjectItem }) => {
  const img = <img src={item.logo} alt={item.label} loading="lazy" />;
  if (item.external) {
    return (
      <a
        className="project-icon"
        href={item.href}
        target="_blank"
        rel="noopener"
        aria-label={item.label}
      >
        {img}
      </a>
    );
  }
  return (
    <Link className="project-icon" to={item.href} aria-label={item.label}>
      {img}
    </Link>
  );
};

const ProjectsBlock = ({
  items,
  style,
}: {
  items: ProjectItem[];
  style?: React.CSSProperties;
}) => (
  <ul className="projects" style={style}>
    {items.map((item) => (
      <li key={item.id}>
        <ProjectIcon item={item} />
      </li>
    ))}
  </ul>
);

function renderFlow(block: IslandBlock, key: number) {
  switch (block.type) {
    case "title":
      return <h2 key={key}>{block.text}</h2>;
    case "paragraph":
      return <p key={key}>{block.text}</p>;
    case "paths":
      return (
        <div key={key} className="paths">
          {block.paths.map((path) => (
            <PathBlock key={path.title} {...path} />
          ))}
        </div>
      );
    case "method":
      return (
        <Fragment key={key}>
          <p className="method-title">{block.title}</p>
          <Chips items={block.items} />
        </Fragment>
      );
    case "projects":
      return <ProjectsBlock key={key} items={block.items} />;
  }
}

function toSteps(blocks: IslandBlock[]) {
  const cell = { gridArea: "1 / 1" };
  return blocks.flatMap((block, i) => {
    switch (block.type) {
      case "title":
        return [
          <h2 key={i} style={cell}>
            {block.text}
          </h2>,
        ];
      case "paragraph":
        return [
          <p key={i} style={cell}>
            {block.text}
          </p>,
        ];
      case "paths":
        return block.paths.map((path) => (
          <div key={path.title} className="path" style={cell}>
            <h3>{path.title}</h3>
            <p>{path.text}</p>
          </div>
        ));
      case "method":
        return [
          <div key={i} style={cell}>
            <p className="method-title">{block.title}</p>
            <Chips items={block.items} />
          </div>,
        ];
      case "projects":
        return [<ProjectsBlock key={i} items={block.items} style={cell} />];
    }
  });
}

interface IslandSectionProps {
  data: IslandData;
  animated: boolean;
}

export function IslandSection({ data, animated }: IslandSectionProps) {
  const { id, variant, flip, blob, icon, tag, blocks, links } = data;
  const linkList = links && (
    <ul className="links" style={animated ? { gridArea: "1 / 1" } : undefined}>
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <section
        className={`stop stop--${variant}${flip ? " flip" : ""}`}
        id={id}
      >
        <div className="buoy">
          <div className="marker">
            <PixelIcon name={icon} />
          </div>
          <span className="ripple" aria-hidden="true" />
        </div>
        <article className="island">
          <div className="island-float">
            <IslandShape blob={blob} />
            <PalmTree />
            <div className="island-body" key={animated ? "animated" : "static"}>
              <span className="tag">{tag}</span>
              {animated ? (
                <div className="island-stage">
                  {toSteps(blocks)}
                  {linkList}
                </div>
              ) : (
                <>
                  {blocks.map(renderFlow)}
                  {linkList}
                </>
              )}
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
