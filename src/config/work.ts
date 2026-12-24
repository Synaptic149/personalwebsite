/** The disciplines a project can be tagged with. They drive the filters on the work index. */
export const disciplines = {
  identity: { label: "Electrical Engineering" },
  digital: { label: "Web & Systems Operations" },
  packaging: { label: "Outreach & Coordination" },
  campaign: { label: "3D CAD Modeling" },
  spatial: { label: "Video Editing" },
} as const;

export type Discipline = keyof typeof disciplines;
export const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];
