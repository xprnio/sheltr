export const lazyBuilder = <T>(builder: () => T | Promise<T>) => {
  let instance: undefined | T;

  return async () => {
    instance ??= await builder()
    return instance;
  };
}
