# Icons Directory (`public/icons/`)

Place all static SVG icons, brand logos, favicons, and image-based vector assets in this directory.

## Recommended File Structure:

```text
public/icons/
├── favicon.ico             # Browser favicon
├── icon.svg                # Main site app icon / SVG favicon
├── apple-touch-icon.png    # iOS web clip icon
└── logos/                  # Brand & technology vector logos
    ├── petronas.svg
    ├── marketbangla.svg
    ├── asta.svg
    ├── react.svg
    ├── nextjs.svg
    ├── typescript.svg
    └── aws.svg
```

## How to use in Next.js:

```tsx
import Image from "next/image";

<Image 
  src="/icons/logos/petronas.svg" 
  alt="PETRONAS Logo" 
  width={24} 
  height={24} 
/>
```
