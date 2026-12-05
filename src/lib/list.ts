// English list separators without the serial comma: "a", "a and b", "a, b and c".
export const listSeparator = (index: number, length: number) =>
  index === 0 ? "" : index === length - 1 ? " and " : ", ";

export const joinList = (items: readonly string[]) =>
  items.map((item, index) => listSeparator(index, items.length) + item).join("");
