# ⚠️ IMPORTANT - READ THIS FIRST!

## The Modular Version Needs a Web Server

The modular Brio Apps (with separate CSS/JS files) **cannot be opened directly** by double-clicking `index.html`. This is because browsers block JavaScript modules loaded from `file://` URLs for security reasons.

## ✅ TWO OPTIONS TO USE THE APP

### Option 1: Use the Standalone Version (Quick Test)
**File:** `STANDALONE.html`

1. Double-click `STANDALONE.html`
2. Opens directly in browser
3. See the visual design and layout
4. ✅ No setup required!

**Note:** This is a preview version. For full functionality, use Option 2.

---

### Option 2: Run a Local Web Server (Full Features)
**File:** `index.html` (modular version)

#### Method A: Python (Easiest)
```bash
# In the brio-apps folder:
python3 -m http.server 8000

# Then open: http://localhost:8000
```

#### Method B: VS Code Live Server
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

#### Method C: Node.js
```bash
npx serve
# Opens automatically
```

---

## 🎯 What Each Version Does

| Version | Opens Directly? | Full Features? | Best For |
|---------|----------------|----------------|----------|
| **STANDALONE.html** | ✅ Yes | ⚠️ Preview only | Quick visual test |
| **index.html** (modular) | ❌ Needs server | ✅ Everything works | Development & deployment |

---

## 🚀 Recommended Workflow

1. **First:** Open `STANDALONE.html` to see the design
2. **Then:** Run local server for `index.html` to use full features
3. **Deploy:** Push to GitHub Pages for permanent hosting

---

## Why Modular is Better (Despite Needing a Server)

✅ Easy to maintain (15 small files vs 1 huge file)  
✅ Team collaboration (work on different modules)  
✅ Add new skills in 30 minutes  
✅ Better organization  
✅ Easier debugging  

**For deployment (GitHub Pages, Netlify, etc.), the modular version works perfectly!**

---

## Quick Start Commands

```bash
# Option 1: Python server
cd brio-apps
python3 -m http.server 8000
open http://localhost:8000

# Option 2: Just want to see it?
open STANDALONE.html
```

---

**Ready to deploy? See DEPLOYMENT_GUIDE.md**
