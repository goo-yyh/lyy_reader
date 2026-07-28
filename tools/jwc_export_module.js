(async () => {
  const scriptUrl = new URL(document.currentScript.src);
  const modulePath = scriptUrl.searchParams.get("module");
  const outName =
    scriptUrl.searchParams.get("out") ||
    `jwc-module-${modulePath || "unknown"}.json`;

  function uniqueBy(items, keyFn) {
    const seen = new Set();
    const result = [];
    for (const item of items) {
      const key = keyFn(item);
      if (seen.has(key)) continue;
      seen.add(key);
      result.push(item);
    }
    return result;
  }

  function cleanTitle(value) {
    return (value || "")
      .replace(/\s+/g, " ")
      .replace(/\s+•\s+Josh W Comeau.*$/, "")
      .replace(/\s+•\s+CSS for JavaScript Developers.*$/, "")
      .trim();
  }

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function extractPage(doc, href, linkText, index, status = 200) {
    const page = doc.querySelector('main [class*="LessonContent__Page"]');
    const cover = doc.querySelector('main [class*="CoverImage__Image"]');
    const title =
      cleanTitle(doc.querySelector("title")?.textContent) ||
      cleanTitle(linkText);

    return {
      index: index + 1,
      linkText,
      title,
      url: href,
      status,
      ok: !!page,
      cover: cover
        ? {
            src: new URL(cover.getAttribute("src"), href).href,
            alt: cover.getAttribute("alt") || "",
          }
        : null,
      html: page ? page.innerHTML : "",
      text: page ? page.innerText : "",
      error: page ? null : "LessonContent__Page not found",
    };
  }

  async function extractExpandedPage(href, linkText, index, status) {
    const iframe = document.createElement("iframe");
    iframe.src = href;
    iframe.style.position = "fixed";
    iframe.style.left = "-10000px";
    iframe.style.top = "0";
    iframe.style.width = "1280px";
    iframe.style.height = "900px";
    iframe.style.opacity = "0";
    iframe.setAttribute("aria-hidden", "true");

    const loaded = new Promise((resolve, reject) => {
      iframe.addEventListener("load", resolve, { once: true });
      iframe.addEventListener("error", reject, { once: true });
      setTimeout(() => reject(new Error(`Timed out loading ${href}`)), 20000);
    });

    document.body.append(iframe);
    try {
      await loaded;
      await wait(1200);
      const doc = iframe.contentDocument;
      for (let attempt = 0; attempt < 5; attempt += 1) {
        const buttons = Array.from(doc.querySelectorAll("button")).filter(
          (button) => /show more|reveal/i.test(button.textContent || "")
        );
        if (buttons.length === 0) break;
        for (const button of buttons) button.click();
        await wait(500);
      }
      return { ...extractPage(doc, href, linkText, index, status), expanded: true };
    } finally {
      iframe.remove();
    }
  }

  function downloadJson(data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = outName;
    document.body.append(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 1000);
  }

  if (!modulePath) {
    downloadJson({
      ok: false,
      error: "Missing ?module=<course-module-path>",
      url: location.href,
    });
    return;
  }

  const lessonLinks = uniqueBy(
    Array.from(document.querySelectorAll("a[href]"))
      .map((a) => ({
        text: (a.innerText || a.getAttribute("aria-label") || "").trim(),
        href: new URL(a.getAttribute("href"), location.href).href,
      }))
      .filter((link) =>
        link.href.includes(`/css-for-js/${modulePath}/`)
      ),
    (link) => link.href
  );

  const pages = [];

  for (let index = 0; index < lessonLinks.length; index += 1) {
    const link = lessonLinks[index];
    try {
      const response = await fetch(link.href, { credentials: "include" });
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const extracted = /Show more|Show less|Reveal/.test(html)
        ? await extractExpandedPage(link.href, link.text, index, response.status)
        : extractPage(doc, link.href, link.text, index, response.status);
      pages.push({ ...extracted, ok: response.ok && extracted.ok });
    } catch (error) {
      pages.push({
        index: index + 1,
        linkText: link.text,
        title: cleanTitle(link.text),
        url: link.href,
        ok: false,
        status: null,
        cover: null,
        html: "",
        text: "",
        error: String(error && error.stack ? error.stack : error),
      });
    }
  }

  downloadJson({
    ok: pages.every((page) => page.ok || page.html),
    exportedAt: new Date().toISOString(),
    sourceUrl: location.href,
    modulePath,
    pageCount: pages.length,
    pages,
  });
})();
