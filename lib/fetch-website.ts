import * as cheerio from "cheerio";

export interface ParsedWebsite {
    url: string;
    title: string;
    metaDescription: string;
    h1Count: number;
    h2Count: number;
    imgCount: number;
    imgWithoutAlt: number;
    internalLinks: number;
    externalLinks: number;
    hasHttps: boolean;
    wordCount: number;
    headings: { level: number; text: string }[];
    metaTags: { name: string; content: string }[];
}

export async function fetchAndParseWebsite(url: string): Promise<ParsedWebsite> {
    // Normalize URL
    let normalizedUrl = url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        normalizedUrl = `https://${url}`;
    }

    const response = await fetch(normalizedUrl, {
        headers: {
            "User-Agent": "Mozilla/5.0 (compatible; SEOAuditBot/1.0)",
            "Accept": "text/html,application/xhtml+xml",
        },
        redirect: "follow",
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch website: ${response.status} ${response.statusText}`);
    }

    const html = await response.text();
    const $ = cheerio.load(html);

    // Parse meta tags
    const title = $("title").text().trim();
    const metaDescription = $('meta[name="description"]').attr("content") || "";

    // Count headings
    const h1Count = $("h1").length;
    const h2Count = $("h2").length;

    // Count images
    const images = $("img");
    const imgCount = images.length;
    let imgWithoutAlt = 0;
    images.each((_, el) => {
        const alt = $(el).attr("alt");
        if (!alt || alt.trim() === "") {
            imgWithoutAlt++;
        }
    });

    // Count links
    const hostname = new URL(normalizedUrl).hostname;
    const links = $("a[href]");
    let internalLinks = 0;
    let externalLinks = 0;

    links.each((_, el) => {
        const href = $(el).attr("href") || "";
        try {
            if (href.startsWith("/") || href.startsWith("#")) {
                internalLinks++;
            } else if (href.startsWith("http")) {
                const linkUrl = new URL(href);
                if (linkUrl.hostname === hostname) {
                    internalLinks++;
                } else {
                    externalLinks++;
                }
            }
        } catch {
            // Invalid URL, skip
        }
    });

    // Check HTTPS
    const hasHttps = normalizedUrl.startsWith("https://");

    // Calculate word count (approximate)
    const bodyText = $("body").text().replace(/\s+/g, " ").trim();
    const wordCount = bodyText.split(/\s+/).length;

    // Collect headings
    const headings: { level: number; text: string }[] = [];
    $("h1, h2, h3, h4, h5, h6").each((_, el) => {
        const tagName = (el as cheerio.Element).tagName.toLowerCase();
        const level = parseInt(tagName.replace("h", ""));
        headings.push({ level, text: $(el).text().trim().slice(0, 100) });
    });

    // Collect meta tags
    const metaTags: { name: string; content: string }[] = [];
    $("meta").each((_, el) => {
        const name = $(el).attr("name") || $(el).attr("property") || "";
        const content = $(el).attr("content") || "";
        if (name && content) {
            metaTags.push({ name, content: content.slice(0, 200) });
        }
    });

    return {
        url: normalizedUrl,
        title,
        metaDescription,
        h1Count,
        h2Count,
        imgCount,
        imgWithoutAlt,
        internalLinks,
        externalLinks,
        hasHttps,
        wordCount,
        headings,
        metaTags,
    };
}
