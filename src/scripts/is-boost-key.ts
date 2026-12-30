const isBoostKey = (e: KeyboardEvent): boolean => [" ", "ArrowUp", "w", "W"].includes(e.key);

export default isBoostKey;
