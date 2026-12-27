import {Education} from "../models/ResumeModel";
import {IBlock} from "./BlockFactory";

export class EducationBlock implements IBlock {
    constructor(private d: Education[]) {
    }

    render(): HTMLElement {
        const el = document.createElement("section");
        el.className = "section education";
        el.innerHTML = "<h2>Education</h2>";

        for (const {institution, degree, field, graduation} of this.d) {
            const p = document.createElement("p");
            p.textContent = `${degree}, ${field}, ${institution}  (${graduation})`;
            el.append(p);
        }

        return el;
    }
}
