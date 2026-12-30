# Abdul Haseeb: portfolio

My portfolio site: seven projects, my research internship and my resume. Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

![The first screen of the site](assets/og.jpg)

## Run it

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy it

Any static host works. On Vercel, import the repository, choose the framework preset **Other** and leave the build command empty.

## Change it

| To change | Edit |
|---|---|
| A project, its numbers or links | `js/projects.js` |
| Text in the other sections | `index.html` |
| Colours, layout, phone layout | `css/style.css` |
| Scroll effects and the "Ask" box | `js/main.js` |
| Screenshots, photo, resume | `assets/` |

The preview image in `index.html` (`og:image`) uses a full address. Change it if the site moves.

## Good to know

- The "Ask" box is a small keyword matcher that runs in the browser. It is not an AI model and sends nothing anywhere.
- Every project number comes from that project's own repository, such as its tests or evaluation results.
- The MCP Guard, HirePilot and Pharmora screenshots show demo data.
- With "reduce motion" turned on in the system settings, the scroll effects are off and the sections are laid out plainly.
- Checked in Edge at widths from 360 to 1366 px. Not checked in Safari or Firefox.
- The font loads from Google Fonts. Without it, the site uses a system font.
