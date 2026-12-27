import resumeUrl from "../resume.json?url";
import { ResumePage } from "./facade/ResumePage";
import "./styles.css";

new ResumePage().init(resumeUrl).catch(console.error);
