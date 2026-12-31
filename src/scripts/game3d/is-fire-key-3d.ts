const isFireKey3d = (e: KeyboardEvent): boolean =>
  !e.repeat && (e.key === " " || e.key === "f" || e.key === "F");

export default isFireKey3d;
