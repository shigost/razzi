<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Razzi Icon Preview</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    
    .container {
      background: white;
      border-radius: 24px;
      padding: 48px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      max-width: 900px;
      width: 100%;
    }
    
    h1 {
      text-align: center;
      margin-bottom: 40px;
      color: #111827;
      font-size: 32px;
    }
    
    .preview-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 32px;
      margin-bottom: 40px;
    }
    
    .preview-item {
      text-align: center;
    }
    
    .icon-wrapper {
      background: #f3f4f6;
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .icon-wrapper.dark {
      background: #1f2937;
    }
    
    .icon-wrapper img {
      width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .label {
      font-size: 14px;
      color: #6b7280;
      font-weight: 500;
    }
    
    .instructions {
      background: #f9fafb;
      border-radius: 12px;
      padding: 24px;
      margin-top: 32px;
    }
    
    .instructions h2 {
      font-size: 20px;
      margin-bottom: 16px;
      color: #111827;
    }
    
    .instructions p {
      color: #4b5563;
      line-height: 1.6;
      margin-bottom: 12px;
    }
    
    .instructions code {
      background: #e5e7eb;
      padding: 2px 8px;
      border-radius: 4px;
      font-family: monospace;
      font-size: 13px;
    }
    
    .status {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 600;
      margin-left: 8px;
    }
    
    .status.ready {
      background: #d1fae5;
      color: #065f46;
    }
    
    .status.missing {
      background: #fee2e2;
      color: #991b1b;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📸 Razzi Icon Preview</h1>
    
    <div class="preview-grid">
      <div class="preview-item">
        <div class="icon-wrapper">
          <img src="icon.svg" alt="Razzi Icon" style="max-width: 120px;">
        </div>
        <div class="label">512x512 (Light)</div>
      </div>
      
      <div class="preview-item">
        <div class="icon-wrapper dark">
          <img src="icon.svg" alt="Razzi Icon" style="max-width: 120px;">
        </div>
        <div class="label">512x512 (Dark)</div>
      </div>
      
      <div class="preview-item">
        <div class="icon-wrapper">
          <img src="icon.svg" alt="Razzi Icon" style="max-width: 80px;">
        </div>
        <div class="label">192x192</div>
      </div>
      
      <div class="preview-item">
        <div class="icon-wrapper">
          <img src="icon.svg" alt="Razzi Icon" style="max-width: 48px;">
        </div>
        <div class="label">96x96</div>
      </div>
      
      <div class="preview-item">
        <div class="icon-wrapper">
          <img src="icon.svg" alt="Razzi Icon" style="max-width: 32px;">
        </div>
        <div class="label">64x64</div>
      </div>
      
      <div class="preview-item">
        <div class="icon-wrapper">
          <img src="icon.svg" alt="Razzi Icon" style="max-width: 16px;">
        </div>
        <div class="label">32x32</div>
      </div>
    </div>
    
    <div class="instructions">
      <h2>🎨 Icon Status</h2>
      <p>
        <strong>Template Icon:</strong> 
        <span class="status ready">✓ Ready</span>
      </p>
      <p>
        A default Razzi camera icon has been created at <code>/public/icon.svg</code>
      </p>
      
      <h2 style="margin-top: 24px;">📱 Next Steps</h2>
      <p><strong>1. Generate all icon sizes:</strong></p>
      <p><code>npx @vite-pwa/assets-generator --preset minimal public/icon.svg</code></p>
      
      <p style="margin-top: 12px;"><strong>2. (Optional) Customize the icon:</strong></p>
      <p>Edit <code>/public/icon.svg</code> to match your brand, or create your own 1024x1024 PNG and generate from that.</p>
      
      <p style="margin-top: 12px;"><strong>3. Deploy your app:</strong></p>
      <p><code>vercel</code> or <code>netlify deploy --prod</code></p>
      
      <h2 style="margin-top: 24px;">✨ What You Get</h2>
      <p>After generating icons, you'll have:</p>
      <ul style="margin-left: 20px; color: #4b5563;">
        <li>All required PWA icon sizes (72px - 512px)</li>
        <li>Apple touch icons for iOS</li>
        <li>Favicon for browsers</li>
        <li>Maskable icons for Android</li>
      </ul>
      
      <h2 style="margin-top: 24px;">🎯 Icon Design Tips</h2>
      <p>The current icon is a starting point. For best results:</p>
      <ul style="margin-left: 20px; color: #4b5563;">
        <li>Keep it simple and recognizable at small sizes</li>
        <li>Use your brand colors (currently: #00FFCC turquoise)</li>
        <li>Test on both light and dark backgrounds</li>
        <li>Avoid fine details or thin lines</li>
        <li>Make sure it scales well</li>
      </ul>
    </div>
  </div>
</body>
</html>
