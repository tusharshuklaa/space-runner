// The Auth emulator lists the emails it would have sent; opening oobLink acts on one.
export default async function sentEmails(email: string) {
  const host = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  const response = await fetch(`http://${host}/emulator/v1/projects/demo-space-runner/oobCodes`);
  const { oobCodes } = (await response.json()) as {
    oobCodes: { email: string; requestType: string; oobLink: string }[];
  };
  return oobCodes.filter((sent) => sent.email === email);
}
