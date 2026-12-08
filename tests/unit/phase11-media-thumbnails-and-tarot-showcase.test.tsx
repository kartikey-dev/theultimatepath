import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Phase 11: Media thumbnails USP & Tarot cards showcase", () => {
  it("registers the Soulful Moms podcast WebP thumbnail in ASSET_MANIFEST and renders it inside LazyVideo", async () => {
    const { ASSET_MANIFEST, PODCAST_THUMBNAIL } = await import("@/lib/assets");
    expect(PODCAST_THUMBNAIL.src).toBe(
      "/images/media/soulful-moms-podcast-thumb.webp",
    );
    expect(
      ASSET_MANIFEST.some((a) => a.id === PODCAST_THUMBNAIL.id),
    ).toBe(true);

    const { LazyVideo } = await import("@/components/media/lazy-video");
    const { FEATURED_PODCAST } = await import("@/lib/media");

    const { container } = render(
      <LazyVideo
        videoId={FEATURED_PODCAST.videoId}
        title={FEATURED_PODCAST.title}
        publisher={FEATURED_PODCAST.publisher}
        watchUrl={FEATURED_PODCAST.watchUrl}
      />,
    );

    expect(container.querySelector("iframe")).toBeNull();
    const thumb = screen.getByRole("img", {
      name: /soulful moms of india/i,
    });
    expect(thumb.getAttribute("src")).toContain(
      "soulful-moms-podcast-thumb.webp",
    );
  });

  it("renders thumbnails across podcast, YouTube, Instagram, and Ultimate Path Facebook page posts on Media page without personal profile", async () => {
    const { MediaHubContent } = await import(
      "@/components/media/media-hub-content"
    );

    const { container } = render(
      <MediaHubContent
        youtubeVideos={[
          {
            videoId: "cATa2rVxRG4",
            title: "Birthday Vibes November 10th",
            publishedLabel: "10 Nov 2026",
            watchUrl: "https://www.youtube.com/watch?v=cATa2rVxRG4",
            thumbnailUrl: "https://i.ytimg.com/vi_webp/cATa2rVxRG4/hqdefault.webp",
          },
        ]}
        instagramItems={[]}
        facebookPosts={[]}
      />,
    );

    expect(container.querySelectorAll("iframe")).toHaveLength(0);

    // Excludes Personal Profile on /media and renders individual official Facebook post cards without whole-page page.php iframe
    expect(screen.queryByText(/^Personal Profile$/i)).not.toBeInTheDocument();
    expect(
      screen.getAllByRole("button", { name: /load meta embedded post/i })
        .length,
    ).toBeGreaterThanOrEqual(6);

    const imgs = screen.getAllByRole("img");
    const srcs = imgs.map((img) => decodeURIComponent(img.getAttribute("src") ?? ""));

    expect(
      srcs.some((s) => s.includes("soulful-moms-podcast-thumb.webp")),
    ).toBe(true);
    expect(
      container.querySelector('#youtube lite-youtube[videoid="cATa2rVxRG4"]'),
    ).not.toBeNull();
    expect(
      srcs.some((s) => s.includes("the-ultimate-path-logo.webp")),
    ).toBe(true);
  });

  it("renders How Does Tarot Help You section cleanly without card-by-card breakdown or How Tarot Impacts Us", async () => {
    const { TarotShowcaseSection } = await import(
      "@/components/tarot/tarot-showcase"
    );

    const { container } = render(<TarotShowcaseSection />);

    expect(
      screen.getByRole("heading", { name: /How Does Tarot Help You\?/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /how tarot impacts us/i }),
    ).toBeNull();
    expect(screen.getByText(/Gain Clarity:/i)).toBeInTheDocument();
    expect(screen.getByText(/Tarot Is Guidance, Not Fate/i)).toBeInTheDocument();

    const imgs = container.querySelectorAll("img");
    const srcs = Array.from(imgs).map((img) =>
      decodeURIComponent(img.getAttribute("src") ?? ""),
    );
    expect(srcs.some((s) => s.includes("tarot-celestial-altar.webp"))).toBe(true);
  });

  it("includes the How Does Tarot Help You section on Home and Consultations pages", async () => {
    const [{ default: HomePage }, { default: ConsultationsPage }] =
      await Promise.all([
        import("@/app/page"),
        import("@/app/consultations/page"),
      ]);

    const homeRender = render(<HomePage />);
    expect(
      homeRender.getByRole("heading", { name: /How Does Tarot Help You\?/i }),
    ).toBeInTheDocument();
    homeRender.unmount();

    render(<ConsultationsPage />);
    expect(
      screen.getByRole("heading", { name: /How Does Tarot Help You\?/i }),
    ).toBeInTheDocument();
  });
});
