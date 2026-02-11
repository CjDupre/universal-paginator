# Universal Paginator

**Navigate any paginated website with just two keys.**

Press `,` to go back a page. Press `.` to go forward.
That's it. No config. No setup. It just works.

---

## Installation

### 1. Install Tampermonkey

Tampermonkey is a browser extension that lets you run custom scripts on any website.

| Browser | Link |
|---------|------|
| Chrome  | [Chrome Web Store](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) |
| Firefox | [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/tampermonkey/) |
| Edge    | [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) |
| Safari  | [Mac App Store](https://apps.apple.com/us/app/tampermonkey/id1482490089) |

### 2. Add the Script

1. Click the **Tampermonkey icon** in your browser toolbar
2. Select **Create a new script...**
3. **Delete** everything in the editor
4. **Copy and paste** the entire contents of [`universal-paginator.user.js`](universal-paginator.user.js)
5. Press **Ctrl + S** (or Cmd + S on Mac) to save
6. Done — the script is now active on every site you visit

---

## Usage

| Key | Action |
|-----|--------|
| `.` | Next page |
| `,` | Previous page |

The keys are ignored when you're typing in an input field, textarea, or any editable element — so they won't interfere with normal browsing.

---

## How It Works

Universal Paginator uses a two-pass strategy to find the right page to navigate to:

### Pass 1 — URL Detection

The script inspects the current URL for common pagination patterns:

**Path-based** patterns like:
```
https://example.com/blog/page/3/
https://example.com/results/p/12/
```

**Query parameter** patterns like:
```
https://example.com/search?page=5
https://example.com/list?offset=20
```

It recognizes the parameters: `page`, `p`, `pg`, `pn`, `pagenum`, `pagenumber`, `start`, `offset`, `from`.

When a match is found, it increments or decrements the number and navigates directly.

### Pass 2 — DOM Fallback

If the URL doesn't contain a recognizable pagination pattern, the script searches the page for **Next** / **Previous** links and buttons by checking:

- Text content (`Next`, `Previous`, `›`, `»`, `←`, etc.)
- `aria-label` attributes
- `title` attributes
- `rel="next"` / `rel="prev"` attributes

When a matching element is found, it triggers a click.

---

## Compatibility

Works on most paginated websites including:

- Search engines (Google, Bing, DuckDuckGo)
- Forums and discussion boards
- Blogs and news sites
- E-commerce product listings
- Documentation sites
- Image galleries
- Any site using standard pagination URL patterns or Next/Prev links

---

## License

MIT
