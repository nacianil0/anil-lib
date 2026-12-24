import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pad, UI } from "@/lib/content/labels";
import type { ArticleDescriptor } from "@/lib/content/types";
import type { SeriesRoadmap } from "@/lib/content/series-roadmap";
import type { SeriesStats } from "@/lib/content/series-stats";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { buttonSecondary } from "@/components/ui/classes";
import type { Arrival } from "@/lib/account-arrival";
import { ArrivalNotice } from "./arrival-notice";
import { HomeStart } from "./home-start";

export type SampleReading = {
  article: ArticleDescriptor;
  /** What the chapter is about, for someone who has read none of the series. */
  about: string;
  phaseNumber: number;
  phaseTitle: string;
};

type Props = {
  ai: {
    title: string;
    basePath: string;
    articles: ArticleDescriptor[];
    roadmap: SeriesRoadmap;
    stats: SeriesStats;
    samples: SampleReading[];
  };
  guvenlik: {
    title: string;
    subtitle: string;
    published: number;
    planned: number;
    phaseTitles: string[];
  };
  /** What just happened to the account of whoever arrives here, if anything. */
  arrival?: Arrival | null;
};

const sectionHeading = "font-serif text-2xl font-semibold leading-snug sm:text-3xl";
const section = "mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14";
/** A row that opens something: a finger tall, with the sign for "opens here" at its end. */
const row =
  "group flex min-h-12 items-center gap-3 border-t border-border py-2 transition-colors hover:text-accent";

/**
 * The public front page. Everything it states about the series is read from the
 * catalogue, the roadmap and the published files (see `series-stats.ts`); nothing on
 * it is a figure typed in by hand.
 */
export function PublicHome({ ai, guvenlik, arrival }: Props) {
  const figures = [
    `${ai.stats.articles} bölüm`,
    `${ai.roadmap.phases.length} faz`,
    `${ai.stats.references.toLocaleString("tr-TR")} kaynak`,
    `${ai.stats.figures} şekil`,
  ];

  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {arrival && <ArrivalNotice arrival={arrival} />}
        <section className="mx-auto max-w-5xl px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-16">
          <h1 className="max-w-3xl font-serif text-[2.1rem] font-semibold leading-[1.12] tracking-[-0.01em] sm:text-6xl sm:leading-[1.08]">
            Yapay zekâyı sıfırdan, kaynağıyla okumak.
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-text-muted sm:mt-6 sm:text-xl">
            <strong className="font-semibold text-text">{ai.title}</strong>, ilk kavramlardan
            araştırma pratiğine kadar her bölümü bir öncekinin üzerine kurulan bir öğrenme serisi.
            Hesap açmadan okunur, her bölümün sonunda dayandığı kaynaklar durur.
          </p>
          <div className="mt-6 sm:mt-8">
            <HomeStart articles={ai.articles} basePath={ai.basePath} />
          </div>
          <p className="mt-8 font-sans text-sm tabular-nums text-text-muted">
            {figures.join(" · ")}
          </p>
        </section>

        <section aria-labelledby="yapi" className="border-y border-border bg-surface">
          <div className={section}>
            <h2 id="yapi" className={sectionHeading}>
              {ai.roadmap.phases.length} fazda bir yol
            </h2>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-text-muted">
              Önce öğrenmenin temelleri, sonra modelin eğitimi ve kullanımı; ardından ajanlar,
              güvenlik ve değerlendirme; en sonda matematiksel omurga ve araştırma pratiği.
            </p>
            <ol className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
              {ai.roadmap.phases.map((phase, index) => (
                <li key={phase.id}>
                  <Link href={`${ai.basePath}#${phase.id}`} prefetch={false} className={row}>
                    <span className="w-5 shrink-0 text-right font-sans text-sm tabular-nums text-text-muted">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1 break-words font-serif text-lg font-semibold leading-snug">
                      {phase.title}
                    </span>
                    <span className="shrink-0 font-sans text-xs tabular-nums text-text-muted">
                      {UI.chapterCount(phase.articles.length)}
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="ornek" className={section}>
          <h2 id="ornek" className={sectionHeading}>
            Üç örnek bölüm
          </h2>
          <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-text-muted">
            Serinin başından, ortasından ve sonundan. Sırayla okumak en iyi sonucu verir; yine de
            her bölüm, dayandığı önceki bölümleri adıyla gösterir.
          </p>
          <ul className="mt-6">
            {ai.samples.map(({ article, about, phaseNumber, phaseTitle }) => (
              <li key={article.articleId}>
                <Link href={`${ai.basePath}/${article.slug}`} className={row}>
                  <span className="min-w-0 flex-1 py-1.5">
                    <span className="block font-serif text-xl font-semibold leading-snug">
                      <span className="tabular-nums text-text-muted">
                        {pad(article.readingOrder)}
                      </span>{" "}
                      {article.title}
                    </span>
                    <span className="mt-1 block max-w-3xl font-sans text-sm leading-relaxed text-text-muted">
                      {about}
                    </span>
                    <span className="mt-1 block font-sans text-xs text-text-muted">
                      {UI.phase(phaseNumber)} · {phaseTitle}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="guven-siniri" className="border-y border-border bg-surface">
          <div className={`${section} grid gap-8 md:grid-cols-[1.2fr_1fr]`}>
            <div>
              <h2 id="guven-siniri" className={sectionHeading}>
                {guvenlik.title}
              </h2>
              <p className="mt-3 max-w-xl font-serif text-lg leading-relaxed text-text-muted">
                {guvenlik.subtitle}
              </p>
              <p className="mt-3 font-sans text-sm text-text-muted">
                {UI.publishedAndPlanned(guvenlik.published, guvenlik.planned - guvenlik.published)}{" "}
                Ücretsiz bir hesapla okunur.
              </p>
              <Link href="/kayit?next=%2Fguvenlik" className={`mt-5 ${buttonSecondary}`}>
                Ücretsiz hesap aç
              </Link>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold">Konular</h3>
              <ul className="mt-2 list-disc pl-5 font-sans text-sm leading-relaxed text-text-muted">
                {guvenlik.phaseTitles.map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="yontem" className={section}>
          <h2 id="yontem" className={sectionHeading}>
            Nasıl hazırlanıyor
          </h2>
          <div className="mt-6 grid gap-8 font-sans text-sm leading-relaxed text-text-muted md:grid-cols-2">
            <div className="flex flex-col gap-5">
              <div>
                <h3 className="font-serif text-lg font-semibold text-text">Kaynak gösterilir</h3>
                <p className="mt-1">
                  Her bölüm, metinde dayandığı çalışmaları sonundaki Kaynakça’da bağlantısıyla
                  listeler; serinin tamamında {ai.stats.references.toLocaleString("tr-TR")} kaynak
                  var.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-text">
                  Sayılar koşuluyla aktarılır
                </h3>
                <p className="mt-1">
                  Serinin yazım kuralı: bir ölçüm aktarıldığında hangi modelde ve hangi koşulda
                  yapıldığı da yazılır. Bakım turları bu kuralın atlandığı yerleri arar ve düzeltir.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-text">Düzeltmeler görünür</h3>
                <p className="mt-1">
                  Yayımlanan bölümler bakım turlarında kaynaklarıyla yeniden karşılaştırılır. Okurun
                  aklında kalanı değiştiren bir düzeltme, bölümün başında tarihli bir “Gözden
                  geçirildi” notuyla gösterilir; şu an {ai.stats.revised} bölümde böyle bir not var.
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-text">Bir uyarı</h3>
              <p className="mt-1">
                Bu bölümler özgün araştırma ya da hakemli yayın değildir. Alanın yayımlanmış
                çalışmalarını Türkçe ve sıralı bir müfredatta anlatan, eğitim amaçlı derlemelerdir.
              </p>
              <p className="mt-3">
                Metinler büyük dil modelleri kullanılarak, site sahibinin yönettiği yazılı bir seri
                sözleşmesine göre yazıldı ve denetlendi. Kaynak eşleşmesi ve bağlantılar bakım
                turlarında yeniden kontrol edilir; yine de hata kalmış olabilir. Önemli bir sayıya
                ya da iddiaya dayanmadan önce kaynağını oku.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
