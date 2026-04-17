# Media Plan -- Bububox

## Seasonal Context
- **Today:** 2026-04-17
- **Active validity window:** Year-round (archiving services are not seasonal)
- **Season chosen:** N/A -- no seasonal imagery required. All existing photography is interior/industrial (archive rooms, workers, server rooms) with no seasonal dependency.

## Reference Lock
- **Reference site:** OH Architecture (oharchitecture.com.au)
- **Extraction:** output/oh-architecture/ (source.html, fullpage.png, computed-styles.json, colors.json, sections.json)
- **Approved mockup:** mockups/hero-preview-v3.png
- **Locked aesthetic:** Full-bleed immersive hero, massive uppercase typography with mixed bold/medium weight and tight letter-spacing, dark gradient overlay on photography, brutalist zero-radius sharp-edged design, confident architectural feel, generous whitespace between sections, warm documentary photography style
- **All prompts below inherit this aesthetic.**

---

## Gap Resolution

| # | Section | Gap | Type | Model | Prompt Summary |
|---|---------|-----|------|-------|----------------|
| E1 | About: Team | Tom Ballaman photo 317x372 -- too low for team grid | enhancement | topaz/image-upscale | 4x upscale (317 -> 1268px) |
| E2 | Final CTA | Hero bg image 1799x1200 -- needs 1920px+ for full-bleed | enhancement | topaz/image-upscale | 4x upscale (1799 -> 7196px, crop to 1920) |
| V1 | Hero | No video exists -- optional hero background video of archive operations | video | nano-banana-pro + kling-3.0 | Archive worker motion, branded boxes, warm documentary tone |
| -- | Security | SQS / IQNet certification logos | logo | DO NOT GENERATE | Use Zertifikate.svg icon or source from official SQS/IQNet sites |
| -- | References | 5 client logos (AFRY, Schulthess, AJB, Viseca, MME) | logo | DO NOT GENERATE | Strategy already adapted: text-based client strip |

---

## Generation Queue

### Uploads (local files to stage on kie.ai)

**U1 — Tom Ballaman photo (for Topaz upscale)**
```json
{
  "tool": "upload_file_url",
  "input": {
    "url": "https://bububox.ch/files/Mitarbeiter/Tom-Ballaman.png"
  },
  "notes": "Team photo, 317x372 PNG. Upload to kie.ai for Topaz enhancement.",
  "local_path": "assets/ci/images/Tom-Ballaman.png",
  "output_ref": "U1_url"
}
```

**U2 — Final CTA background image (for Topaz upscale)**
```json
{
  "tool": "upload_file_url",
  "input": {
    "url": "https://bububox.ch/files/Bububox/sichere-Archivierung-von-Archivalien-Dokumenten.jpeg"
  },
  "notes": "Archive boxes hero image, 1799x1200 JPEG. Upload to kie.ai for Topaz enhancement.",
  "local_path": "assets/ci/images/sichere-Archivierung-von-Archivalien-Dokumenten.jpeg",
  "output_ref": "U2_url"
}
```

**U3 — Hero reference image (for video generation)**
```json
{
  "tool": "upload_file_url",
  "input": {
    "url": "https://bububox.ch/files/Bububox/organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg"
  },
  "notes": "Worker carrying branded boxes, 4096x2732. Reference for hero video still generation.",
  "local_path": "assets/ci/images/organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg",
  "output_ref": "U3_url"
}
```

### Enhancement (topaz)

**E1 — Tom Ballaman team photo upscale**
```json
{
  "id": "E1",
  "model": "topaz/image-upscale",
  "input": {
    "image_url": "[U1_url]",
    "upscale_factor": "4"
  },
  "notes": "317x372 -> ~1268x1488. Will be cropped/resized to match other team photos (1440x1597 aspect). 4x is the max factor for images.",
  "output_path": "public/images/team/Tom-Ballaman-enhanced.png"
}
```

**E2 — Final CTA background upscale**
```json
{
  "id": "E2",
  "model": "topaz/image-upscale",
  "input": {
    "image_url": "[U2_url]",
    "upscale_factor": "4"
  },
  "notes": "1799x1200 -> ~7196x4800. Will be saved as WebP at 1920px wide for web use. 4x gives massive headroom.",
  "output_path": "public/images/hero/sichere-Archivierung-enhanced.jpeg"
}
```

### Images (nano-banana-pro)

**I1 — Hero video source frame (archive operations scene)**
```json
{
  "id": "I1",
  "model": "nano-banana-pro",
  "input": {
    "prompt": "Cinematic documentary photography of a professional archive warehouse interior matching OH Architecture's immersive full-bleed aesthetic. Worker in dark work clothing carrying branded cardboard archive boxes through a long aisle of floor-to-ceiling industrial shelving filled with identical brown archive boxes. Warm amber overhead lighting casting dramatic shadows between shelving rows, strong vanishing-point perspective down the aisle, concrete floor. Muted warm color palette with brown cardboard tones and neutral grays. The composition must work as a full-bleed hero background with a dark gradient overlay on the lower-left for text readability. Editorial documentary photography, eye-level perspective slightly off-center, 8K resolution, natural warm lighting, shallow depth of field with background shelving gently blurred, cinematic film grain",
    "image_input": ["[U3_url]"],
    "aspect_ratio": "16:9",
    "resolution": "4K",
    "output_format": "png"
  },
  "notes": "Source frame for hero video V1. Uses existing hero photo as style/mood reference. The generated still anchors the video's look. Must feel like real documentary photography -- warm, professional, not AI-generated looking.",
  "output_path": "public/images/hero/hero-video-frame.png"
}
```

### Videos (kling-3.0)

**V1 — Hero background micro-motion loop**
```json
{
  "id": "V1",
  "model": "kling-3.0/video",
  "input": {
    "prompt": "Static camera, no camera movement. Very subtle ambient movement only. Worker walks slowly forward carrying boxes, gentle natural light shifts across shelving surfaces, faint dust particles floating in warm overhead light beams, slight motion blur on worker's steps, archive boxes remain perfectly still on shelves, continuous seamless motion, documentary film quality",
    "image_urls": ["[I1_output_url]"],
    "duration": "10",
    "mode": "pro",
    "aspect_ratio": "16:9",
    "multi_shots": false,
    "sound": false
  },
  "notes": "Hero background video. Static camera with subtle ambient motion only. 10s loop. Muted autoplay in hero section. Background mode: solid -- will sit on #F5F5F5 section bg with dark overlay. Optional asset -- hero works without it using Layout A with static image.",
  "background_mode": "solid",
  "output_path": "public/videos/hero-loop.mp4"
}
```

---

## FFmpeg Post-Production

| Operation | Input | Output | Command |
|-----------|-------|--------|---------|
| Extract poster | V1 hero video | hero-poster.jpg | `ffmpeg -i public/videos/hero-loop.mp4 -vframes 1 -q:v 2 public/videos/hero-poster.jpg` |
| Compress hero video for web | V1 hero video | hero-loop-web.mp4 | `ffmpeg -y -i public/videos/hero-loop.mp4 -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart -an -vf "scale=1920:-2" public/videos/hero-loop-web.mp4` |
| Resize Tom Ballaman | E1 enhanced output | team photo final | `ffmpeg -i public/images/team/Tom-Ballaman-enhanced.png -vf "scale=1440:-2" public/images/team/Tom-Ballaman-final.png` |
| Convert CTA bg to WebP | E2 enhanced output | CTA bg final | `ffmpeg -i public/images/hero/sichere-Archivierung-enhanced.jpeg -vf "scale=1920:-2" -q:v 80 public/images/hero/sichere-Archivierung-1920.webp` |

---

## Layout Adaptations (where generation is not possible)

| Section | Gap | Adaptation |
|---------|-----|------------|
| References | No client logos available (AFRY, Schulthess, AJB, Viseca, MME) | Text-based client strip: company name in maaxbold + industry tag in maaxmedium. Styled as horizontal row with vertical dividers. No logo images. |
| Security: Certifications | No official SQS/IQNet logos | Use existing Zertifikate.svg icon for all certification badges. Display certification names as text with icon accent. |
| Services: Digitization | No digitization process photos | Use existing Digitalisierung-Scanning-Archivgut.svg icon as visual anchor. Service card is icon + text format, consistent with other service cards. |
| Services: Consulting | No consulting/meeting photos | Use existing Beratung-durch-Mitarbeitende.svg icon as visual anchor. Same icon + text card format. |

---

## Task Tracker

| ID | Type | Model | Status | Output URL | Local Path |
|----|------|-------|--------|-----------|------------|
| U1 | upload | upload_file_url | planned | -- | assets/ci/images/Tom-Ballaman.png |
| U2 | upload | upload_file_url | planned | -- | assets/ci/images/sichere-Archivierung-von-Archivalien-Dokumenten.jpeg |
| U3 | upload | upload_file_url | planned | -- | assets/ci/images/organisierte-strukturierte-Archivierung-von-Dokumenten.jpeg |
| E1 | enhancement | topaz/image-upscale | planned | -- | public/images/team/Tom-Ballaman-enhanced.png |
| E2 | enhancement | topaz/image-upscale | planned | -- | public/images/hero/sichere-Archivierung-enhanced.jpeg |
| I1 | still image | nano-banana-pro | planned | -- | public/images/hero/hero-video-frame.png |
| V1 | video | kling-3.0/video | planned | -- | public/videos/hero-loop.mp4 |

**Total tasks:** 3 uploads + 2 enhancements + 1 image generation + 1 video generation = **7 tasks**
**Estimated credits:** ~15-20 credits (enhancements are cheap, video is the main cost)
