# 🚀 Quick Hostinger Upload Guide

## ✅ Your files are ready to upload!

Your website is already built in the `out/` folder. Follow these simple steps:

---

## 📤 STEP 1: Access Hostinger File Manager

1. Go to **https://hpanel.hostinger.com**
2. Login with your Hostinger credentials
3. Click **"File Manager"** from the sidebar
4. Navigate to **`public_html`** folder

---

## 📦 STEP 2: Upload Your Website Files

### IMPORTANT: Upload the CONTENTS of the `out/` folder, NOT the folder itself!

**What to Upload:**
- Go to your computer: `C:\Users\HP\Desktop\all data\Growx\growx\out\`
- Select **ALL FILES AND FOLDERS** inside the `out/` directory
- Upload them directly into `public_html`

**Your files should include:**
```
public_html/
├── index.html          ← Homepage
├── 404.html           ← Error page
├── _next/             ← JavaScript & CSS (IMPORTANT!)
├── aboutus/           ← About page
├── services/          ← Services page
├── products/          ← Products page
├── contact/           ← Contact page
├── blog/              ← Blog page
├── pricing/           ← Pricing page
├── faq/               ← FAQ page
├── get-started/       ← Get Started page
├── images/            ← All your images
├── favicon.ico        ← Site icon
└── other image files
```

---

## 🎯 STEP 3: Verify Upload

After uploading, check that you can see these in `public_html`:
- ✅ `index.html` file at the root
- ✅ `_next` folder (contains all JavaScript & CSS)
- ✅ `images` folder
- ✅ All page folders (aboutus, services, products, etc.)

---

## 🌐 STEP 4: Test Your Website

1. Open your domain in a browser (e.g., `yourdomain.com`)
2. Check all pages load correctly
3. Test the contact form
4. Test navigation between pages

---

## ⚡ Quick Tips

### If Pages Show 404 Error:
- Make sure you uploaded the **contents** of `out/`, not the `out/` folder itself
- The `index.html` should be directly in `public_html`, not in `public_html/out/`

### If CSS/Styling is Missing:
- Verify the `_next` folder was uploaded completely
- Check browser console for any errors (F12)

### If Images Don't Load:
- Ensure the `images` folder was uploaded
- Check that image files are in the root of `public_html`

---

## 📁 Alternative: Use FTP (FileZilla)

If File Manager is slow:

1. **Get FTP Details** from Hostinger:
   - Go to: Files → FTP Accounts
   - Note: Hostname, Username, Password

2. **Use FileZilla:**
   - Download FileZilla Client (free)
   - Connect using your FTP credentials
   - Upload all files from `out/` folder to `public_html`

---

## 🎉 That's It!

Your website should now be live! Visit your domain to see it in action.

### Need Help?
- Hostinger has 24/7 live chat support
- Check browser console (F12) for any errors

---

**📂 Files to Upload Location:** `C:\Users\HP\Desktop\all data\Growx\growx\out\`
**📤 Upload Destination:** Hostinger `public_html` folder

