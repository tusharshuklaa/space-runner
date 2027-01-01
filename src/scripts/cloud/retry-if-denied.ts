// A higher write landing mid-transaction makes the rules reject this one; reading again settles it.
export default function retryIfDenied<T>(transact: () => Promise<T>): Promise<T> {
  return transact().catch((error) => {
    if (error?.code !== "permission-denied") throw error;
    return transact();
  });
}
