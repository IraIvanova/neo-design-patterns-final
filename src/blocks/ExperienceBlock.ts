import type { Experience } from "../models/ResumeModel";
import type { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

/** Компонувальник делегує рендеринг проєктів дочірнім блокам. */
export class ExperienceBlock implements IBlock {
  constructor(private experiences: Experience[]) {}

  render(): HTMLElement {
    const container = document.createElement("section");
    container.className = "section experience";
    container.innerHTML = "<h2>Experience</h2>";

    for (const { position, company, start, end, projects } of this.experiences) {
      const item = document.createElement("div");
      item.className = "experience-item";

      const title = document.createElement("b");
      title.textContent = position;
      item.append(title, ` at ${company} (${start} - ${end})`);

      for (const project of projects) {
        let child: IBlock = new ProjectBlock(project);

        if (project.isRecent) {
          child = new HighlightDecorator(child);
        }

        item.append(child.render());
      }

      container.append(item);
    }

    return container;
  }
}
