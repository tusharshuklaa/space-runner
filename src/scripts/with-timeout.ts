// The work itself is not cancelled; the caller just stops waiting for it.
export default async function withTimeout<T>(work: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      work,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(Object.assign(new Error("Timed out"), { code: "cloud/timeout" })),
          ms,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
