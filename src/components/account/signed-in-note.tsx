import Link from "next/link";
import type { ReactNode } from "react";
import { buttonPrimary } from "@/components/ui/classes";
import { AccountHeading } from "./account-heading";

/** What the sign-in, sign-up and recovery pages show someone who is already signed in. */
export function SignedInNote({
  username,
  next,
  children,
}: {
  username: string;
  next: string;
  children?: ReactNode;
}) {
  return (
    <>
      <AccountHeading title={`${username} olarak giriş yaptın.`}>{children}</AccountHeading>
      <Link href={next} className={`mt-6 ${buttonPrimary}`}>
        Okumaya dön
      </Link>
    </>
  );
}
