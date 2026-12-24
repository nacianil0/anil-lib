/**
 * The name an account was just recovered under, for the sign-in form that comes next. It
 * lives in this tab's memory alone: an address would be kept in the browser's history and
 * the server's logs, and storage would outlast the need for it.
 */
let known = "";

export function rememberName(username: string): void {
  known = username;
}

/** Read once: the next visitor to the form starts from an empty one. */
export function takeName(): string {
  const name = known;
  known = "";
  return name;
}
