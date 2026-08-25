"use client";

import { BeallsV2BrandArchPanel } from "@/components/case-study/BeallsV2BrandArchPanel";
import { BeallsV2BrandGrid } from "@/components/case-study/BeallsV2BrandGrid";
import { BeallsV2FloridaBrandGrid } from "@/components/case-study/BeallsV2FloridaBrandGrid";
import { BeallsV2HomeCentricBrandGrid } from "@/components/case-study/BeallsV2HomeCentricBrandGrid";
import { BeallsV2EmailPanel } from "@/components/case-study/BeallsV2EmailPanel";
import { BeallsV2FloridaEmailPanel } from "@/components/case-study/BeallsV2FloridaEmailPanel";
import { BeallsV2HomeCentricEmailPanel } from "@/components/case-study/BeallsV2HomeCentricEmailPanel";
import { BeallsV2FadeCarousel } from "@/components/case-study/BeallsV2FadeCarousel";
import { BeallsV2Hero } from "@/components/case-study/BeallsV2Hero";
import { BeallsV2FloridaPosterGrid } from "@/components/case-study/BeallsV2FloridaPosterGrid";
import { BeallsV2PosterGrid } from "@/components/case-study/BeallsV2PosterGrid";
import { BeallsV2FloridaSocialPanel } from "@/components/case-study/BeallsV2FloridaSocialPanel";
import { BeallsV2HomeCentricDigitalPanel } from "@/components/case-study/BeallsV2HomeCentricDigitalPanel";
import { BeallsV2HomeCentricSocialPanel } from "@/components/case-study/BeallsV2HomeCentricSocialPanel";
import { BeallsV2SocialPanel } from "@/components/case-study/BeallsV2SocialPanel";
import { BeallsV2Copy, BeallsV2Mockup } from "@/components/case-study/BeallsV2FrameParts";
import { BeallsV2FrameShell } from "@/components/case-study/BeallsV2FrameShell";
import styles from "@/components/case-study/BeallsV2FrameShell.module.css";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { BEALLS_V2_CAROUSELS } from "@/lib/bealls/v2/carousels";
import {
  BEALLS_V2_END_CREDITS,
  type BeallsV2CopyKey,
} from "@/lib/bealls/v2/copy";
import type { BeallsV2Frame } from "@/lib/bealls/v2/frames";
import { BEALLS_V2_META } from "@/lib/bealls/v2/sections";

function IntroFrame({ copyKey }: { copyKey: BeallsV2CopyKey }) {
  return (
    <BeallsV2FrameShell variant="intro">
      <BeallsV2Copy copyKey={copyKey} variant="introPrimary" />
    </BeallsV2FrameShell>
  );
}

function TextFrame({ copyKey }: { copyKey: BeallsV2CopyKey }) {
  return (
    <BeallsV2FrameShell>
      <BeallsV2Copy copyKey={copyKey} variant="overview" />
    </BeallsV2FrameShell>
  );
}

function BrandArchFrame() {
  return (
    <BeallsV2FrameShell>
      <BeallsV2BrandArchPanel />
    </BeallsV2FrameShell>
  );
}

function CarouselFrame({
  copyKey,
  carouselKey,
}: {
  copyKey: BeallsV2CopyKey;
  carouselKey: NonNullable<BeallsV2Frame["carouselKey"]>;
}) {
  const carousel = BEALLS_V2_CAROUSELS[carouselKey];
  return (
    <BeallsV2FrameShell viewportBleed>
      <div className={styles.carouselSlot}>
        <BeallsV2FadeCarousel {...carousel} />
        <BeallsV2Copy copyKey={copyKey} variant="carouselCaption" />
      </div>
    </BeallsV2FrameShell>
  );
}

function KopFrame({ kopKey = "bealls" }: { kopKey?: BeallsV2Frame["kopKey"] }) {
  const grid =
    kopKey === "florida" ? (
      <BeallsV2FloridaBrandGrid />
    ) : kopKey === "homeCentric" ? (
      <BeallsV2HomeCentricBrandGrid />
    ) : (
      <BeallsV2BrandGrid />
    );

  return <BeallsV2FrameShell viewportBleed>{grid}</BeallsV2FrameShell>;
}

function SocialFrame({
  socialKey = "bealls",
}: {
  socialKey?: BeallsV2Frame["socialKey"];
}) {
  return (
    <BeallsV2FrameShell variant="social" viewportBleed>
      {socialKey === "florida" ? (
        <BeallsV2FloridaSocialPanel />
      ) : socialKey === "homeCentric" ? (
        <BeallsV2HomeCentricSocialPanel />
      ) : (
        <BeallsV2SocialPanel />
      )}
    </BeallsV2FrameShell>
  );
}

function DigitalFrame() {
  return (
    <BeallsV2FrameShell variant="social" viewportBleed>
      <BeallsV2HomeCentricDigitalPanel />
    </BeallsV2FrameShell>
  );
}

function PostersFrame({
  posterKey = "bealls",
}: {
  posterKey?: BeallsV2Frame["posterKey"];
}) {
  return (
    <BeallsV2FrameShell variant="posters" viewportBleed>
      {posterKey === "florida" ? (
        <BeallsV2FloridaPosterGrid />
      ) : (
        <BeallsV2PosterGrid />
      )}
    </BeallsV2FrameShell>
  );
}

function EmailFrame({
  emailKey = "bealls",
}: {
  emailKey?: BeallsV2Frame["emailKey"];
}) {
  return (
    <BeallsV2FrameShell variant="email" viewportBleed>
      {emailKey === "florida" ? (
        <BeallsV2FloridaEmailPanel />
      ) : emailKey === "homeCentric" ? (
        <BeallsV2HomeCentricEmailPanel />
      ) : (
        <BeallsV2EmailPanel />
      )}
    </BeallsV2FrameShell>
  );
}

/** Bealls - End (789:513) — credits + site footer; nav hidden in Figma. */
function EndFrame() {
  return (
    <BeallsV2FrameShell viewportBleed>
      <div className={styles.endBlock}>
        <div className={styles.endMeta}>
          {(
            [
              ["Client", BEALLS_V2_META.client],
              ["Agency", BEALLS_V2_META.agency],
              ["Date", BEALLS_V2_META.date],
            ] as const
          ).map(([label, value]) => (
            <div className={styles.endMetaPair} key={label}>
              <span className={styles.endMetaLabel}>{label}</span>
              <span className={styles.endMetaValue}>{value}</span>
            </div>
          ))}
        </div>
        <div className={styles.endCredits}>
          {BEALLS_V2_END_CREDITS.map((credit) => (
            <div className={styles.endCreditRow} key={credit.role}>
              <span className={styles.endCreditRole}>{credit.role}</span>
              <span className={styles.endCreditName}>{credit.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.endFooter}>
        <SiteFooter embedded />
      </div>
    </BeallsV2FrameShell>
  );
}

export function BeallsV2FrameContent({ frame }: { frame: BeallsV2Frame }) {
  switch (frame.layout) {
    case "hero":
      return (
        <BeallsV2FrameShell variant="hero">
          <div className={styles.heroStage}>
            <BeallsV2Hero />
          </div>
        </BeallsV2FrameShell>
      );
    case "intro":
      return frame.copyKey ? <IntroFrame copyKey={frame.copyKey} /> : null;
    case "text":
      return frame.copyKey ? <TextFrame copyKey={frame.copyKey} /> : null;
    case "brand-arch":
      return <BrandArchFrame />;
    case "carousel":
      return frame.copyKey && frame.carouselKey ? (
        <CarouselFrame copyKey={frame.copyKey} carouselKey={frame.carouselKey} />
      ) : null;
    case "kop":
      return <KopFrame kopKey={frame.kopKey} />;
    case "social":
      return <SocialFrame socialKey={frame.socialKey} />;
    case "digital":
      return <DigitalFrame />;
    case "posters":
      return <PostersFrame posterKey={frame.posterKey} />;
    case "email":
      return <EmailFrame emailKey={frame.emailKey} />;
    case "mockup":
      return (
        <BeallsV2FrameShell viewportBleed={frame.mockupBleed === true}>
          <BeallsV2Mockup
            src={frame.display.src}
            alt={frame.name}
            width={frame.display.width}
            height={frame.display.height}
            framed={!frame.mockupBleed}
            bleed={frame.mockupBleed === true}
          />
        </BeallsV2FrameShell>
      );
    case "end":
      return <EndFrame />;
    default:
      return null;
  }
}
