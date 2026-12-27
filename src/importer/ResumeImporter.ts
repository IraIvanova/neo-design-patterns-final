import { BlockFactory, type BlockType } from "../blocks/BlockFactory";
import type { ResumeModel } from "../models/ResumeModel";
import { AbstractImporter } from "./AbstractImporter";

const BLOCK_ORDER: readonly BlockType[] = [
  "header",
  "summary",
  "experience",
  "education",
  "skills",
];

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  protected validate(): void {
    const data = this.raw ?? {};
    for (const key of BLOCK_ORDER) {
      if (!Object.hasOwn(data, key)) {
        throw new Error(`Відсутній обов’язковий блок: ${key}`);
      }
    }
  }

  protected map(): ResumeModel {
     return this.raw as ResumeModel;
  }

  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content");

    if (!root) {
      throw new Error("Не знайдено контейнер #resume-content");
    }

    const factory = new BlockFactory();
    BLOCK_ORDER.map((type) => root.append(factory.createBlock(type, model).render()));
  }
}
