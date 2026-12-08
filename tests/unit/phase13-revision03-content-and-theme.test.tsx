import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";

const EXPECTED_DISCLAIMER =
  "Tarot readings are offered for personal reflection and insight. They do not guarantee future outcomes and are not a substitute for qualified medical, mental-health, legal, or financial advice. Your decisions remain your own.";

describe("Phase 13: Client Revision 03 — Celestial Lotus Theme & Exact Content", () => {
  it("preserves TAROT_DISCLAIMER byte-for-byte unchanged", async () => {
    const { TAROT_DISCLAIMER } = await import("@/lib/site-config");
    expect(TAROT_DISCLAIMER).toBe(EXPECTED_DISCLAIMER);

    const { default: DisclaimerPage } = await import("@/app/disclaimer/page");
    render(<DisclaimerPage />);
    expect(screen.getByText(EXPECTED_DISCLAIMER)).toBeInTheDocument();
  });

  it("defines the Celestial Lotus design tokens in app/globals.css and uses official WebP logo in BrandWordmark", async () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), "app/globals.css"),
      "utf8",
    );
    for (const token of [
      "--color-celestial-ink",
      "--color-plum",
      "--color-violet",
      "--color-lotus",
      "--color-gold",
      "--color-ivory",
    ]) {
      expect(css).toContain(token);
    }

    const { BrandWordmark } = await import(
      "@/components/brand/brand-wordmark"
    );
    render(<BrandWordmark />);
    const logoImg = screen.getByRole("img", { name: /the ultimate path/i });
    expect(logoImg).toBeInTheDocument();
  });

  it("renders exact Revision 03 Home sections without section numbers, with card aesthetics, alternating graphics, floating hero logo, and confirmed contact details", async () => {
    const { default: HomePage } = await import("@/app/page");
    const { container } = render(<HomePage />);

    // Hero exact copy + floating circular logo medallion alongside Archana portrait
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(
      /Discover Yourself\. Heal Within\. Transform Your Life\./i,
    );
    expect(container.querySelector(".hero-floating-logo img")?.getAttribute("src")).toContain(
      "the-ultimate-path-logo.webp",
    );
    expect(container.querySelector(".hero-brand-lockup__badge")).toBeNull();

    // Unnecessary numbers (01 · .. 08 ·) removed from sections and cards
    expect(container.textContent).not.toMatch(/\b0[1-8]\s*·/);

    // Consultation cards on Home each have an aesthetic WebP card background
    const cardBgs = container.querySelectorAll(".consultation-card__bg, .aesthetic-card__bg");
    expect(cardBgs.length).toBeGreaterThanOrEqual(3);

    // Graphical bands alternate cleanly (no two adjacent celestial bands)
    const sections = Array.from(container.querySelectorAll("main > section, section"));
    for (let i = 1; i < sections.length; i++) {
      const prevCelestial = sections[i - 1].classList.contains("editorial-band--celestial");
      const currCelestial = sections[i].classList.contains("editorial-band--celestial");
      expect(prevCelestial && currCelestial).toBe(false);
    }

    // How Does Tarot Help You? replaces Understanding Tarot & card-by-card breakdown; zero "How Tarot Impacts Us"
    expect(
      screen.getByRole("heading", { name: /How Does Tarot Help You\?/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /how tarot impacts us/i }),
    ).toBeNull();
    expect(
      screen.queryByText(/Select a classic tarot card/i),
    ).toBeNull();
    expect(screen.getByText(/Tarot Is Guidance, Not Fate/i)).toBeInTheDocument();
    expect(screen.getByText(/Begin Your Journey Within/i)).toBeInTheDocument();

    // Quiet Guidance exact quote + tagline
    expect(
      screen.getByText(
        /I listen to your story, understand your energies, explore your life's patterns and guide you with compassion-because your journey deserves more than answers; it deserves understanding\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/A journey of understanding, healing and transformation\./i),
    ).toBeInTheDocument();

    // Nature & Community Children's Day + signature
    expect(
      screen.getByRole("heading", {
        name: /Beyond Spirituality .* A Heart for Humanity/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/– The Ultimate Path/)).toBeInTheDocument();

    // FAQ Question 3 exact text
    expect(
      screen.getByText("What Should You Expect from a Consultation?"),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /At The Ultimate Path, every consultation is a personalised journey towards clarity, self-awareness and positive transformation\./i,
      ),
    ).toBeInTheDocument();

    // Number-only primary CTA (+91 90769 77905 -> wa.me) without "WhatsApp"/"Call" labels, and published email
    const homePhoneLinks = screen.getAllByRole("link", {
      name: /\+91 90769 77905/i,
    });
    expect(homePhoneLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of homePhoneLinks) {
      expect(link).toHaveAttribute("href", "https://wa.me/919076977905");
      expect(link.textContent?.trim()).toBe("+91 90769 77905");
    }
    expect(container.textContent).not.toMatch(/WhatsApp\s*\+91|Call\s*\+91/i);
    expect(
      screen.getByRole("link", { name: /jaidevarchana1@gmail\.com/i }),
    ).toHaveAttribute("href", "mailto:jaidevarchana1@gmail.com");

    // Intro section on Home reverts to the portrait image (ARCHANA_BLUE_PORTRAIT) with no video on Home
    const introSection = screen
      .getByRole("heading", {
        name: /A calm, sacred space to reconnect with your inner clarity\./i,
      })
      .closest("section");
    expect(container.querySelector("video")).toBeNull();
    expect(introSection?.querySelector(".practice-visual__video")).toBeNull();
    expect(
      Array.from(introSection?.querySelectorAll("img") ?? []).some((i) =>
        (i.getAttribute("src") ?? "").includes("archana-blue-portrait"),
      ),
    ).toBe(true);

    const css = fs.readFileSync(
      path.join(process.cwd(), "app/globals.css"),
      "utf8",
    );
    const stageBlock = css.match(/\.intro-video-card__stage\s*\{[^}]*\}/)?.[0] ?? "";
    expect(stageBlock).toContain("aspect-ratio: 9 / 16");
  });

  it("renders About Archana with sticky portrait, Read more expansion, Children's Day gallery, and custom-play MP4 intro video", async () => {
    const user = (await import("@testing-library/user-event")).default.setup();
    const playSpy = vi
      .spyOn(window.HTMLMediaElement.prototype, "play")
      .mockImplementation(() => Promise.resolve());
    const pauseSpy = vi
      .spyOn(window.HTMLMediaElement.prototype, "pause")
      .mockImplementation(() => undefined);

    try {
      const { default: AboutArchanaPage } = await import(
        "@/app/about-archana/page"
      );
      const { container } = render(<AboutArchanaPage />);

      expect(
        screen.getByText(/A Journey of Purpose, Compassion & Positive Change/i),
      ).toBeInTheDocument();

      // About Me right sticky column uses the 9:16 video instead of the static portrait image
      const stickyCol = container.querySelector(".about-story__sticky");
      expect(stickyCol).not.toBeNull();
      expect(stickyCol?.querySelector("figure.portrait-frame")).toBeNull();
      const stickyVideo = stickyCol?.querySelector("video");
      expect(stickyVideo).not.toBeNull();

      // Inline Read more link inside final visible paragraph (not a box button) expands full biography cleanly
      const readMoreBtn = screen.getByRole("button", { name: /read more/i });
      expect(readMoreBtn).toHaveClass("inline-link");
      expect(readMoreBtn).not.toHaveClass("btn");
      expect(readMoreBtn.closest("p")).not.toBeNull();
      expect(readMoreBtn).toHaveAttribute("aria-expanded", "false");
      await user.click(readMoreBtn);
      expect(
        screen.getByRole("button", { name: /show less/i }),
      ).toHaveAttribute("aria-expanded", "true");
      expect(
        screen.getByText(
          /When we transform ourselves, we create the possibility of transforming the world around us\./i,
        ),
      ).toBeInTheDocument();

      expect(
        screen.getByText(/On Children’s Day, I had the joy of spending precious moments/i),
      ).toBeInTheDocument();

      // Uses <video> with custom play button and zero autoplay
      const videoEl = container.querySelector("video");
      expect(videoEl).not.toBeNull();
      expect(videoEl).toHaveAttribute("src", "/media/archana-mahajan-intro.mp4");
      expect(videoEl).toHaveAttribute("preload", "none");
      expect(videoEl).not.toHaveAttribute("autoplay");

      const playButton = screen.getByRole("button", {
        name: /play introductory video/i,
      });
      expect(playButton).toHaveAttribute("aria-pressed", "false");

      await user.click(playButton);
      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(
        screen.getByRole("button", { name: /pause introductory video/i }),
      ).toHaveAttribute("aria-pressed", "true");

      await user.click(
        screen.getByRole("button", { name: /pause introductory video/i }),
      );
      expect(pauseSpy).toHaveBeenCalledTimes(1);
      expect(
        screen.getByRole("button", { name: /play introductory video/i }),
      ).toHaveAttribute("aria-pressed", "false");
    } finally {
      playSpy.mockRestore();
      pauseSpy.mockRestore();
    }
  });

  it("removes section borders and renders Move-to-Top only after scrolling past the first fold", async () => {
    const { fireEvent } = await import("@testing-library/react");
    const css = fs.readFileSync(
      path.join(process.cwd(), "app/globals.css"),
      "utf8",
    );
    const bandIvoryBlock = css.match(/\.editorial-band--ivory\s*\{[^}]*\}/)?.[0] ?? "";
    expect(bandIvoryBlock).not.toContain("border-block:");

    const { FloatingControls } = await import(
      "@/components/layout/floating-controls"
    );
    const scrollSpy = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);
    const originalScrollY = window.scrollY;
    try {
      Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
      const { container } = render(<FloatingControls />);
      const waFloat = screen.getByRole("link", { name: /\+91 90769 77905/i });
      expect(waFloat).toHaveAttribute("href", "https://wa.me/919076977905");
      expect(waFloat.textContent?.trim()).toBe("");
      expect(container.querySelector(".floating-top__label")).toBeNull();
      expect(container.querySelector(".floating-whatsapp__label")).toBeNull();

      // Hidden within the first fold
      expect(
        screen.queryByRole("button", { name: /move to top/i }),
      ).toBeNull();

      // Visible after scrolling past the first fold
      Object.defineProperty(window, "scrollY", {
        value: (window.innerHeight || 800) + 120,
        configurable: true,
      });
      fireEvent.scroll(window);

      const topBtn = screen.getByRole("button", { name: /move to top/i });
      expect(topBtn.textContent?.trim()).toBe("");
      topBtn.click();
      expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

      // Hidden again when returning to top
      Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
      fireEvent.scroll(window);
      expect(
        screen.queryByRole("button", { name: /move to top/i }),
      ).toBeNull();
    } finally {
      Object.defineProperty(window, "scrollY", {
        value: originalScrollY,
        configurable: true,
      });
      scrollSpy.mockRestore();
    }
  });

  it("applies internet and custom aesthetic WebP card backgrounds to every card/box and alternates celestial sections on all pages", async () => {
    const { CARD_BACKDROP_ASSETS, ASSET_MANIFEST } = await import("@/lib/assets");
    expect(CARD_BACKDROP_ASSETS).toHaveLength(9);
    const joinedSrcs = CARD_BACKDROP_ASSETS.map((b) => b.src).join("|");
    for (const expectedSlug of [
      "card-internet-carina-cliffs.webp",
      "card-internet-mystic-mountain.webp",
      "card-internet-sacred-lotus.webp",
      "card-internet-amethyst-cluster.webp",
      "card-internet-pillars-stars.webp",
    ]) {
      expect(joinedSrcs).toContain(expectedSlug);
    }
    for (const bg of CARD_BACKDROP_ASSETS) {
      expect(bg.src).toMatch(/^\/images\/cards\/.+\.webp$/);
      expect(ASSET_MANIFEST).toContainEqual(bg);
    }

    const { MediaHubContent } = await import(
      "@/components/media/media-hub-content"
    );
    const pages = [
      (await import("@/app/page")).default,
      (await import("@/app/about-archana/page")).default,
      (await import("@/app/consultations/page")).default,
      () => (
        <MediaHubContent
          youtubeVideos={[
            {
              videoId: "2B01dacOGwM",
              title: "Soulful Moms of India — Tarot Reflections",
              publishedLabel: "Dec 2025",
              watchUrl: "https://www.youtube.com/watch?v=2B01dacOGwM",
            },
          ]}
        />
      ),
      (await import("@/app/connect/page")).default,
      (await import("@/app/privacy/page")).default,
    ];

    for (const Page of pages) {
      const { container, unmount } = render(<Page />);
      const sections = Array.from(container.querySelectorAll("section"));

      if (sections.length >= 3) {
        const celestialCount = sections.filter(
          (s) =>
            s.classList.contains("editorial-band--celestial") ||
            s.classList.contains("parallax-band"),
        ).length;
        expect(celestialCount).toBeGreaterThanOrEqual(2);

        for (let i = 1; i < sections.length; i++) {
          const prevG =
            sections[i - 1].classList.contains("editorial-band--celestial") ||
            sections[i - 1].classList.contains("parallax-band");
          const currG =
            sections[i].classList.contains("editorial-band--celestial") ||
            sections[i].classList.contains("parallax-band");
          expect(prevG && currG).toBe(false);
        }
      }

      const boxes = container.querySelectorAll(
        ".surface-card, .tarot-reading-panel, .faq-item, .faq-accordion__item, .intro-video-card, .brand-poster-card, .pending-notice-banner",
      );
      expect(boxes.length).toBeGreaterThanOrEqual(1);
      for (const box of boxes) {
        expect(box.querySelector(".aesthetic-card__bg")).not.toBeNull();
      }
      unmount();
    }
  });

  it("removes Themes from Consultations, surfaces Online & Offline format, and marks Privacy as pending client approval", async () => {
    const { default: ConsultationsPage } = await import(
      "@/app/consultations/page"
    );
    const { unmount } = render(<ConsultationsPage />);
    expect(
      screen.queryByRole("heading", { name: /Areas a personal reading can explore/i }),
    ).toBeNull();
    expect(
      screen.getAllByText(/Online & Offline/i).length,
    ).toBeGreaterThanOrEqual(1);
    unmount();

    const { default: PrivacyPage } = await import("@/app/privacy/page");
    render(<PrivacyPage />);
    expect(
      screen.getAllByText(/pending client approval/i).length,
    ).toBeGreaterThanOrEqual(1);
  });

  it("enforces complete sacred-lotus dark color palette with zero extraneous greens, beige/paper, or plain white", async () => {
    const css = fs.readFileSync(
      path.join(process.cwd(), "app/globals.css"),
      "utf8",
    );
    const layoutSrc = fs.readFileSync(
      path.join(process.cwd(), "app/layout.tsx"),
      "utf8",
    );

    // Core dark obsidian-plum + rose-gold picture tokens
    for (const tokenDecl of [
      "--color-celestial-ink: #07030A",
      "--color-paper: #0E0713",
      "--color-plum: #2A1432",
      "--color-lotus: #BA5A80",
      "--color-gold: #F5D686",
      "--color-brass: #D6A665",
      "--color-ivory: #F2E1AB",
    ]) {
      expect(css).toContain(tokenDecl);
    }

    // Zero residual forest greens, light cream/paper, or sterile white hexes
    for (const forbidden of [
      "#344A3A",
      "26, 39, 29",
      "22, 34, 25",
      "20, 32, 23",
      "13, 21, 15",
      "34, 37, 31",
      "#FAF5EE",
      "#F0EAE0",
      "#F2EBE0",
      "#E7D5D2",
      "#EFE6EE",
      "#FFFFFF",
    ]) {
      expect(css).not.toContain(forbidden);
      expect(layoutSrc).not.toContain(forbidden);
    }

    expect(layoutSrc).toContain('themeColor: "#0E0713"');
  });

  it("renders a full-bleed sacred lotus geometry background image in the Hero section", async () => {
    const { HERO_SACRED_LOTUS_BG, ASSET_MANIFEST } = await import("@/lib/assets");
    expect(HERO_SACRED_LOTUS_BG.src).toBe("/images/hero/sacred-lotus-hero-bg.webp");
    expect(HERO_SACRED_LOTUS_BG.width).toBe(1376);
    expect(HERO_SACRED_LOTUS_BG.height).toBe(768);
    expect(ASSET_MANIFEST).toContainEqual(HERO_SACRED_LOTUS_BG);

    const { HeroSection } = await import("@/components/home/hero");
    const { container } = render(<HeroSection />);
    const bgContainer = container.querySelector(".hero-editorial__bg");
    expect(bgContainer).not.toBeNull();
    expect(bgContainer).toHaveAttribute("aria-hidden", "true");
    const bgImg = bgContainer?.querySelector("img");
    expect(bgImg?.getAttribute("src")).toContain("sacred-lotus-hero-bg.webp");
  });
});
