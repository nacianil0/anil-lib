import { NotFoundScreen } from "@/components/site/not-found-screen";
import { canRead } from "@/lib/auth/access";
import { getSessionUser } from "@/lib/auth/session-user";
import { openSeriesText } from "@/lib/content/series-shelf";

/**
 * For a reader these pages are closed to, says why the link they followed does not open.
 * The same words whether or not there is a chapter at the address, and never its name.
 */
export default async function BounNotFound() {
  const viewer = await getSessionUser();
  if (viewer && canRead(viewer.role, "boun")) return <NotFoundScreen />;
  return (
    <NotFoundScreen
      body={`Bu sayfa yalnız davetli hesaplara açık. ${openSeriesText()} hesapsız okuyabilirsin.`}
    />
  );
}
