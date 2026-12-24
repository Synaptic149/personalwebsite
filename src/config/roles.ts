/** Company roles that can be used to connect projects to resume experience. */
export const companyRoles = {
  leadWebDeveloper: { title: "Lead Web Developer", company: "Hawkbotics" },
} as const;

export type CompanyRole = keyof typeof companyRoles;
export const companyRoleKeys = Object.keys(companyRoles) as [CompanyRole, ...CompanyRole[]];
