// Render opt-in highlights without interpreting lyrics as HTML.
function renderHighlightedLyrics(target, text) {
    const pattern = /\[\[highlight:([^\]\n]+)\]\]/g;
    if (!pattern.test(text)) {
        target.textContent = text;
        return;
    }
    pattern.lastIndex = 0;

    // A single wrapper keeps centered flex layouts and line wrapping intact.
    const wrapper = document.createElement("span");
    let start = 0;
    for (const match of text.matchAll(pattern)) {
        wrapper.append(document.createTextNode(text.slice(start, match.index)));
        const highlight = document.createElement("strong");
        highlight.style.color = "#FFD966";
        highlight.textContent = match[1];
        wrapper.append(highlight);
        start = match.index + match[0].length;
    }
    wrapper.append(document.createTextNode(text.slice(start)));
    target.replaceChildren(wrapper);
}
