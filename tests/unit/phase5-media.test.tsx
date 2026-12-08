import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("Phase 5: Media & Social hub with separate YouTube, Instagram, and Facebook sections", () => {
  it("renders separate YouTube, Instagram, and Facebook sections with zero initial iframes and click-to-load embeds", async () => {
    const user = userEvent.setup();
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
          },
        ]}
        instagramItems={[]}
        facebookPosts={[]}
      />,
    );

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(
      screen.queryByRole("complementary", {
        name: /consultation scope and reflection notice/i,
      }),
    ).toBeNull();

    // Zero third-party iframes on initial paint
    expect(container.querySelectorAll("iframe")).toHaveLength(0);

    // Separate sections for YouTube, Instagram, and Facebook
    expect(
      screen.getByRole("heading", { name: /latest from youtube/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /latest from instagram/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /updates from facebook/i }),
    ).toBeInTheDocument();

    // Latest YouTube RSS item rendered via @next/third-parties YouTubeEmbed (lite-youtube, zero initial iframe)
    expect(
      screen.getByText(/Birthday Vibes November 10th/i),
    ).toBeInTheDocument();
    const ytLite = container.querySelector('#youtube lite-youtube[videoid="cATa2rVxRG4"]');
    expect(ytLite).not.toBeNull();

    // Instagram & YouTube cards use aesthetic backdrop textures without custom post thumbnail photos; Facebook cards render valid images without blank boxes
    const igSection = container.querySelector("#instagram");
    const igContentImgs = Array.from(
      igSection?.querySelectorAll("img:not(.aesthetic-card__bg)") ?? [],
    );
    expect(igContentImgs).toHaveLength(0);
    expect(
      igSection?.querySelectorAll("img.aesthetic-card__bg"),
    ).toHaveLength(6);

    const fbSection = container.querySelector("#facebook");
    const fbContentImgs = Array.from(
      fbSection?.querySelectorAll("img:not(.aesthetic-card__bg)") ?? [],
    ).map((img) => decodeURIComponent(img.getAttribute("src") ?? ""));
    // No random/custom local site photos pretending to be Facebook posts; only brand logo allowed in card chrome
    for (const fakeSrc of [
      "archana-pink-sari-reading.webp",
      "archana-consultation-desk.webp",
      "tarot-cards-reading.webp",
      "tarot-cards-crystals.webp",
      "tarot-celestial-altar.webp",
      "soulful-moms-podcast-thumb.webp",
    ]) {
      expect(fbContentImgs.some((s) => s.includes(fakeSrc))).toBe(false);
    }

    // Renders 6 distinct latest individual Facebook posts (zero whole-page plugins/page.php iframe)
    expect(fbSection?.querySelector('iframe[src*="plugins/page.php"]')).toBeNull();
    const { PUBLIC_INDIVIDUAL_FACEBOOK_POSTS } = await import(
      "@/lib/social-feeds"
    );
    expect(PUBLIC_INDIVIDUAL_FACEBOOK_POSTS).toHaveLength(6);

    // Click-to-load YouTube playlist
    const playlistBtn = screen.getByRole("button", {
      name: /load youtube uploads playlist/i,
    });
    await user.click(playlistBtn);
    expect(container.querySelectorAll("iframe")).toHaveLength(1);

    // Click-to-load individual Meta Facebook post embed (plugins/post.php, NEVER plugins/page.php)
    const fbPostButtons = screen.getAllByRole("button", {
      name: /load meta embedded post/i,
    });
    expect(fbPostButtons).toHaveLength(6);
    await user.click(fbPostButtons[0]);
    const iframes = container.querySelectorAll("iframe");
    expect(iframes).toHaveLength(2);
    expect(iframes[1].getAttribute("src")).toContain("facebook.com/plugins/post.php");
    expect(iframes[1].getAttribute("src")).toContain("show_text=true");
    expect(fbSection?.querySelector('iframe[src*="plugins/page.php"]')).toBeNull();

    // Click Instagram embed preview loads real instagram embed iframe
    const igBtn = screen.getAllByRole("button", {
      name: /load instagram post/i,
    })[0];
    await user.click(igBtn);
    expect(container.querySelectorAll("iframe")).toHaveLength(3);
  });

  it("fetches latest posts server-side using FB_PAGE_ID and FB_ACCESS_TOKEN with hourly revalidation and renders Graph API media + engagement", async () => {
    const user = userEvent.setup();
    const originalPageId = process.env.FB_PAGE_ID;
    const originalToken = process.env.FB_ACCESS_TOKEN;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          data: [
            {
              id: "61552959415479_999",
              message: "Full Moon Clarity\nPause and reflect on your inner compass.",
              created_time: "2026-12-01T10:00:00+0000",
              permalink_url:
                "https://www.facebook.com/61552959415479/posts/pfbid02samplePost/",
              full_picture: "https://scontent.example.fbcdn.net/v/post-999.jpg",
              attachments: {
                data: [
                  {
                    media_type: "share",
                    title: "Book a Personal Tarot Consultation",
                    url: "https://theultimatepath.vercel.app/consultations",
                  },
                ],
              },
              reactions: { summary: { total_count: 42 } },
              comments: { summary: { total_count: 7 } },
              shares: { count: 5 },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    try {
      process.env.FB_PAGE_ID = "61552959415479";
      process.env.FB_ACCESS_TOKEN = "test-page-token";
      const {
        buildFacebookPostEmbedUrl,
        getLatestFacebookPosts,
      } = await import("@/lib/social-feeds");

      expect(
        buildFacebookPostEmbedUrl(
          "https://www.facebook.com/61552959415479/posts/1234567890/",
        ),
      ).toContain("facebook.com/plugins/post.php");

      const posts = await getLatestFacebookPosts(5);
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      const [requestedUrl, fetchInit] = fetchSpy.mock.calls[0];
      expect(String(requestedUrl)).toContain("graph.facebook.com");
      expect(String(requestedUrl)).toContain("61552959415479/posts");
      expect(String(requestedUrl)).toContain("full_picture");
      expect(String(requestedUrl)).toContain("access_token=test-page-token");
      expect((fetchInit as { next?: { revalidate?: number } }).next?.revalidate).toBe(3600);

      expect(posts).toHaveLength(1);
      expect(posts[0]).toMatchObject({
        title: "Full Moon Clarity",
        isPostPermalink: true,
        mediaType: "link",
        thumbnailUrl: "https://scontent.example.fbcdn.net/v/post-999.jpg",
        attachedLink: {
          label: "Book a Personal Tarot Consultation",
          url: "https://theultimatepath.vercel.app/consultations",
        },
        engagement: {
          likesCount: 42,
          commentsCount: 7,
          sharesCount: 5,
        },
      });

      const { MediaHubContent } = await import(
        "@/components/media/media-hub-content"
      );
      const { container } = render(
        <MediaHubContent
          youtubeVideos={[]}
          instagramItems={[]}
          facebookPosts={posts}
        />,
      );

      expect(container.querySelectorAll("iframe")).toHaveLength(0);
      expect(screen.getByText("Full Moon Clarity")).toBeInTheDocument();
      expect(screen.getByText(/42\s*likes/i)).toBeInTheDocument();
      expect(screen.getByText(/7\s*comments/i)).toBeInTheDocument();
      expect(screen.getByText(/5\s*shares/i)).toBeInTheDocument();
      const postMediaImg = screen.getByRole("img", {
        name: /full moon clarity/i,
      });
      expect(postMediaImg).toHaveAttribute(
        "src",
        "https://scontent.example.fbcdn.net/v/post-999.jpg",
      );
      expect(
        screen.getByRole("link", { name: /view on facebook/i }),
      ).toHaveAttribute(
        "href",
        "https://www.facebook.com/61552959415479/posts/pfbid02samplePost/",
      );

      const postEmbedBtn = screen.getByRole("button", {
        name: /load meta embedded post/i,
      });
      await user.click(postEmbedBtn);
      const iframes = container.querySelectorAll("iframe");
      expect(iframes).toHaveLength(1);
      expect(iframes[0].getAttribute("src")).toContain(
        "facebook.com/plugins/post.php",
      );
    } finally {
      fetchSpy.mockRestore();
      process.env.FB_PAGE_ID = originalPageId;
      process.env.FB_ACCESS_TOKEN = originalToken;
    }
  });

  it("fetches latest Instagram posts server-side using INSTAGRAM_ACCESS_TOKEN alone with hourly revalidation and renders Graph API media_url/thumbnail_url", async () => {
    const originalIgToken = process.env.INSTAGRAM_ACCESS_TOKEN;
    const originalIgUser = process.env.INSTAGRAM_USER_ID;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          data: [
            {
              id: "178900112233",
              caption: "Morning Tarot Spread\nReflecting with clarity.",
              media_type: "IMAGE",
              media_url: "https://scontent.cdninstagram.com/v/ig-photo-1.jpg",
              permalink: "https://www.instagram.com/p/C9sampleImg1/",
              timestamp: "2026-12-01T08:00:00+0000",
            },
            {
              id: "178900445566",
              caption: "Guided Tarot Reel",
              media_type: "VIDEO",
              media_url: "https://scontent.cdninstagram.com/v/ig-video-2.mp4",
              thumbnail_url: "https://scontent.cdninstagram.com/v/ig-thumb-2.jpg",
              permalink: "https://www.instagram.com/reel/C9sampleVid2/",
              timestamp: "2026-12-02T08:00:00+0000",
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    try {
      delete process.env.INSTAGRAM_USER_ID;
      process.env.INSTAGRAM_ACCESS_TOKEN = "test-ig-token";
      const { getLatestInstagramItems } = await import("@/lib/social-feeds");

      const items = await getLatestInstagramItems(6);
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      const [requestedUrl, fetchInit] = fetchSpy.mock.calls[0];
      expect(String(requestedUrl)).toContain("graph.instagram.com/me/media");
      expect(String(requestedUrl)).toContain("media_url");
      expect(String(requestedUrl)).toContain("thumbnail_url");
      expect(String(requestedUrl)).toContain("access_token=test-ig-token");
      expect((fetchInit as { next?: { revalidate?: number } }).next?.revalidate).toBe(3600);

      expect(items).toHaveLength(2);
      expect(items[0]).toMatchObject({
        id: "C9sampleImg1",
        type: "p",
        mediaUrl: "https://scontent.cdninstagram.com/v/ig-photo-1.jpg",
        url: "https://www.instagram.com/p/C9sampleImg1/",
      });
      expect(items[1]).toMatchObject({
        id: "C9sampleVid2",
        type: "reel",
        mediaUrl: "https://scontent.cdninstagram.com/v/ig-thumb-2.jpg",
        url: "https://www.instagram.com/reel/C9sampleVid2/",
      });

      const { MediaHubContent } = await import(
        "@/components/media/media-hub-content"
      );
      const { container } = render(
        <MediaHubContent
          youtubeVideos={[]}
          instagramItems={items}
          facebookPosts={[]}
        />,
      );

      expect(container.querySelectorAll("iframe")).toHaveLength(0);
      const igImg1 = screen.getByRole("img", { name: /Morning Tarot Spread/i });
      const igImg2 = screen.getByRole("img", { name: /Guided Tarot Reel/i });
      expect(igImg1).toHaveAttribute(
        "src",
        "https://scontent.cdninstagram.com/v/ig-photo-1.jpg",
      );
      expect(igImg2).toHaveAttribute(
        "src",
        "https://scontent.cdninstagram.com/v/ig-thumb-2.jpg",
      );
    } finally {
      fetchSpy.mockRestore();
      process.env.INSTAGRAM_ACCESS_TOKEN = originalIgToken;
      process.env.INSTAGRAM_USER_ID = originalIgUser;
    }
  });
});
