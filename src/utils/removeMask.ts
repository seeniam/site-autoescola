export const removeMask = (str: string) => {
  if (!str) return str;
  const regex = /[&\/\\#,+()$~%.'":*?<>{}-\s]/g;
  return str.replace(regex, "");
};

export function removeSpaces(str: string) {
  if (!str) return str;
  const stringWithoutSpaces = str.replace(/\s/g, "");
  return stringWithoutSpaces;
}
