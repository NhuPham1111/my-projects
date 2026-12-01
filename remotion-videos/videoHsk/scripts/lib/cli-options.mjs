export const parseOptions = (args, valueOptions, booleanOptions) => {
  const result = {};
  for (let index = 0; index < args.length; index++) {
    const argument = args[index];
    if (!argument.startsWith("--"))
      throw new Error(`Tham số không hợp lệ: ${argument}.`);
    const separator = argument.indexOf("=");
    const name = argument.slice(2, separator < 0 ? undefined : separator);
    if (!valueOptions.includes(name) && !booleanOptions.includes(name)) {
      throw new Error(`Không hỗ trợ tham số --${name}.`);
    }
    if (Object.hasOwn(result, name))
      throw new Error(`Tham số --${name} bị lặp.`);
    if (booleanOptions.includes(name)) {
      if (separator >= 0) throw new Error(`--${name} không nhận giá trị.`);
      result[name] = true;
      continue;
    }
    const value =
      separator >= 0 ? argument.slice(separator + 1) : args[++index];
    if (!value || value.startsWith("--"))
      throw new Error(`Thiếu giá trị cho --${name}.`);
    result[name] = value;
  }
  return result;
};
