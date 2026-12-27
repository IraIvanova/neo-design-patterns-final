import {Skills} from "../models/ResumeModel";
import {IBlock} from "./BlockFactory";

export class SkillsBlock implements IBlock {
    constructor(private d: Skills) {
    }

    render(): HTMLElement {
        const sec = document.createElement("section");
        sec.className = "section skills";
        sec.innerHTML = "<h2>Skills</h2>";

        const skills = Object.entries(this.d);

        if (skills.length > 0) {
            const ul = document.createElement("ul");

            for (const [key, values] of skills) {
                const li = document.createElement("li");
                const bold = document.createElement("b");

                bold.textContent = `${key}:`;
                li.append(bold, ` ${values.join(", ")}`);
                ul.append(li);
            }

            sec.append(ul);
        }

        return sec;
    }
}
