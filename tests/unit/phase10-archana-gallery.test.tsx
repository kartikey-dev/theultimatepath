import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Phase 10: Archana consultation & Aparigraha Foundation NGO WebP photos", () => {
  it("registers all 9 new WebP photos in ASSET_MANIFEST", async () => {
    const { ASSET_MANIFEST } = await import("@/lib/assets");
    const srcs = ASSET_MANIFEST.map((a) => a.src);
    expect(srcs).toContain("/images/archana/archana-consultation-desk.webp");
    expect(srcs).toContain("/images/archana/archana-pink-sari-reading.webp");
    expect(srcs).toContain("/images/archana/archana-reading-cards.webp");
    expect(srcs).toContain("/images/archana/archana-lifestyle-portrait.webp");
    expect(srcs).toContain("/images/archana/archana-in-session.webp");
    expect(srcs).toContain("/images/community/aparigraha-childrens-day-gifts.webp");
    expect(srcs).toContain("/images/community/aparigraha-childrens-day-group.webp");
    expect(srcs).toContain("/images/community/aparigraha-community-distribution.webp");
    expect(srcs).toContain("/images/community/aparigraha-group-moment.webp");
    expect(srcs).toContain("/images/community/aparigraha-volunteers.webp");
    expect(srcs).toContain("/images/community/aparigraha-care-sharing.webp");
  });

  it("displays Archana portrait in MeetArchana section and verified Children's Day community photo in CommunityPreview", async () => {
    const { MeetArchanaSection } = await import(
      "@/components/home/meet-archana"
    );
    const { CommunityPreviewSection } = await import(
      "@/components/home/community-preview"
    );

    const { unmount } = render(<MeetArchanaSection />);
    expect(
      screen.getByRole("img", { name: /archana mahajan/i }).getAttribute("src"),
    ).toMatch(/archana-.*\.webp/);
    unmount();

    const { container: communityContainer } = render(<CommunityPreviewSection />);
    expect(
      communityContainer.querySelector(".split-band--center"),
    ).not.toBeNull();
    expect(
      screen.getByText(/Beyond Spirituality/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /children's day outreach/i }).getAttribute("src"),
    ).toContain("aparigraha-childrens-day-gifts.webp");
  });

  it("displays Archana's photo gallery in a 3-2 Moments grid and community outreach gallery on About Archana page", async () => {
    const { default: AboutArchanaPage } = await import(
      "@/app/about-archana/page"
    );
    const { container } = render(<AboutArchanaPage />);

    const momentsGrid = container.querySelector(".photo-gallery-grid--moments");
    expect(momentsGrid).not.toBeNull();
    expect(momentsGrid?.querySelectorAll(".photo-card")).toHaveLength(5);

    const css = fs.readFileSync(
      path.join(process.cwd(), "app/globals.css"),
      "utf8",
    );
    expect(css).toContain(".photo-gallery-grid--moments");
    expect(css).toContain(".photo-gallery-grid--moments .photo-card:nth-child(-n + 3)");
    expect(css).toContain(".photo-gallery-grid--moments .photo-card:nth-child(n + 4)");

    const valuesSection = container.querySelector("#values");
    expect(valuesSection?.querySelector(".values-lead-column")).not.toBeNull();
    expect(
      valuesSection?.querySelector(".values-lead-column p"),
    ).not.toBeNull();
    const valuesStoryCard = valuesSection?.querySelector(".values-story-card");
    expect(valuesStoryCard).not.toBeNull();
    expect(valuesStoryCard?.querySelector(".aesthetic-card__bg")).not.toBeNull();

    const communityGrid = valuesSection?.querySelector(
      ".photo-gallery-grid--community-six",
    );
    expect(communityGrid).not.toBeNull();
    const communityPhotos = Array.from(
      communityGrid?.querySelectorAll("img:not(.aesthetic-card__bg)") ?? [],
    ).map((img) => img.getAttribute("src") ?? "");
    expect(communityPhotos).toHaveLength(6);
    expect(new Set(communityPhotos).size).toBe(6);

    expect(
      screen.getByRole("heading", { name: /Beyond Spirituality/i }),
    ).toBeInTheDocument();

    const imgs = screen.getAllByRole("img");
    const srcs = imgs.map((img) => img.getAttribute("src") ?? "");
    for (const expected of [
      "archana-lifestyle-portrait.webp",
      "archana-pink-sari-reading.webp",
      "archana-reading-cards.webp",
      "archana-consultation-desk.webp",
      "archana-in-session.webp",
      "aparigraha-childrens-day-gifts.webp",
      "aparigraha-childrens-day-group.webp",
      "aparigraha-community-distribution.webp",
      "aparigraha-group-moment.webp",
      "aparigraha-volunteers.webp",
      "aparigraha-care-sharing.webp",
    ]) {
      expect(srcs.some((s) => s.includes(expected))).toBe(true);
    }
  });

  it("displays Archana's reading and session photos on Consultations page", async () => {
    const { default: ConsultationsPage } = await import(
      "@/app/consultations/page"
    );
    render(<ConsultationsPage />);
    const imgs = screen.getAllByRole("img");
    const srcs = imgs.map((img) => img.getAttribute("src") ?? "");
    expect(srcs.some((s) => s.includes("archana-reading-cards.webp"))).toBe(
      true,
    );
    expect(srcs.some((s) => s.includes("archana-in-session.webp"))).toBe(true);
  });
});
