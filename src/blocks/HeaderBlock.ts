import { ResumeModel } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class HeaderBlock implements IBlock {
  constructor(private d: ResumeModel["header"]) {}

  render(): HTMLElement {
    const header = document.createElement("header");
    header.className = "section header";

    const {fullName, title, contacts} = this.d;
    header.innerHTML += `<h1>${fullName}</h1><p>${title}</p><p>${contacts.email}, ${contacts.phone}, ${contacts.location} </p>`

    return header;
  }
}
