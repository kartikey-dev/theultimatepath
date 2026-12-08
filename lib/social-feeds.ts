import { PODCAST_THUMBNAIL } from "@/lib/assets";
import {
  CURATED_INSTAGRAM_POSTS,
  FEATURED_PODCAST,
  YOUTUBE_UPLOADS_PLAYLIST,
  type InstagramItem,
} from "@/lib/media";
import { SOCIAL_PROFILES } from "@/lib/site-config";

export interface YouTubeFeedItem {
  readonly videoId: string;
  readonly title: string;
  readonly publishedLabel: string;
  readonly watchUrl: string;
  readonly thumbnailUrl?: string;
}

export interface FacebookFeedEngagement {
  readonly likesCount?: number;
  readonly commentsCount?: number;
  readonly sharesCount?: number;
}

export interface FacebookFeedPost {
  readonly id: string;
  readonly title: string;
  readonly message: string;
  readonly createdLabel: string;
  readonly permalinkUrl: string;
  readonly isPostPermalink?: boolean;
  readonly mediaType?: "photo" | "video" | "link" | "status";
  readonly thumbnailUrl?: string;
  readonly attachedLink?: {
    readonly label: string;
    readonly url: string;
  };
  readonly engagement?: FacebookFeedEngagement;
}

export interface FacebookGraphRawPost {
  readonly id: string;
  readonly message?: string;
  readonly created_time?: string;
  readonly permalink_url?: string;
  readonly full_picture?: string;
  readonly attachments?: {
    readonly data?: Array<{
      readonly media_type?: string;
      readonly title?: string;
      readonly url?: string;
      readonly description?: string;
    }>;
  };
  readonly reactions?: {
    readonly summary?: {
      readonly total_count?: number;
    };
  };
  readonly comments?: {
    readonly summary?: {
      readonly total_count?: number;
    };
  };
  readonly shares?: {
    readonly count?: number;
  };
}

const FB_PAGE_FALLBACK_URL =
  "https://www.facebook.com/profile.php?id=61552959415479";

export function canonicalFacebookPageUrl(pageUrl: string): string {
  const peopleIdMatch = pageUrl.match(
    /facebook\.com\/people\/[^/]+\/(\d{8,25})\/?/i,
  );
  if (peopleIdMatch?.[1]) {
    return `https://www.facebook.com/profile.php?id=${peopleIdMatch[1]}`;
  }
  return pageUrl;
}

export function isFacebookPostUrl(url: string): boolean {
  return /facebook\.com\/(?:[^/]+\/(?:posts|videos|reel)|permalink\.php|watch\/?\?v=|photo)/i.test(
    url,
  );
}

export function buildFacebookPostEmbedUrl(postUrl: string, width = 500): string {
  return `https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(
    postUrl,
  )}&show_text=true&width=${width}`;
}

export function buildFacebookLikeButtonUrl(pageUrl: string): string {
  const canonicalUrl = canonicalFacebookPageUrl(pageUrl);
  return `https://www.facebook.com/plugins/like.php?href=${encodeURIComponent(
    canonicalUrl,
  )}&width=240&layout=button_count&action=like&size=large&share=true`;
}

export function buildFacebookPageEmbedUrl(pageUrl: string): string {
  const canonicalUrl = canonicalFacebookPageUrl(pageUrl);
  return `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
    canonicalUrl,
  )}&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;
}

function mapAttachmentMediaType(
  rawType?: string,
): "photo" | "video" | "link" | "status" {
  const normalized = (rawType ?? "").toLowerCase();
  if (normalized.includes("video")) return "video";
  if (normalized.includes("photo") || normalized.includes("album")) return "photo";
  if (normalized.includes("share") || normalized.includes("link")) return "link";
  return "photo";
}

export function parseFacebookGraphPosts(
  rawPosts: readonly FacebookGraphRawPost[],
  limit = 6,
): FacebookFeedPost[] {
  const fbPageUrl =
    SOCIAL_PROFILES.find((p) => p.id === "facebook-business")?.href ??
    FB_PAGE_FALLBACK_URL;

  const parsed: FacebookFeedPost[] = [];

  for (const post of rawPosts) {
    if (parsed.length >= limit) break;
    const messageText = post.message?.trim();
    const attachment = post.attachments?.data?.[0];
    const fallbackTitle = attachment?.title?.trim();
    if (!messageText && !fallbackTitle) continue;

    const lines = (messageText ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
    const title =
      lines[0]?.slice(0, 68) ||
      fallbackTitle?.slice(0, 68) ||
      "The Ultimate Path Facebook Update";
    const bodyText =
      lines.length > 1
        ? lines.slice(1).join(" ").slice(0, 180)
        : (messageText ?? attachment?.description ?? title).slice(0, 180);

    const permalinkUrl = post.permalink_url?.trim() || fbPageUrl;
    const likesCount = post.reactions?.summary?.total_count;
    const commentsCount = post.comments?.summary?.total_count;
    const sharesCount = post.shares?.count;
    const hasEngagement =
      typeof likesCount === "number" ||
      typeof commentsCount === "number" ||
      typeof sharesCount === "number";

    parsed.push({
      id: post.id,
      title,
      message: bodyText,
      createdLabel: post.created_time
        ? formatDateLabel(post.created_time)
        : "The Ultimate Path Page",
      permalinkUrl,
      isPostPermalink: Boolean(post.permalink_url) || isFacebookPostUrl(permalinkUrl),
      mediaType: mapAttachmentMediaType(attachment?.media_type),
      thumbnailUrl: post.full_picture?.trim() || undefined,
      attachedLink:
        attachment?.url && attachment.title
          ? {
              label: attachment.title.trim(),
              url: attachment.url.trim(),
            }
          : undefined,
      engagement: hasEngagement
        ? {
            likesCount: typeof likesCount === "number" ? likesCount : 0,
            commentsCount: typeof commentsCount === "number" ? commentsCount : 0,
            sharesCount: typeof sharesCount === "number" ? sharesCount : 0,
          }
        : undefined,
    });
  }

  return parsed;
}

function decodeXmlEntities(input: string): string {
  return input
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function formatDateLabel(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function parseYouTubeAtomFeed(
  xml: string,
  limit = 4,
): YouTubeFeedItem[] {
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  const parsed: YouTubeFeedItem[] = [];

  for (const entry of entries) {
    if (parsed.length >= limit) break;
    const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
    const publishedMatch = entry.match(/<published>([^<]+)<\/published>/);
    const linkMatch = entry.match(/<link[^>]*href="([^"]+)"/);

    const videoId = idMatch?.[1]?.trim();
    const rawTitle = titleMatch?.[1]?.trim();
    if (!videoId || !rawTitle) continue;

    parsed.push({
      videoId,
      title: decodeXmlEntities(rawTitle),
      publishedLabel: publishedMatch?.[1]
        ? formatDateLabel(publishedMatch[1])
        : "",
      watchUrl:
        linkMatch?.[1]?.trim() || `https://www.youtube.com/watch?v=${videoId}`,
      thumbnailUrl: `https://i.ytimg.com/vi_webp/${videoId}/hqdefault.webp`,
    });
  }

  return parsed;
}

export async function getLatestYouTubeVideos(
  limit = 6,
): Promise<YouTubeFeedItem[]> {
  try {
    const response = await fetch(
      `https://www.youtube.com/feeds/videos.xml?playlist_id=${YOUTUBE_UPLOADS_PLAYLIST}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!response.ok) {
      throw new Error(`YouTube RSS HTTP ${response.status}`);
    }
    const xml = await response.text();
    const items = parseYouTubeAtomFeed(xml, limit);
    if (items.length > 0) return items;
  } catch {
    // Graceful fallback if YouTube is unreachable or offline
  }

  return [
    {
      videoId: FEATURED_PODCAST.videoId,
      title: FEATURED_PODCAST.title,
      publishedLabel: FEATURED_PODCAST.publishedLabel,
      watchUrl: FEATURED_PODCAST.watchUrl,
      thumbnailUrl: PODCAST_THUMBNAIL.src,
    },
  ];
}

export async function getLatestInstagramItems(
  limit = 6,
): Promise<InstagramItem[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID?.trim() || "me";

  if (token) {
    try {
      const fields =
        "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
      const url = `https://graph.instagram.com/${encodeURIComponent(
        userId,
      )}/media?fields=${encodeURIComponent(
        fields,
      )}&limit=${limit}&access_token=${encodeURIComponent(token)}`;
      const response = await fetch(url, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      });
      if (response.ok) {
        const json = (await response.json()) as {
          data?: Array<{
            id: string;
            caption?: string;
            media_type?: string;
            media_url?: string;
            thumbnail_url?: string;
            permalink?: string;
            timestamp?: string;
          }>;
        };
        const liveItems: InstagramItem[] = (json.data ?? [])
          .filter((item) => item.permalink)
          .slice(0, limit)
          .map((item) => {
            const permalink = item.permalink!;
            const shortcodeMatch = permalink.match(
              /instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]{6,25})/i,
            );
            const mediaUrl =
              item.media_type === "VIDEO"
                ? (item.thumbnail_url ?? item.media_url)
                : item.media_url;
            return {
              id: shortcodeMatch?.[1] ?? item.id,
              type: item.media_type === "VIDEO" ? "reel" : "p",
              title:
                item.caption?.split("\n")[0]?.slice(0, 68) ||
                "Recent Instagram post",
              summary:
                item.caption?.slice(0, 140) ||
                "Shared from @the_ultimate_path on Instagram.",
              url: permalink,
              mediaUrl,
              timestampLabel: item.timestamp
                ? formatDateLabel(item.timestamp)
                : undefined,
            };
          });
        if (liveItems.length > 0) return liveItems;
      }
    } catch {
      // Fallback to verified curated items
    }
  }

  return [...CURATED_INSTAGRAM_POSTS].slice(0, limit);
}

export const PUBLIC_INDIVIDUAL_FACEBOOK_POSTS: readonly FacebookFeedPost[] = [
  {
    id: "tup-fb-angel-444",
    title: "Angel Number 444 का रहस्य",
    message:
      "Public video post from The Ultimate Path exploring the spiritual meaning and reassuring guidance of Angel Number 444.",
    createdLabel: "25 Nov · 1:28",
    permalinkUrl:
      "https://www.facebook.com/61552959415479/videos/angel-number-444-%E0%A4%95%E0%A4%BE-%E0%A4%B0%E0%A4%B9%E0%A4%B8%E0%A5%8D%E0%A4%AF/2167839804618380/",
    isPostPermalink: true,
    mediaType: "video",
  },
  {
    id: "tup-fb-yahi-satya-hai",
    title: "यही सत्य है!",
    message:
      "Short reflective video shared on The Ultimate Path official Facebook Page.",
    createdLabel: "25 Nov · 0:15",
    permalinkUrl:
      "https://www.facebook.com/61552959415479/videos/%E0%A4%AF%E0%A4%B9%E0%A5%80-%E0%A4%B8%E0%A4%A4%E0%A5%8D%E0%A4%AF-%E0%A4%B9%E0%A5%88/2389467951796706/",
    isPostPermalink: true,
    mediaType: "video",
  },
  {
    id: "tup-fb-number-2",
    title: "क्या आपको Number 2 बार-बार दिखाई दे रहा है?",
    message:
      "Angels, Tarot & The Universe message on noticing repeating Number 2 patterns and inner balance.",
    createdLabel: "Recent · 1:24",
    permalinkUrl:
      "https://www.facebook.com/61552959415479/videos/kya-aapko-number-2-bar-bar-dikhai-de-raha-hai-janiye-kyu-angels-tarot-the-univer/1804163190634343/",
    isPostPermalink: true,
    mediaType: "video",
  },
  {
    id: "tup-fb-childrens-day-glimpse",
    title: "Glimpse of Children's Day celebration",
    message:
      "Community outreach moments celebrating Children's Day with care, warmth, and shared smiles.",
    createdLabel: "Children's Day · 0:05",
    permalinkUrl:
      "https://www.facebook.com/61552959415479/videos/glimpse-of-childrens-day-celebration/2130763317576147/",
    isPostPermalink: true,
    mediaType: "video",
  },
  {
    id: "tup-fb-childrens-day-moments",
    title: "Children's Day celebration — Aparigraha outreach",
    message:
      "Sharing small gifts, treats, and encouragement with children alongside fellow volunteers.",
    createdLabel: "Children's Day · 0:07",
    permalinkUrl:
      "https://www.facebook.com/61552959415479/videos/childrens-day-celebration/1335701015288877/",
    isPostPermalink: true,
    mediaType: "video",
  },
  {
    id: "tup-fb-birthday-vibes-nov14",
    title: "Birthday Vibes November 14th — The Universe Speaks",
    message:
      "Angels, tarot, and reflective daily guidance shared by Archana Mahajan on The Ultimate Path Page.",
    createdLabel: "14 Nov · 3:55",
    permalinkUrl:
      "https://www.facebook.com/61552959415479/videos/birthday-vibes-november-14th-angels-tarot-the-universe-speaks-mahajanspeaks/1119433054028604/",
    isPostPermalink: true,
    mediaType: "video",
  },
];

export async function getLatestFacebookPosts(
  limit = 6,
): Promise<FacebookFeedPost[]> {
  const pageId =
    process.env.FB_PAGE_ID ?? process.env.FACEBOOK_PAGE_ID ?? "61552959415479";
  const token =
    process.env.FB_ACCESS_TOKEN ?? process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

  if (token) {
    try {
      const fields = [
        "id",
        "message",
        "created_time",
        "full_picture",
        "permalink_url",
        "attachments{media_type,title,url,description}",
        "reactions.summary(total_count)",
        "comments.summary(total_count)",
        "shares",
      ].join(",");
      const url = `https://graph.facebook.com/v20.0/${encodeURIComponent(
        pageId,
      )}/posts?fields=${encodeURIComponent(fields)}&limit=${limit}&access_token=${encodeURIComponent(
        token,
      )}`;
      const response = await fetch(url, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      });
      if (response.ok) {
        const json = (await response.json()) as {
          data?: FacebookGraphRawPost[];
        };
        const posts = parseFacebookGraphPosts(json.data ?? [], limit);
        if (posts.length > 0) return posts;
      }
    } catch {
      // Fallback to verified individual public post embed when Graph API is unavailable
    }
  }

  const configuredPostUrls = (process.env.FACEBOOK_EMBED_POST_URLS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter((u) => isFacebookPostUrl(u))
    .slice(0, limit);

  if (configuredPostUrls.length > 0) {
    return configuredPostUrls.map((permalinkUrl, idx) => ({
      id: `fb-embed-${idx + 1}`,
      title: `Recent Post from The Ultimate Path`,
      message:
        "Embedded Facebook post displaying post text, attached media, reactions, and direct Follow controls.",
      createdLabel: "The Ultimate Path Page",
      permalinkUrl,
      isPostPermalink: true,
      mediaType: "photo",
    }));
  }

  return [...PUBLIC_INDIVIDUAL_FACEBOOK_POSTS].slice(0, limit);
}
