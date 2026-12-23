(async () => {
  const publications = document.getElementById("publication-list");

  function displayText(value = "") {
    return value.replace(/[{}]/g, "").replace(/\\&/g, "&").replace(/\s+/g, " ").trim();
  }

  function formatAuthors(value) {
    return displayText(value).split(/\s+and\s+/i).map((author) => {
      const [family, given, suffixGiven] = author.split(/,\s*/);
      return suffixGiven ? `${suffixGiven} ${family}, ${given}`
        : given ? `${given} ${family}` : family;
    }).join(", ");
  }

  function appendText(parent, tag, value) {
    const element = document.createElement(tag);
    element.textContent = value;
    parent.append(element);
    return element;
  }

  function makePublication(fields) {
    const item = document.createElement("li");
    const teaser = displayText(fields.teaser);
    if (publications.dataset.teaserDirectory && teaser && !/[\\/\\\\]/.test(teaser) && teaser !== "." && teaser !== "..") {
      const preview = document.createElement("img");
      preview.className = "publication-teaser";
      preview.alt = "";
      preview.loading = "lazy";
      preview.addEventListener("error", () => preview.remove(), { once: true });
      preview.src = `${publications.dataset.teaserDirectory}${encodeURIComponent(teaser)}`;
      item.append(preview);
    }

    const citation = document.createElement("p");
    item.append(citation);
    appendText(citation, "strong", displayText(fields.title));
    const venue = displayText(fields.journal || fields.booktitle);
    for (const detail of [formatAuthors(fields.author), venue]) {
      if (detail) citation.append(document.createElement("br"), detail);
    }

    const doi = displayText(fields.doi).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "");
    const links = [
      ["DOI", doi && `https://doi.org/${doi}`],
      ["Publication", fields.url],
      ["PDF", fields.pdf],
      ["Project website", fields.website],
      ["Code", fields.code],
    ];
    const seen = new Set();
    for (const [label, value] of links) {
      const url = displayText(value);
      if (!/^https?:\/\//i.test(url) || seen.has(url)) continue;
      citation.append(seen.size ? " · " : document.createElement("br"));
      appendText(citation, "a", label).href = url;
      seen.add(url);
    }
    return item;
  }

  publications.setAttribute("aria-busy", "true");
  try {
    const response = await fetch(publications.dataset.bibliography);
    if (!response.ok) throw new Error(`Bibliography request failed (${response.status})`);
    const source = await response.text();
    const entries = bibtexParse.toJSON(source)
      .filter(({ entryTags }) => entryTags)
      .map(({ entryTags }) => Object.fromEntries(
        Object.entries(entryTags).map(([field, value]) => [field.toLowerCase(), value])
      ))
      .filter(({ title }) => title);

    const byYear = new Map();
    for (const entry of entries) {
      const year = displayText(entry.year);
      if (!byYear.has(year)) byYear.set(year, []);
      byYear.get(year).push(entry);
    }
    const content = document.createDocumentFragment();
    for (const year of [...byYear.keys()].sort().reverse()) {
      appendText(content, "h2", year || "Undated");
      const list = document.createElement("ul");
      list.setAttribute("role", "list");
      for (const fields of byYear.get(year)) list.append(makePublication(fields));
      content.append(list);
    }
    if (!entries.length) appendText(content, "p", "No publications are listed.");
    publications.replaceChildren(content);
  } catch (error) {
    appendText(publications, "p", "The publications could not be loaded.");
    console.error(error);
  } finally {
    publications.removeAttribute("aria-busy");
  }
})();
