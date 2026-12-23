export type LoginState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      /** The field the focus goes to; the message itself never says which one was wrong. */
      field?: "password";
      /** Put back into a form that was sent before the page's script ran. Never a password. */
      username?: string;
      remember?: boolean;
    };

export const initialLoginState: LoginState = { status: "idle" };

export const LOGIN_CLOSED = "Giriş şu anda kapalı. Daha sonra yeniden dene.";
