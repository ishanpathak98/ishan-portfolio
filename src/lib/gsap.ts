import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once, before any component effect runs.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
