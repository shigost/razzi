# App Icons

Place your app icons in this directory.

## Required Sizes

### Android/PWA Icons
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

### iOS Icons (Apple Touch Icons)
- apple-touch-icon.png (180x180 - recommended)
- icon-120x120.png
- icon-152x152.png
- icon-167x167.png
- icon-180x180.png

### Favicon
- favicon-16x16.png
- favicon-32x32.png
- favicon.ico (in /public root)

## Quick Generation

Use one of these tools to generate all sizes from a single image:

1. **PWA Asset Generator** (Recommended)
   ```bash
   npx @vite-pwa/assets-generator --preset minimal public/icon.svg
   ```

2. **Real Favicon Generator**
   - Visit: https://realfavicongenerator.net/
   - Upload your 1024x1024 image
   - Download and extract here

3. **PWA Builder**
   - Visit: https://www.pwabuilder.com/imageGenerator
   - Upload base image
   - Generate all sizes

## Design Guidelines

- **Size:** Create master at 1024x1024px
- **Format:** PNG with transparency
- **Safe area:** Keep important elements in center 80%
- **Color:** Use your brand color (#00FFCC for Razzi)
- **Style:** Simple, bold, recognizable at small sizes
- **Background:** 
  - Light mode: White or #00FFCC
  - Dark mode: Test on dark backgrounds

## Testing

After adding icons:
1. Clear browser cache
2. Re-deploy or hard refresh
3. Check manifest in DevTools → Application → Manifest
4. Test install on real device
5. Verify icon appears on home screen
