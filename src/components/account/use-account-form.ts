"use client";

import {
  startTransition,
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type FormEvent,
} from "react";

/** What went wrong, by the field it is about; `form` is about none of them. */
export type FormErrors = Partial<Record<string, string | null>>;

const CONNECTION_LOST = "Bağlantı kurulamadı. Yazdıkların duruyor; yeniden dene.";

type ActionState = { status: string; message?: string; field?: string };

function errorsOf(state: ActionState): FormErrors {
  return state.status === "error" && state.message
    ? { [state.field ?? "form"]: state.message }
    : {};
}

/** The form's own field of this name; a form sent whole never lacks one. */
export function fieldOf(form: HTMLFormElement | null, name: string): HTMLInputElement | null {
  const field = form?.elements.namedItem(name);
  return field instanceof HTMLInputElement ? field : null;
}

/** Runs `then` at once, or after the press that is under way has ended in its click. */
function usePressEnd() {
  const pressed = useRef(false);
  useEffect(() => {
    const down = () => {
      pressed.current = true;
    };
    const up = () => {
      pressed.current = false;
    };
    document.addEventListener("pointerdown", down, true);
    document.addEventListener("pointerup", up, true);
    document.addEventListener("pointercancel", up, true);
    return () => {
      document.removeEventListener("pointerdown", down, true);
      document.removeEventListener("pointerup", up, true);
      document.removeEventListener("pointercancel", up, true);
    };
  }, []);
  return useCallback((then: () => void) => {
    if (!pressed.current) return then();
    document.addEventListener("pointerup", () => window.setTimeout(then), { once: true });
  }, []);
}

/**
 * One behaviour for every account form: a mistake is said at its own field as soon as the
 * field is left, the first one takes the focus when the form is sent, and what was typed
 * stays. The form is handed to its server action from here instead of through `action`
 * alone, because React empties a form after an action; `action` still carries it when it is
 * sent before the page's script has run. The server repeats every check, and a form that
 * never reached it stays as it was.
 */
export function useAccountForm<S extends ActionState>(
  action: (previous: Awaited<S>, data: FormData) => Promise<Awaited<S>>,
  initial: Awaited<S>,
  {
    check,
    beforeSend,
    unanswered = CONNECTION_LOST,
    onResult,
  }: {
    /** The mistakes that can be seen without the server. */
    check?: (data: FormData) => FormErrors;
    /** Something to wait for before the form is sent. */
    beforeSend?: () => Promise<void> | undefined;
    /** Said when the form left but no answer came: what may have happened, what to try first. */
    unanswered?: string;
    onResult?: (state: Awaited<S>, form: HTMLFormElement | null) => void;
  } = {},
) {
  // Two of them, because only the action itself, not a function around it, can be posted
  // without the page's script. The second goes on from what such a post was answered with.
  const [posted, post] = useActionState(action, initial);
  const [state, dispatch, sending] = useActionState(
    async (previous: Awaited<S>, data: FormData): Promise<Awaited<S>> => {
      // Asked before sending: a connection that is gone only afterwards may have delivered it.
      const online = navigator.onLine;
      try {
        return await action(previous, data);
      } catch (error) {
        // What `fetch` throws. Anything else is not the reader's connection: a redirect,
        // which Next carries as an error, or an action this release no longer has.
        if (!(error instanceof TypeError)) throw error;
        setErrors({ form: online ? unanswered : CONNECTION_LOST });
        // News of an earlier sending would read as the outcome of this one.
        return previous.status === "error" ? previous : initial;
      }
    },
    posted,
  );
  const [errors, setErrors] = useState<FormErrors>(() => errorsOf(state));
  const [waiting, setWaiting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  const wantsFocus = useRef(false);
  const afterPress = usePressEnd();
  const pending = sending || waiting;

  const refuse = useCallback((found: FormErrors) => {
    wantsFocus.current = true;
    setErrors(found);
  }, []);

  // Once the message is on the page, so that the field is read out together with it.
  useEffect(() => {
    if (!wantsFocus.current) return;
    wantsFocus.current = false;
    const fields = [...(formRef.current?.elements ?? [])] as HTMLInputElement[];
    fields.find((field) => field.name && errors[field.name])?.focus();
  }, [errors]);

  const handleResult = useRef(onResult);
  useEffect(() => {
    handleResult.current = onResult;
  });
  useEffect(() => {
    if (state.status === "idle") return;
    refuse(errorsOf(state));
    handleResult.current?.(state, formRef.current);
  }, [state, refuse]);

  useEffect(() => {
    if (!pending) busy.current = false;
  }, [pending]);

  async function send(data: FormData) {
    const wait = beforeSend?.();
    if (wait) {
      setWaiting(true);
      await wait;
    }
    startTransition(() => {
      dispatch(data);
      setWaiting(false);
    });
  }

  function judge(name: string) {
    if (!check || !formRef.current || busy.current) return;
    const found = check(new FormData(formRef.current))[name];
    setErrors((current) => ({ ...current, [name]: found }));
  }

  return {
    state,
    errors,
    pending,
    formProps: {
      ref: formRef,
      action: post,
      // The browser's own bubbles speak the browser's language, not the site's.
      noValidate: true,
      onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (busy.current) return;
        const data = new FormData(event.currentTarget);
        const found = check?.(data) ?? {};
        refuse(found);
        if (Object.values(found).some(Boolean)) return;
        busy.current = true;
        void send(data);
      },
      onBlur(event: FocusEvent<HTMLFormElement>) {
        // A field and the button inside it, which shows what is being typed, are one place.
        const placeOf = (element: Element | null) =>
          element?.getAttribute("aria-controls") ?? element?.id;
        const place = placeOf(event.target);
        if (place && placeOf(event.relatedTarget) === place) return;
        const left = place ? document.getElementById(place) : event.target;
        if (!(left instanceof HTMLInputElement)) return;
        const { name, value } = left;
        // An empty field may just have been passed through; it is judged when sending. A
        // message that appeared under a press would push the pressed button away.
        if (name && value) afterPress(() => judge(name));
      },
      onInput(event: FormEvent<HTMLFormElement>) {
        const { name } = event.target as HTMLInputElement;
        setErrors((current) =>
          current[name] || current.form ? { ...current, [name]: null, form: null } : current,
        );
      },
    },
  };
}
