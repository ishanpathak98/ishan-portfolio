/**
 * Console chapter data.
 *
 * The chapter explains one change's journey to a reader who does not work in
 * tech: no commands, no cluster names. The numbers are all from Ishan's
 * resume, written out in plain words.
 */

export type ConsoleFact = {
  label: string;
  value: string;
  note: string;
};

export type ConsoleStage = {
  id: string;
  name: string;
  /** One plain sentence: what happens at this step. */
  summary: string;
  /** Why the reader should care, in their own terms. */
  meaning: string;
  /** Short word for the dial. */
  status: string;
  facts: ConsoleFact[];
};

export const consoleStages: ConsoleStage[] = [
  {
    id: "written",
    name: "Written",
    summary:
      "Someone writes a change, and a teammate reads it before it is allowed to go anywhere.",
    meaning: "Two pairs of eyes on every change, so mistakes are caught by us, not by you.",
    status: "Read",
    facts: [
      { label: "Read by", value: "A teammate", note: "before anything moves" },
      { label: "Recorded", value: "Every change", note: "with who, what and when" },
      { label: "Size", value: "Small", note: "easy to undo if it is wrong" },
    ],
  },
  {
    id: "checked",
    name: "Checked",
    summary:
      "Machines repeat every test, and look for weak spots in the code, without being asked.",
    meaning: "The boring checks run every single time, so a release is never a guess.",
    status: "Checked",
    facts: [
      { label: "Tests", value: "Every change", note: "run by machine, not by hand" },
      { label: "Security", value: "Scanned", note: "before it can be released" },
      { label: "If it fails", value: "Stops here", note: "the change never reaches you" },
    ],
  },
  {
    id: "packed",
    name: "Packed",
    summary:
      "One sealed copy of the app is made, so it behaves the same on every machine it runs on.",
    meaning: "What we test is exactly what you get. No surprises on the way out.",
    status: "Sealed",
    facts: [
      { label: "Deploy time", value: "70% faster", note: "after the pipeline rework" },
      { label: "Copies", value: "Identical", note: "laptop to server" },
      { label: "Old version", value: "Kept", note: "ready if we must go back" },
    ],
  },
  {
    id: "released",
    name: "Released",
    summary:
      "The new version takes the place of the old one, step by step, while the service stays up.",
    meaning: "New work arrives without a pause in the middle of your day.",
    status: "Live",
    facts: [
      { label: "Jobs automated", value: "300+", note: "running on their own" },
      { label: "Pipeline uptime", value: "99%", note: "measured, not promised" },
      { label: "Manual steps", value: "None", note: "nobody copies files by hand" },
    ],
  },
  {
    id: "watched",
    name: "Watched",
    summary:
      "Dashboards and alerts keep watch after release. A problem reaches me before it reaches you.",
    meaning: "When something slips, it is found and fixed quietly, usually before anyone notices.",
    status: "Steady",
    facts: [
      { label: "Monitoring cost", value: "Halved", note: "same cover, half the bill" },
      { label: "Alerts handled", value: "350+", note: "each month" },
      { label: "Backups", value: "Every 12h", note: "kept safe and tested" },
    ],
  },
];
