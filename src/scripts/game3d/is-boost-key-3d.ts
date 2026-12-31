const isBoostKey3d = (e: KeyboardEvent): boolean =>
  !e.repeat && (e.key === "ArrowUp" || e.key === "w" || e.key === "W");

export default isBoostKey3d;
