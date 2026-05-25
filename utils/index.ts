export const isEmpty = (obj: object): boolean =>
  obj != null && Object.keys(obj).length === 0;
