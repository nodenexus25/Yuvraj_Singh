import type { Education } from "@/lib/schemas";

export const education = [
  {
    id: "akgec",
    degree: "B.Tech, Information Technology",
    school: "Ajay Kumar Garg Engineering College",
    location: "Ghaziabad, India",
    start: "2022-11",
    end: "2026-06",
    details: [
      "Relevant coursework: Data Structures, Algorithms, Operating Systems, DBMS, Computer Networks.",
    ],
  },
  {
    id: "kdb",
    degree: "Senior Secondary (Physics, Chemistry, Maths)",
    school: "KDB Public School",
    start: "2021",
    end: "2022",
    details: [],
  },
] satisfies Education[];
