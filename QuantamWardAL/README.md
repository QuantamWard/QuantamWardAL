# QuantamWard AL (QuantamWard Assessment Lab)

**QuantamWard Assessment Lab** is a Docker-first starter for **AI-assisted security assessment workflows**: a local status UI, guided setup, and clear hooks to add your own workers and agents. It is a **scaffold for engineering and experimentation**, not a drop-in replacement for full enterprise penetration-testing platforms.

**Repository:** [github.com/QuantamWard/QuantamWardAL](https://github.com/QuantamWard/QuantamWardAL)

---

## Screenshots

Illustrative mockups ship with the repo so the README looks complete before you add real product captures. **Replace these SVGs** under `docs/assets/` with your own PNG or JPG screenshots (same filenames or update the links below).

### Interactive get-started wizard (web)

![Interactive setup wizard mockup](docs/assets/screenshot-setup-wizard.svg)

### Lab running in the browser (`localhost:8080`)

![Lab status page mockup](docs/assets/screenshot-lab-running.svg)

### Terminal: installer output

![Terminal mockup](docs/assets/screenshot-terminal.svg)

---

## Demo video

**Add your recording** (install, first run, and a short tour of `http://localhost:8080/`):

1. Record with QuickTime, OBS, or Loom.
2. Upload to **YouTube** (unlisted is fine) or **Loom**.
3. Replace the link below and optionally swap `docs/assets/video-thumbnail.svg` for a real **1280×720** thumbnail image.

[![Watch the demo (add your video URL)](docs/assets/video-thumbnail.svg)](https://www.youtube.com/watch?v=REPLACE_WITH_YOUR_VIDEO_ID)

**Placeholder:** until you publish a video, the image above is a branded SVG. Edit this README and paste your real `https://youtu.be/...` or `https://www.loom.com/share/...` link.

---

## Quick start

### One-liner (Linux / macOS)

```bash
mkdir -p qw-assessment-lab && cd qw-assessment-lab
curl -fsSL "https://raw.githubusercontent.com/QuantamWard/QuantamWardAL/main/install.sh" -o install.sh
chmod +x install.sh
./install.sh
```

Then open **http://localhost:8080/**.

### Clone and run manually

```bash
git clone https://github.com/QuantamWard/QuantamWardAL.git
cd QuantamWardAL
cp .env.example .env
# Edit .env with API keys or local model settings
docker compose up -d
```

### Override download source (forks / mirrors)

```bash
export QW_REPO_RAW="https://raw.githubusercontent.com/YourOrg/YourFork/main"
./install.sh
```

---

## Requirements

- Docker and Docker Compose (v2 recommended)
- ~2 vCPU, 4 GB RAM, ~2 GB disk for base images
- Internet access to pull `nginx:alpine`

---

## GitHub Pages (hosted docs)

This repo includes a **documentation site** under `docs/` (wizard + get-started).

1. In the GitHub repo: **Settings → Pages**.
2. **Build and deployment:** Deploy from a branch.
3. **Branch:** `main`, folder **`/docs`**.
4. Save. The site will be available at  
   `https://quantamward.github.io/QuantamWardAL/`  
   (exact URL follows your org/username and repo name).

Entry points:

- [Documentation home](docs/index.html) (after Pages is enabled, use the Pages URL root).
- [Get started](docs/get-started/index.html).

---

## Repository layout

| Path | Purpose |
|------|--------|
| `install.sh` | Downloads compose + env template and starts the stack |
| `docker-compose.yml` | Nginx serving `public/` on port **8080** |
| `.env.example` | Template for LLM / optional settings |
| `public/index.html` | Local “lab is running” status page |
| `docs/` | GitHub Pages docs + wizard + screenshot assets |

---

## License

See [LICENSE](LICENSE) (MIT).

---

## Disclaimer

Use this software **only on systems you own or are authorized to test**. QuantamWard is not responsible for misuse. Align all activities with applicable laws and your organization’s policies.
