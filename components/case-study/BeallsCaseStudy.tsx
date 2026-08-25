import { BeallsBrandGridPanel } from "@/components/case-study/BeallsBrandGridPanel";
import { BeallsEmailPanel } from "@/components/case-study/BeallsEmailPanel";
import { BeallsFloridaBrandGridPanel } from "@/components/case-study/BeallsFloridaBrandGridPanel";
import { BeallsFloridaEmailPanel } from "@/components/case-study/BeallsFloridaEmailPanel";
import { BeallsFloridaPosterMockupsPanel } from "@/components/case-study/BeallsFloridaPosterMockupsPanel";
import { BeallsFloridaSocialPanel } from "@/components/case-study/BeallsFloridaSocialPanel";
import { BeallsHero } from "@/components/case-study/BeallsHero";
import { BeallsPosterGridPanel } from "@/components/case-study/BeallsPosterGridPanel";
import { BeallsSocialPanel } from "@/components/case-study/BeallsSocialPanel";
import { BeallsHomeCentricBrandGridPanel } from "@/components/case-study/BeallsHomeCentricBrandGridPanel";
import { BeallsHomeCentricDigitalPanel } from "@/components/case-study/BeallsHomeCentricDigitalPanel";
import { BeallsHomeCentricEmailPanel } from "@/components/case-study/BeallsHomeCentricEmailPanel";
import { BeallsHomeCentricSocialPanel } from "@/components/case-study/BeallsHomeCentricSocialPanel";
import { BeallsScrollAnchor } from "@/components/case-study/BeallsScrollAnchor";
import { BeallsScrollModeBridge } from "@/components/case-study/BeallsScrollModeBridge";
import { BrandLogosPanel } from "@/components/case-study/BrandLogosPanel";
import { CaseStudyBody } from "@/components/case-study/CaseStudyBody";
import { CaseStudyIntro } from "@/components/case-study/CaseStudyIntro";
import { CaseStudySection } from "@/components/case-study/CaseStudySection";
import { ShowcaseCarousel } from "@/components/case-study/ShowcaseCarousel";
import { ShowcaseImage } from "@/components/case-study/ShowcaseImage";
import { beallsAssets, beallsMeta } from "@/lib/bealls/content";
import styles from "./BeallsCaseStudy.module.css";

export function BeallsCaseStudy() {
  const { bealls, florida, homeCentric } = beallsAssets;

  return (
    <BeallsScrollModeBridge>
      <article className={styles.scroll} data-case-study="bealls-scroll">
        <BeallsScrollAnchor frameId="hero">
          <BeallsHero />
        </BeallsScrollAnchor>
        <BeallsScrollAnchor frameId="intro">
          <CaseStudyIntro
            description="One gesture, three brands. An arch that lets a $2B retail group hold three genuinely distinct banners together in an off-price category that almost never earns the right to be distinct."
            meta={beallsMeta}
          />
        </BeallsScrollAnchor>

        <CaseStudySection>
          <BeallsScrollAnchor frameId="intro-2">
            <CaseStudyBody>
              Bealls Inc. runs three retail banners—Bealls, Bealls Florida, and
              Home Centric—that had drifted into looking like color swaps of one
              store. Off-price retail leans on shared parent economics, but it rarely
              earns the right to call its banners distinct. The job was to do both at
              once: make the three read as genuinely different brands, and make the
              parent that holds them finally read like a parent.
            </CaseStudyBody>
            <CaseStudyBody>
              We defined each banner by a value—family, community, home—then needed
              one device to carry all three without flattening them. The arch: a
              single gesture that changes scale, rhythm, and its relationship to type
              and image from banner to banner. One architecture, speaking as three
              brands.
            </CaseStudyBody>
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="brand-architecture">
            <BrandLogosPanel />
          </BeallsScrollAnchor>
        </CaseStudySection>

        <CaseStudySection>
          <CaseStudyBody>
            Bealls became the guest-centric, family-focused outlet; Bealls
            Florida, a lifestyle clothier built for indoor and outdoor living.
            Same parent, two clearly different reasons to walk in.
          </CaseStudyBody>
          <BeallsScrollAnchor frameId="bealls-carousel">
            <ShowcaseCarousel {...bealls.carousel} alt="Bealls brand carousel" />
          </BeallsScrollAnchor>
          <CaseStudyBody>
            Bealls&apos; identity is built on eclecticism—two palettes, two
            typefaces, textiles, and holding shapes that flex from brand message to
            promotional shout without losing the thread.
          </CaseStudyBody>
          <BeallsScrollAnchor frameId="bealls-kop">
            <BeallsBrandGridPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="bealls-applications">
            <CaseStudyBody>
              We showcased ths kit of parts in three messaging applications—organic
              social, in-store signage and promotional e-mails—each showcasing how
              that adapts depending on brand and promotional messaging.
            </CaseStudyBody>
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="bealls-social">
            <BeallsSocialPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="bealls-ooh">
            <ShowcaseImage {...bealls.signage} alt="Bealls billboard mockup" emphasis />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="bealls-posters">
            <BeallsPosterGridPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="bealls-bus-stop">
            <ShowcaseImage {...bealls.store} alt="Bealls bus shelter mockup" />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="bealls-email">
            <BeallsEmailPanel />
          </BeallsScrollAnchor>
          <CaseStudyBody>
            Across stores, signage, promotions, and digital, each banner runs its
            own register while the arch keeps the family recognizable. Three
            storefronts, one parent — and no confusion about which is which, or
            whose they are.
          </CaseStudyBody>
        </CaseStudySection>

        <CaseStudySection>
          <BeallsScrollAnchor frameId="florida-intro">
            <ShowcaseCarousel {...florida.carousel} alt="Bealls Florida brand carousel" />
          </BeallsScrollAnchor>
          <CaseStudyBody>
            Bealls Florida, by contrast, needed to feel active yet elevated—and
            wholly part of the Florida community. We drew on the state&apos;s Art
            Deco influences and introduced a new brand typeface built around the
            &ldquo;Florida&rdquo; line of the wordmark, keeping the structural
            system from Bealls so the identity could flex from brand to event
            messaging.
          </CaseStudyBody>
          <BeallsScrollAnchor frameId="florida-kop">
            <BeallsFloridaBrandGridPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="florida-applications-intro">
            <CaseStudyBody>
              The system leans on compositional restraint but lets color and
              photography carry the expression, with patterned shapes doing the
              work of coastal iconography.
            </CaseStudyBody>
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="florida-posters">
            <BeallsFloridaPosterMockupsPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="florida-ooh">
            <ShowcaseImage {...florida.store} alt="Bealls Florida billboard mockup" emphasis />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="florida-social">
            <BeallsFloridaSocialPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="florida-poster">
            <ShowcaseImage {...florida.mockup2} alt="Bealls Florida street kiosk mockup" />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="florida-email">
            <BeallsFloridaEmailPanel />
          </BeallsScrollAnchor>
        </CaseStudySection>

        <CaseStudySection>
          <BeallsScrollAnchor frameId="hc-intro">
            <CaseStudyBody>
              Home Centric came after the Bealls and Bealls Florida guidelines were
              complete. Because most Home Centric locations sit inside Bealls
              stores, we built it to share that visual structure—borrowing the
              texture and typography from Bealls, but trading the palette for a
              tonal green with warmer accents and a calmer personality.
            </CaseStudyBody>
            <ShowcaseCarousel {...homeCentric.carousel} alt="Home Centric brand carousel" />
          </BeallsScrollAnchor>
          <CaseStudyBody>
            The visual identity brings inspiration for the home to life, featuring
            a photo direction that features quality home decor, housewares, and
            gifts arranged in the home environments.
          </CaseStudyBody>
          <BeallsScrollAnchor frameId="hc-kop">
            <BeallsHomeCentricBrandGridPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="hc-applications-intro">
            <CaseStudyBody>
              In application the brand reflects the Bealls layout structure,
              layering textures, photography, and frames, but with more restraint,
              more structure and less cropping or overlapping so messaging feels
              curated and orderly.
            </CaseStudyBody>
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="hc-social">
            <BeallsHomeCentricSocialPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="hc-ooh">
            <ShowcaseImage {...homeCentric.mockup1} alt="Home Centric billboard mockup" emphasis />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="hc-digital">
            <BeallsHomeCentricDigitalPanel />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="hc-poster">
            <ShowcaseImage {...homeCentric.mockup3} alt="Home Centric environmental mockup" />
          </BeallsScrollAnchor>
          <BeallsScrollAnchor frameId="hc-email">
            <BeallsHomeCentricEmailPanel />
          </BeallsScrollAnchor>
        </CaseStudySection>
      </article>
    </BeallsScrollModeBridge>
  );
}
