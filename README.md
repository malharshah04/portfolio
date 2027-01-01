# Malhar Shah: portfolio

**Live at [malharshah.vercel.app](https://malharshah.vercel.app)**

My personal website, drawn as a metro map. Each project is a station, and the coloured lines are web, AI and vision, hardware and desktop work.

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## How it works

```mermaid
flowchart LR
    C[js/content.js: my details] --> S[js/site.js]
    S --> M[Metro map]
    S --> P[Project cards and filters]
    S --> T[Tools, links and contact]
    G[GitHub stats picture, updated daily] --> T
    M -- pick a station --> P
```

## Start the project

Download the repository and open `index.html` in a browser.

## Change the content

Everything is in `js/content.js`.

| To change | Edit |
| --- | --- |
| Email and social links | `email`, `links` |
| Resume | Put `resume.pdf` in the main folder and set `resume: "resume.pdf"` |
| Work, hackathons, certificates | `experience`, `hackathons`, `certificates`. Each section appears once its list has something in it. |
| Projects | `projects`. Pictures go in `images/` as `.webp` files. |
| Stations on the map | The map section of `js/site.js` |
| Colours | The top of `css/style.css` |

## Put it online

1. In Vercel, press **Add New > Project** and import this repository.
2. Choose **Other** as the framework, leave the build command empty, and press **Deploy**.

## Add a domain

1. Buy the domain from a registrar.
2. In the Vercel project, open **Settings > Domains**, press **Add Existing** and type the domain. Accept the `www` version too.
3. Vercel shows an **A** record for the main domain and a **CNAME** record for `www`. Add both in the registrar's DNS page, exactly as shown.
4. Wait until Vercel shows the domain as valid. HTTPS is set up automatically.

## Credits

- Font: Figtree, SIL Open Font License, in `fonts/LICENSE.txt`
- Tool icons: [skill-icons](https://github.com/tandpfun/skill-icons), MIT, in `images/icons/LICENSE.txt`
- Rail Games picture: Bharat Rail Simulator by [Nibedan Pati and contributors](https://github.com/Heisenberg300604/bharat-rail-simulator), MIT

---

<p align="center">Made with love ❤️ by <a href="https://github.com/malharshah04">Malhar Shah</a></p>
