import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getSessionUser } from "@/lib/auth/session-user";
import { DATA_CONTROLLER, PRIVACY_UPDATED_AT, SITE_NAME } from "@/lib/site";
import { PrivacyControls } from "./privacy-controls";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gizlilik ve çerezler",
  description: `${SITE_NAME}'in tarayıcında ve sunucuda neyi, neden ve ne kadar süre tuttuğu.`,
  alternates: { canonical: "/gizlilik" },
  robots: { index: true, follow: true },
};

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="mt-12 scroll-mt-6 font-serif text-2xl font-semibold leading-snug text-text"
    >
      {children}
    </h2>
  );
}

type KeptItem = { title: string; what: string; when: string; until?: string; name: string };

/** What each stored thing is and when it is written, in words; its name waits in `Technical`. */
function KeptList({ label, items }: { label: string; items: KeptItem[] }) {
  return (
    <ul
      aria-label={label}
      className="mt-4 divide-y divide-border rounded-md border border-border bg-surface text-sm text-text"
    >
      {items.map((item) => (
        <li key={item.name} className="space-y-1.5 px-4 py-3.5">
          <h3 className="font-semibold">{item.title}</h3>
          <p>{item.what}</p>
          <p>
            <span className="text-text-muted">Ne zaman yazılır:</span> {item.when}
          </p>
          {item.until && (
            <p>
              <span className="text-text-muted">Ne kadar durur:</span> {item.until}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

const Code = ({ children }: { children: string }) => (
  <code className="font-mono text-xs [overflow-wrap:anywhere]">{children}</code>
);

/** The names and abbreviations behind a section, for whoever wants to check them. */
function Technical({ items = [], children }: { items?: KeptItem[]; children: React.ReactNode }) {
  return (
    <details className="group mt-3 text-sm">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
        Teknik ayrıntı
        <ChevronRight
          className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="mt-1 space-y-3 rounded-md border border-border bg-surface px-4 py-3.5">
        {items.length > 0 && (
          <dl className="space-y-2">
            {items.map((item) => (
              <div key={item.name}>
                <dt>{item.title}</dt>
                <dd className="text-text">
                  <Code>{item.name}</Code>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {children}
      </div>
    </details>
  );
}

const COOKIES: KeptItem[] = [
  {
    title: "Oturum çerezi",
    what: "Hesabınla açtığın oturumu tanır. Sayfadaki kod onu okuyamaz, başka sitelere gönderilmez.",
    when: "Giriş yaptığında ya da hesap açtığında.",
    until:
      "“Beni hatırla” işaretliyse 7 gün. Değilse tarayıcıyı kapatınca silinir; sunucu da onu en çok 12 saat kabul eder.",
    name: "anil_lib_auth",
  },
];

/** `added`: the account is one the site owner added, which only the owner can have deleted. */
const browserItems = (signedIn: boolean, added: boolean): KeptItem[] => [
  {
    title: "Hesapsız okuma kaydın",
    what: "Son okuduğun yazı, tam metinlerdeki ve özetlerdeki konumun, bitirdiklerin, yer imlerin ve işaretlediğin metin parçaları. Ayrıca bu tarayıcıya özgü rastgele bir cihaz numarası; hesapsız okurken hiçbir yere gönderilmez.",
    when: signedIn
      ? "Hesapsız okurken. Kaydetmeyi, çıkış yaptıktan sonra bu sayfadan kapatabilirsin."
      : "Bir yazıyı okurken. Kaydetmeyi yukarıdan kapatabilirsin.",
    name: "anil-lib:reader-data:v2:local",
  },
  {
    title: "Hesabındaki okuma kaydının kopyası",
    what: `Hesapla okurken aynı bilgilerin bu tarayıcıdaki kopyası ve henüz sunucuya ulaşmamış değişiklikler. Her hesabın kaydı ayrıdır; bir hesap ötekinin ya da hesapsız okumanın verisini görmez. Çıkış yapınca kopya tarayıcıda kalır; ortak bir bilgisayardaysan yukarıdan silebilirsin. ${
      added
        ? "Hesabın silinince de buradaki kopya kalır; onu da yukarıdan silersin."
        : "Hesabını silersen sildiğin tarayıcıdaki kopya da silinir."
    }`,
    when: "Hesapla okurken.",
    name: "anil-lib:reader-data:v2:<hesap>",
  },
  {
    title: "Okuma ayarların",
    what: "Tema, yazı boyutu, satır aralığı gibi ayarlar; bir de bölümleri özet olarak mı, tam metin olarak mı açtığın.",
    when: "Yalnızca bir ayarı değiştirdiğinde.",
    name: "anil-lib:reader-preferences:v1",
  },
  {
    title: "Kaldığın yeri saklamama tercihin",
    what: "Hesapsız okurken kaldığın yeri saklamayı kapattıysan bu tercih.",
    when: "Yalnızca kapattığında.",
    name: "anil-lib:local-reading:v1",
  },
  {
    title: "Bir kerelik bilginin görüldüğü",
    what: "Hesapsız okuduklarının hesabına eklenmediğinin sana bir kez söylendiği.",
    when: "Bu tarayıcıda hesapsız okuduktan sonra hesabınla ilk kez ana sayfayı ya da bir bölümü açtığında.",
    name: "anil-lib:local-notice:v1",
  },
];

/**
 * Written from the code, not from a template: every cookie and storage key named here
 * is one the site actually sets (src/lib/auth/session-cookie.ts, src/lib/reader/version.ts,
 * src/lib/reader-data/local-tracking.ts and local-notice.ts), and nothing it does is left out. A change to
 * what the site stores must change this page in the same commit.
 */
export default async function PrivacyPage() {
  const viewer = await getSessionUser();
  const signedIn = viewer !== null;
  const added = viewer?.role === "user";
  const items = browserItems(signedIn, added);
  const updated = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long" }).format(
    new Date(`${PRIVACY_UPDATED_AT}T12:00:00Z`),
  );

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader signedIn={signedIn} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <article className="mx-auto max-w-3xl px-5 py-10 font-sans text-[0.95rem] leading-relaxed text-text-muted sm:px-8 sm:py-14">
          <h1 className="font-serif text-3xl font-semibold leading-tight text-text sm:text-4xl">
            Gizlilik ve çerezler
          </h1>
          <p className="mt-2 text-sm">Son güncelleme: {updated}</p>
          <p className="mt-4 text-text">
            Bu sayfa, {SITE_NAME}’in tarayıcında ve sunucuda neyi, neden ve ne kadar süre tuttuğunu
            anlatır. Aşağıdaki listeler eksiksizdir; listede olmayan bir şey tutulmaz.
          </p>

          <H2 id="kisaca">Kısaca</H2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              Analitik, reklam ya da üçüncü taraf izleme çerezi yok. Sayfalar başka bir siteden kod,
              yazı tipi ya da görsel yüklemez.
            </li>
            <li>
              Hesap açmadan okuyorsan hiçbir çerez yazılmaz. Son okuduğun yer, bitirdiklerin, yer
              imlerin ve işaretlerin yalnızca bu tarayıcıda durur, sunucuya gönderilmez.
            </li>
            <li>
              Hesapla okursan tek çerez oturum çerezidir. Okuma bilgilerin, cihazların arasında
              eşitlenebilmesi için sunucuda saklanır;{" "}
              {added
                ? "hesabını site sahibi açtı, okuma ilerlemeni görür."
                : "hesabını istediğin an silebilirsin."}
            </li>
          </ul>

          <H2 id="kontroller">Bu tarayıcıda senin denetimin</H2>
          <div className="mt-4 rounded-md border border-border bg-surface p-4 sm:p-5">
            <PrivacyControls signedIn={signedIn} />
          </div>
          {signedIn && (
            <p className="mt-3 text-sm">
              Okuma kayıtlarını silmek hesabındakilere dokunmaz; buradaki kopya gider, sen okudukça
              geri gelir. Yalnız bu tarayıcıda duranlar geri gelmez: hesapsız okuduklarının kaydı ve
              henüz eşitlenmemiş son değişiklikler. Hesabın kendisi için{" "}
              <Link
                href="/hesap"
                className="text-accent underline underline-offset-4 hover:no-underline"
              >
                Hesabım
              </Link>{" "}
              sayfasına bak.
            </p>
          )}

          <H2 id="cerezler">Çerezler</H2>
          <KeptList label="Sitenin yazdığı çerezler" items={COOKIES} />
          <p className="mt-3">
            Bu çerez, istediğin hizmeti, yani hesabınla okumayı sunmak için gereklidir ve başka bir
            amaçla kullanılmaz. Tarayıcıyı kapattıktan sonra da süren bir oturum yalnızca giriş
            ekranındaki “Beni hatırla” kutusunu kendin işaretlersen kurulur.
          </p>
          <Technical items={COOKIES}>
            <p>Çerezin özellikleri: HttpOnly, Secure, SameSite=Lax.</p>
          </Technical>

          <H2 id="yerel-okuma">Tarayıcında saklananlar</H2>
          <p className="mt-4">
            Aşağıdakiler bu tarayıcının yerel deposunda durur. Hesapsız okurken hiçbiri sunucuya
            gönderilmez; tarayıcının site verilerini silerek ya da sayfanın başındaki düğmelerle
            istediğin an kaldırabilirsin.
          </p>
          <KeptList label="Bu tarayıcıda saklananlar" items={items} />
          <p className="mt-3">
            Sitenin eski sürümlerinden kalmış olabilecek üç kayıt yalnızca bir kez taşınmak için
            okunur ve sonra silinir. Tarayıcının başka hiçbir deposu kullanılmaz.
          </p>
          <Technical items={items}>
            <p>
              Eski sürümlerden kalmış olabilecekler: <Code>anil-lib:reader-progress:v1</Code>,{" "}
              <Code>anil-lib:reader-data:v2</Code>, <Code>anil-lib:theme</Code>.
            </p>
            <p>Hepsi localStorage’da durur; sessionStorage ve IndexedDB kullanılmaz.</p>
          </Technical>

          <H2 id="hesap">Hesap açarsan sunucuda saklananlar</H2>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-text">Hesap bilgileri:</strong> kullanıcı adın;{" "}
              {added ? (
                <>
                  hesabı kimin açtığı, açılış ve son giriş zamanları. Parolan okunur hâlde
                  saklanmaz; yalnız geri çevrilemeyen bir izi durur.
                </>
              ) : (
                <>
                  hesabın açılış, son giriş ve son parola değişikliği zamanları. Parolan ve kurtarma
                  kodun okunur hâlde saklanmaz; yalnız geri çevrilemeyen birer izleri durur.
                </>
              )}{" "}
              E-posta adresi ya da başka bir kişisel bilgi istenmez.
            </li>
            {added && (
              <li>
                <strong className="font-semibold text-text">Site sahibinin gördükleri:</strong>{" "}
                Hesabını site sahibi açtı. Kullanıcı adını, hesabının açılışını ve son girişini;
                hangi yazıyı açtığını, ne zaman ve ne kadarını okuduğunu, bitirdiklerini, şu an
                okuduğunu; yer imi ve işaret sayını görür, okuma kaydını sıfırlayabilir.
                İşaretlediğin metinler ona gösterilmez.
              </li>
            )}
            <li>
              <strong className="font-semibold text-text">Okuma bilgileri:</strong> tam metinlerdeki
              ve özetlerdeki ilerlemen ile konumun, yer imlerin, işaretlediğin metin parçaları ve
              bunların eşitlenmesi için gereken kayıtlar (işlem numarası, cihaz numarası, zaman).
            </li>
            <li>
              <strong className="font-semibold text-text">Kötüye kullanıma karşı sayaçlar:</strong>{" "}
              giriş, hesap açma ve kurtarma denemelerini sınırlamak için tutulur. İnternet (IP)
              adresin ve kullanıcı adın bu sayaçlarda okunur hâlde durmaz; yalnız geri çevrilemeyen
              birer izleri tutulur. Bir günden eski sayaçlar, yeni denemeler kaydedilirken silinir.
            </li>
          </ul>
          <p className="mt-4">
            <strong className="font-semibold text-text">Amaç:</strong> hesabını ve okuma
            bilgilerinin eşitlenmesini sağlamak, hesapları ve siteyi kötüye kullanıma karşı korumak.
            Bu bilgiler reklam ya da profil çıkarma için kullanılmaz, satılmaz,{" "}
            {added ? "site sahibinden başkasıyla" : "kimseyle"} paylaşılmaz.
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-text">Süre:</strong>{" "}
            {added ? (
              <>
                hesap bilgileri ve okuma bilgilerin hesabın silinene kadar durur. Bu hesap buradan
                silinemez; silinmesini{" "}
                <a
                  href="#iletisim"
                  className="text-accent underline underline-offset-4 hover:no-underline"
                >
                  site sahibinden iste
                </a>
                .
              </>
            ) : (
              <>
                hesap bilgileri ve okuma bilgilerin hesabını silene kadar durur. “Hesabım”
                sayfasındaki silme işlemi hesabı ve ona bağlı bütün okuma bilgilerini tek seferde,
                kalıcı olarak siler.
              </>
            )}
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-text">Altyapı:</strong> site Vercel’de
            barındırılır; hesap ve okuma bilgileri Neon’un PostgreSQL veritabanında tutulur. Bu
            hizmet sağlayıcıların sunucuları Türkiye dışında olabilir. Barındırma sağlayıcısı,
            siteyi sunabilmek için istek kayıtları (örneğin IP adresi, zaman, istenen adres)
            tutabilir; bu kayıtlar sağlayıcının kendi politikasına tabidir.
          </p>
          <Technical>
            <p>
              İzler: parola için scrypt, kurtarma kodu için SHA-256 özeti; sayaçlardaki adres ve
              kullanıcı adı için HMAC.
            </p>
          </Technical>

          <H2 id="haklar">Hakların</H2>
          <p className="mt-4">
            6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi uyarınca kişisel
            verilerinin işlenip işlenmediğini öğrenme, işlenmişse bilgi isteme, düzeltilmesini ya da
            silinmesini isteme ve itiraz etme hakların var.{" "}
            {added
              ? "Hesabının ve okuma bilgilerinin silinmesini site sahibinden istersin;"
              : "Hesabını ve okuma bilgilerini kendin silebilirsin;"}{" "}
            tarayıcındaki bilgiler zaten yalnızca senin elinde.
          </p>
          <p id="iletisim" className="mt-3 scroll-mt-6 break-words">
            <strong className="font-semibold text-text">Veri sorumlusu ve iletişim:</strong>{" "}
            {DATA_CONTROLLER ? (
              <>
                {DATA_CONTROLLER.name}
                {DATA_CONTROLLER.contact ? ` · ${DATA_CONTROLLER.contact}` : null}
              </>
            ) : (
              <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">
                Henüz eklenmedi; site herkese açılmadan önce sahibi tarafından eklenecek.
              </span>
            )}
          </p>
        </article>
      </main>
      <SiteFooter signedIn={signedIn} />
    </div>
  );
}
