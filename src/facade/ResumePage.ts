import { ResumeImporter } from "../importer/ResumeImporter";
import { readFile } from "../utils/fsUtil";

/**
 * Фасад: єдина точка входу.
 */
export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    const rawJson = await this.fetchData(jsonPath);
    new ResumeImporter(rawJson).import();
  }

  private async fetchData(path: string): Promise<unknown> {
    return JSON.parse(await readFile(path));
  }
}
