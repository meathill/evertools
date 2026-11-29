import type { LocaleContent } from "./types";

export const enMessages: LocaleContent = {
  metadata: {
    defaultTitle: "Free Online Image, PDF & Developer Tools",
    siteDescription:
      "Meathill Studio Tools offers online tools that run directly in your browser. Local processing, no uploads, free to use.",
    siteTitle: "Meathill Studio Tools",
  },
  header: {
    languageSwitcherLabel: "Language",
    menuLabel: "Menu",
    nav: {
      home: "Home",
    },
    tagline: "Practical online tools",
    theme: {
      dark: "Dark",
      light: "Light",
      system: "System",
    },
  },
  footer: {
    description:
      "Online tools that run directly in your browser. No install, no sign-up.",
    toolsTitle: "Available tools",
  },
  home: {
    metadata: {
      description:
        "Meathill Studio Tools offers free online tools right in the browser: image conversion and resizing, PDF text editing, plus JSON, Markdown and other developer tools with local processing.",
      keywords: [
        "online tools",
        "image converter",
        "resize image",
        "pdf text editor",
        "developer tools",
      ],
      title: "Meathill Studio Tools | Free Online Image, PDF & Developer Tools",
    },
    structuredData: {
      toolListName: "Meathill Studio Tools list",
    },
    hero: {
      badges: {
        scalable: "Local processing",
        seo: "No install",
        stack: "Free to use",
      },
      description:
        "Online tools that run directly in your browser. No software to install, no files to upload — just open and use.",
      secondaryCta: "Browse tools",
      title: "Online tools, open and use.",
    },
    strategy: {
      description:
        "Focused on solving frequent, small-scale problems with minimal steps and no over-engineering.",
      indexedPagesDescription:
        "Select a file, adjust settings, preview results — all on one page.",
      indexedPagesTitle: "Start immediately",
      lightweightExpansionDescription:
        "Preview the output before deciding to download.",
      lightweightExpansionTitle: "Preview then download",
      localProcessingDescription:
        "Files are processed entirely in the browser, which is faster and better for privacy.",
      localProcessingTitle: "Local processing",
      title: "Why use it",
    },
    tools: {
      description: "Tools currently available for direct use.",
      title: "Available tools",
    },
  },
  relatedTools: {
    title: "Related tools",
  },
  imageConverter: {
    metadata: {
      description:
        "Convert PNG, JPG and WebP images online and resize them in the browser. Files stay local, so it is ideal for quick format switches, resizing and exports.",
      keywords: [
        "image converter",
        "resize image online",
        "png to jpg",
        "webp to png",
        "webp to jpg",
        "bmp to jpg",
        "avif to webp",
        "browser image compression",
      ],
      title: "Image Format and Size Converter",
    },
    hero: {
      badges: {
        category: "Image tool",
        localProcessing: "Browser-side processing",
        singleImage: "Batch conversion",
      },
      description:
        "Convert iPhone HEIC photos to JPG, PNG or WebP, bring in AVIF, GIF and BMP, switch between PNG, JPG and WebP, and resize images directly in the browser without uploading files to a server.",
      title: "Image Format and Size Converter",
    },
    scenarios: {
      description:
        "If you just need a quick format change, resize or export, this tool keeps it simple.",
      privacy:
        "You care about privacy and do not want to upload files to a third-party service.",
      ratio:
        "You want to keep aspect ratio without calculating width and height manually.",
      title: "Good for tasks like these",
      transform:
        "You want to turn PNG into JPG or WebP, or shrink a large image to a web-friendly size.",
    },
    tool: {
      category: "Image tool",
      description:
        "Convert iPhone HEIC/HEIF photos to JPG, PNG or WebP, bring in AVIF, GIF and BMP, switch between PNG, JPG and WebP, and resize images online. Everything runs in your browser without uploads, which works well for quick compression, resizing and format changes.",
      faq: [
        {
          answer:
            "No. Image processing happens entirely in your browser and files are never sent to the server.",
          question: "Will my image be uploaded?",
        },
        {
          answer:
            "You can import PNG, JPG/JPEG, WebP, AVIF, GIF, BMP and HEIC/HEIF (iPhone photos), and export PNG, JPG/JPEG or WebP. Animated sources such as GIF keep only their first frame.",
          question: "Which image formats are supported?",
        },
        {
          answer:
            "Yes. Just upload the .heic/.heif file — your browser decodes it locally and converts it to JPG, PNG or WebP, with no upload.",
          question: "Can I convert iPhone HEIC photos?",
        },
        {
          answer:
            "JPEG does not support transparency. If the source image has transparent pixels, the exported JPEG will use a white background.",
          question: "What happens to transparent backgrounds in JPEG?",
        },
      ],
      features: [
        "Convert iPhone HEIC/HEIF photos to JPG, PNG or WebP",
        "Drop in AVIF, GIF and BMP files and convert them to a universally supported format",
        "Convert between PNG, JPG and WebP",
        "Set custom width and height with optional aspect ratio lock",
        "Adjust JPEG and WebP quality",
        "Preview and download the output image directly",
        "Local processing with no uploads",
      ],
      keywords: [
        "image converter",
        "resize image online",
        "png to jpg",
        "webp to png",
        "compress image browser",
        "heic to jpg",
        "heic to png",
        "convert heic",
        "iphone photo converter",
      ],
      name: "Image Format & Size Converter — HEIC Supported",
      steps: [
        "Upload a PNG, JPG, WebP, AVIF, GIF, BMP or HEIC image.",
        "Choose the output format and enter target dimensions if needed.",
        "Optionally lock aspect ratio and adjust compression quality.",
        "Generate the result, preview it and download the converted image.",
      ],
      summary:
        "Convert HEIC and other photos to JPG/PNG/WebP, resize dimensions and tune quality entirely in the browser.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription:
        "A few limitations and notes worth knowing before you use the tool.",
      privacyItems: [
        "Images are never uploaded. All conversion happens in your browser.",
        "JPEG does not support transparency, so transparent areas will be filled with white.",
        "Animated sources such as GIF keep only their first frame; SVG and animated export are not supported.",
      ],
      privacyTitle: "Notes and limitations",
      stepsDescription: "Follow these steps to convert your image.",
      stepsTitle: "How to use it",
      supportDescription:
        "PNG, JPG/JPEG, WebP, AVIF, GIF, BMP and HEIC/HEIF can be imported; PNG, JPG/JPEG and WebP are available for export (the rest are input only).",
      supportTitle: "Supported formats",
    },
    client: {
      badges: {
        localProcessing: "Browser-side processing",
        stale: "Settings changed",
        staleCount: "{count} need regeneration",
        stalePreview: "Regenerate needed",
        supportedFormats: "Supports {formats}",
      },
      batch: {
        downloadAria: "Download {name}",
        overCapRejected:
          "You can process up to {max} images at once; {rejected} were skipped.",
        partiallyRejected:
          "Added {accepted} images; {rejected} were skipped (unsupported format).",
        progressLabel: "Converting {done} of {total}",
        removeAria: "Remove {name}",
        animatedNote: "GIF: first frame only",
        statusConverting: "Converting",
        statusDone: "Done",
        statusError: "Failed",
        statusPending: "Pending",
        zipEmpty: "No converted images yet to download as a ZIP.",
      },
      upload: {
        addMore: "Add more",
        chooseImage: "Choose image",
        clear: "Clear",
        clearAll: "Clear all",
        decoding: "Decoding HEIC photo…",
        description:
          "Drag images into the area below, or click the button to choose one or more files. Everything runs locally and is never uploaded.",
        emptyDescription:
          "Supports PNG, JPG/JPEG, WebP, AVIF, GIF, BMP and HEIC (iPhone photos). You can resize the image, switch output format and adjust quality.",
        emptyTitle: "Drop an image to begin",
        pendingResult: "Adjust settings and generate a result",
        reselect: "Choose another",
        resultLabel: "Result",
        selectedCount: "{count} images selected",
        sourceLabel: "Source",
        title: "Upload image",
      },
      settings: {
        cropAnchorAria: "{vertical} {horizontal}",
        cropAnchorDescription:
          "Choose which area of the image to keep; the overflow is cropped away.",
        cropAnchorTitle: "Crop position",
        cropHorizontal: {
          center: "Center",
          left: "Left",
          right: "Right",
        },
        cropVertical: {
          bottom: "Bottom",
          middle: "Middle",
          top: "Top",
        },
        description:
          "Choose the output format first, then decide whether to change width and height. JPEG and WebP also support quality control.",
        download: "Download image",
        downloadAll: "Download all as ZIP",
        generate: "Generate result",
        generateAll: "Generate all",
        height: "Height (px)",
        heightPlaceholder: "e.g. 800",
        modeCrop: "Crop to fill",
        modeLock: "Lock ratio",
        modeStretch: "Free stretch",
        preset: "Size presets",
        presetCustom: "Custom size",
        presetGroups: {
          appStore: "App store screenshots",
          screen: "Common screens",
          social: "Social media",
        },
        presetNames: {
          fourK: "4K UHD",
          fullHd: "Full HD 1080p",
          googlePlayFeature: "Google Play feature graphic",
          googlePlayPhone: "Google Play phone screenshot",
          hd: "HD 720p",
          instagramSquare: "Instagram square",
          ipadProTwelvePointNine: "iPad Pro 12.9-inch",
          iphoneFivePointFive: "iPhone 5.5-inch",
          iphoneSixPointFive: "iPhone 6.5-inch",
          iphoneSixPointNine: "iPhone 6.9-inch",
          ogImage: "OG image",
          qhd: "2K QHD",
          svga: "SVGA",
          twitterCard: "X/Twitter card",
          wechatCover: "WeChat official account cover",
          xiaohongshuPortrait: "Xiaohongshu portrait",
          youtubeCover: "YouTube thumbnail",
        },
        quality: "Output quality",
        qualityAria: "Output quality",
        qualityDescription:
          "Higher quality usually means a larger file. Starting around 82 is a practical default.",
        backgroundColor: "Background color",
        backgroundColorAria: "Background color",
        backgroundColorDescription:
          "JPEG has no transparency; transparent areas are filled with this color. Defaults to white.",
        regenerate: "Regenerate result",
        resizeModeDescription:
          "Lock ratio keeps the image undistorted; free stretch changes width and height independently; crop to fill scales by the larger ratio and crops the excess.",
        resizeModeTitle: "Resize mode",
        targetFormat: "Output format",
        title: "Conversion settings",
        width: "Width (px)",
        widthPlaceholder: "e.g. 1200",
      },
      preview: {
        alt: "{label} preview",
        emptyDescription:
          "The generated image will appear here so you can preview and download it directly.",
      },
      errors: {
        blobFailed:
          "The browser did not generate an output image. Please try again.",
        canvasUnsupported:
          "This browser does not support Canvas, so image conversion is not available.",
        convertFailed: "Conversion failed. Please try again later.",
        imageBroken:
          "The image could not be read. Please make sure the file is not corrupted.",
        invalidDimensions: "Width and height must be integers greater than 0.",
        readFailed: "Failed to read the image. Please try another file.",
        unsupportedFormat:
          "This format is not supported yet. Please upload a {formats} image.",
        unsupportedOutput: "This browser cannot export {format} right now.",
        uploadFirst: "Please upload an image first.",
      },
    },
    formats: {
      jpg: {
        description: "Lossy, good for photos; transparent areas become white",
        label: "JPG",
      },
      png: {
        description: "Lossless, good for screenshots, icons and transparency",
        label: "PNG",
      },
      webp: {
        description: "Higher compression, good for web images",
        label: "WebP",
      },
    },
    conversions: {
      badge: "{from} → {to}",
      description:
        "Convert {from} to {to} online — free, unlimited and right in your browser. No upload, no signup; your images never leave your device.",
      faq: {
        base: [
          {
            answer:
              "No. Your {from} files never leave your device — reading, decoding and exporting all happen in the browser, and nothing is stored on a server.",
            question: "Are my {from} images uploaded to a server?",
          },
          {
            answer:
              "It is completely free and needs no account. Drop in as many {from} files as you like, convert them to {to} in one batch, and download everything as a ZIP.",
            question: "Is {from} to {to} free? Is there a file limit?",
          },
        ],
        notes: {
          alphaLoss: {
            answer:
              "{to} has no alpha channel, so transparent areas are filled with white. Pick PNG or WebP as the output format if you need to keep transparency.",
            question: "What happens to transparency when {from} becomes {to}?",
          },
          animationLoss: {
            answer:
              "Only the first frame survives. {to} is a still image format, so the remaining frames of an animated {from} are dropped — use a video or GIF tool if you need the motion.",
            question: "Does an animated {from} stay animated as {to}?",
          },
          heicDecode: {
            answer:
              "No. Your .heic/.heif photos are decoded by WebAssembly inside the browser, so this works on Windows and Android too — you do not need a Mac to export them first.",
            question: "Do I need a plugin or codec pack to open HEIC?",
          },
          losslessOutput: {
            answer:
              "No. {to} is lossless, so the picture is not re-compressed — that is also why there is no quality slider here. This step only changes the container.",
            question: "Does converting to {to} compress the image again?",
          },
          qualityControl: {
            answer:
              "Yes. {to} lets you set the compression quality; the default of 82 balances size and detail well. Photos usually survive 70, and anything above 90 keeps fine detail.",
            question: "Can I control the {to} compression quality?",
          },
          sizeGain: {
            answer:
              "Usually much smaller. {from} does not compress with loss, so the same picture saved as {to} often ends up a fraction of the size — far easier to upload or send.",
            question: "Will the file get smaller after {from} to {to}?",
          },
          upconvert: {
            answer:
              "No. Detail that {from} already discarded does not come back by saving it as lossless {to}, and the file usually gets bigger. The point is that further edits will not degrade it any more.",
            question: "Does converting to {to} improve the {from} quality?",
          },
        },
      },
      features: [
        "Drop in a single {from} file, or select many and convert them to {to} in one batch",
        "Resize while you convert: lock the aspect ratio, stretch freely, or crop to fill",
        "Preview and download results one by one, or grab them all as a ZIP",
        "No upload, no signup, no watermark — convert as many files as you want",
      ],
      keywords: [
        "{from} to {to}",
        "convert {from} to {to}",
        "{from} to {to} converter",
        "{from} to {to} online",
        "{from} to {to} without upload",
      ],
      notes: {
        alphaLoss:
          "Transparent areas of your {from} become white — {to} has no alpha channel",
        animationLoss:
          "An animated {from} keeps only its first frame; {to} is a still format",
        heicDecode:
          "HEIC is decoded locally via WebAssembly, so it works on Windows and Android too",
        losslessOutput:
          "{to} is lossless, so nothing is re-compressed and there is no quality setting",
        qualityControl:
          "{to} gives you a quality slider to trade file size against detail",
        sizeGain:
          "{from} is not lossy-compressed, so the {to} version is usually far smaller",
        upconvert:
          "{to} cannot recover detail {from} already threw away, and the file usually grows",
      },
      privacyItems: [
        "Your {from} images are never uploaded — every conversion runs in your browser.",
        "Close the tab and nothing is left behind: we store no images and keep no history.",
        "There is no file limit, and we never watermark the {to} results.",
      ],
      relatedTitle: "Popular conversions",
      scenariosDescription:
        "A few things worth knowing before you convert {from} to {to}.",
      scenariosTitle: "About {from} to {to}",
      sourceNotes: {
        avif: "AVIF compresses beautifully, but Photoshop, older Windows builds and many upload forms still reject it",
        bmp: "BMP barely compresses at all, so a single image can run to tens of megabytes",
        gif: "GIF is limited to 256 colours, which makes photos band and posterise badly",
        heic: "HEIC is the iPhone default, and Windows, Android and most websites simply cannot open it",
        jpg: "JPG loses a little more quality every time you re-save it, and it has no transparency",
        png: "PNG is lossless but heavy, and shipping PNGs straight to the web slows pages down",
        webp: "WebP files are small, but older software still greets them with 'cannot open this file'",
      },
      steps: [
        "Drop your {from} images into the upload area, or click to pick files — several at once is fine.",
        "The output format is already set to {to}; adjust the width and height or pick a size preset if you need to.",
        "Hit Generate — the conversion runs on your own device.",
        "Check the preview, then download the {to} images, or grab them all as a ZIP.",
      ],
      summary:
        "Convert {from} images to {to} locally in the browser, resizing and tuning quality along the way.",
      targetNotes: {
        jpg: "JPG is the safest bet anywhere — every device, app and upload form accepts it, and photos stay small",
        png: "PNG is lossless and keeps transparency, ideal for screenshots, icons and artwork you will edit again",
        webp: "WebP gives you the smallest file at the same visual quality, which is why the web runs on it",
      },
      title: "{from} to {to} Converter",
    },
  },
  imageCropper: {
    metadata: {
      description:
        "Crop images online with a free-form selection: drag to crop PNG, JPG, WebP, AVIF, GIF, BMP and HEIC precisely, with common presets like 1:1 and 16:9. Everything runs locally in your browser — no uploads.",
      keywords: [
        "crop image online",
        "image cropper",
        "free crop tool",
        "crop photo",
        "16:9 crop",
        "crop png jpg webp",
      ],
      title: "Online Image Cropper",
    },
    hero: {
      badges: {
        category: "Image tool",
        freeCrop: "Free-form cropping",
        localProcessing: "Browser-side processing",
      },
      description:
        "Upload an image and drag a selection right on top of it to crop any area, or lock a common aspect ratio like 1:1, 4:3 or 16:9 with one click. Supports PNG, JPG, WebP, AVIF, GIF, BMP and iPhone HEIC photos, all processed locally in your browser with no server uploads.",
      title: "Online Image Cropper",
    },
    scenarios: {
      cover:
        "You want to crop an image to a fixed ratio for an avatar or cover and do not want to calculate pixels by hand.",
      description:
        "Good for quickly trimming excess areas and exporting at a fixed ratio — not for complex photo editing.",
      precise:
        "A screenshot contains extra content and you need to precisely select the area to keep.",
      privacy:
        "You care about privacy and do not want to upload images to a third-party service.",
      title: "Good for tasks like these",
    },
    tool: {
      category: "Image tool",
      description:
        "Crop images online with a free-form selection: drag directly on the image for precise cropping, use presets like 1:1, 4:3 and 16:9, and export as PNG, JPG or WebP. Everything runs in your browser with no uploads.",
      faq: [
        {
          answer:
            "No. All processing happens in your browser and files are never sent to the server.",
          question: "Will my image be uploaded to a server?",
        },
        {
          answer:
            "PNG, JPG/JPEG, WebP, AVIF, GIF, BMP and HEIC/HEIF (iPhone photos) can be imported; PNG, JPG and WebP are available for export.",
          question: "Which image formats are supported?",
        },
        {
          answer:
            "Pick an aspect ratio preset (such as 1:1 or 16:9) and the selection locks to that ratio, so dragging the handles never distorts it. Choose Free to resize the selection however you like.",
          question: "How do I crop to a fixed aspect ratio?",
        },
        {
          answer:
            "JPEG does not support transparency. If the source image has a transparent background, it will be filled with white when exported as JPG.",
          question: "What happens to transparent backgrounds exported as JPG?",
        },
      ],
      features: [
        "Drag a selection directly on the image to crop any area",
        "Aspect ratio presets: 1:1, 4:3, 3:2, 16:9 and 9:16",
        "Live readout of the selection size in original-image pixels",
        "Export as PNG, JPG or WebP with adjustable quality",
        "Accepts iPhone HEIC/HEIF photos as input",
        "Local processing with no uploads",
      ],
      keywords: [
        "crop image online",
        "image cropper",
        "free crop tool",
        "crop photo",
        "16:9 crop",
        "1:1 crop",
        "avatar crop",
        "crop screenshot",
        "image crop tool",
      ],
      name: "Image Cropper (Free-Form Selection)",
      steps: [
        "Upload a PNG, JPG, WebP, AVIF, GIF, BMP or HEIC image.",
        "Drag a selection on the image, or pick an aspect ratio preset.",
        "Choose the export format and adjust quality if needed.",
        "Generate the result, preview it and download the cropped image.",
      ],
      summary:
        "Crop images with a drag-to-select box right in your browser, with common aspect ratio presets and PNG/JPG/WebP export.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription: "A few notes worth knowing before you use the tool.",
      privacyItems: [
        "Images are never uploaded. All cropping happens in your browser.",
        "The export size equals the selection size in original-image pixels, with no extra scaling.",
        "JPEG does not support transparency, so transparent areas will be filled with white.",
      ],
      privacyTitle: "Notes",
      stepsDescription: "Follow these steps to crop your image.",
      stepsTitle: "How to use it",
      supportDescription:
        "PNG, JPG/JPEG, WebP, AVIF, GIF, BMP and HEIC/HEIF can be imported; PNG, JPG/JPEG and WebP are available for export (the rest are input only).",
      supportTitle: "Supported formats",
    },
    client: {
      badges: {
        localProcessing: "Browser-side processing",
        supportedFormats: "Supports {formats}",
      },
      upload: {
        chooseImage: "Choose image",
        clear: "Clear",
        decoding: "Decoding HEIC photo…",
        description:
          "Drag an image into the area below, or click the button to choose one. Everything runs locally and is never uploaded.",
        emptyDescription:
          "Supports PNG, JPG/JPEG, WebP, AVIF, GIF, BMP and HEIC (iPhone photos). After uploading, drag a selection right on the image to crop.",
        emptyTitle: "Drop an image to start cropping",
        reselect: "Choose another",
        sourceLabel: "Source",
        title: "Upload and crop",
      },
      crop: {
        aspects: {
          fourThree: "4:3",
          free: "Free",
          nineSixteen: "9:16",
          sixteenNine: "16:9",
          square: "1:1",
          threeTwo: "3:2",
        },
        aspectTitle: "Aspect ratio",
        height: "Height",
        keyboardHint: "Arrow keys 1px · Ctrl + Arrow keys 10px",
        originalLabel: "Original {width} x {height} px",
        selectionLabel: "Selection {width} x {height} px",
        selectionTitle: "Selection Size",
        width: "Width",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
        zoomReset: "Fit",
      },
      settings: {
        description:
          "Adjust the selection on the left first, then choose the export format. JPEG and WebP also support quality control.",
        download: "Download image",
        generate: "Generate result",
        pendingResult: "Adjust the selection, then generate a result",
        quality: "Output quality",
        qualityAria: "Output quality",
        qualityDescription:
          "Higher quality usually means a larger file. Starting around 82 is a practical default.",
        backgroundColor: "Background color",
        backgroundColorAria: "Background color",
        backgroundColorDescription:
          "JPEG has no transparency; transparent areas are filled with this color. Defaults to white.",
        regenerate: "Regenerate result",
        resultLabel: "Result",
        targetFormat: "Export format",
        title: "Export settings",
      },
      preview: {
        alt: "{label} preview",
        emptyDescription:
          "The cropped image will appear here so you can preview and download it directly.",
      },
      errors: {
        blobFailed:
          "The browser did not generate an output image. Please try again.",
        canvasUnsupported:
          "This browser does not support Canvas, so image cropping is not available.",
        cropFailed: "Cropping failed. Please try again later.",
        imageBroken:
          "The image could not be read. Please make sure the file is not corrupted.",
        invalidSelection:
          "Please drag a valid crop selection on the image first.",
        readFailed: "Failed to read the image. Please try another file.",
        unsupportedFormat:
          "This format is not supported yet. Please upload a {formats} image.",
        unsupportedOutput: "This browser cannot export {format} right now.",
        uploadFirst: "Please upload an image first.",
      },
    },
    formats: {
      jpg: {
        description: "Lossy, good for photos; transparent areas become white",
        label: "JPG",
      },
      png: {
        description: "Lossless, good for screenshots, icons and transparency",
        label: "PNG",
      },
      webp: {
        description: "Higher compression, good for web images",
        label: "WebP",
      },
    },
  },
  pdfTextEditor: {
    metadata: {
      description:
        "Edit existing text in a PDF online. Everything runs locally in your browser, your file is never uploaded, and you can download the result immediately.",
      keywords: [
        "free online pdf text editor",
        "edit pdf online",
        "pdf text editor",
        "modify pdf text",
        "online pdf editor",
        "browser pdf editor",
        "no upload pdf editor",
      ],
      title: "Online PDF Text Editor",
    },
    hero: {
      badges: {
        beta: "Beta",
        category: "Document tool",
        localProcessing: "Browser-side processing",
      },
      description:
        "Upload a PDF, click existing text on the page to edit it, then download the result. Everything happens in your browser, so the file never leaves your device.",
      title: "Edit existing PDF text right in your browser",
    },
    scenarios: {
      description:
        "Best for quick fixes to existing PDF text such as names, dates and addresses.",
      edit: "You want to change a small amount of text without buying a desktop PDF editor.",
      fontReuse:
        "You want to keep the original PDF look and only minimally change fonts after editing.",
      privacy:
        "Your PDF contains sensitive information you do not want to upload to a third-party service.",
      title: "Good for tasks like these",
    },
    tool: {
      category: "Document tool",
      description:
        "Edit existing PDF text online. The whole process happens in your browser without uploading the file, and you can download the result right after editing.",
      faq: [
        {
          answer:
            "No. The PDF is parsed, edited and exported entirely in your browser. Nothing is sent to a server.",
          question: "Will my PDF be uploaded?",
        },
        {
          answer:
            "The editor reuses the embedded PDF font when possible. If your new characters are missing from the embedded font, it falls back to Noto Sans SC automatically, and you can also upload a font of your own.",
          question: "Will fonts break after editing?",
        },
        {
          answer:
            "Not yet. Scanned PDFs do not have an editable text layer, so the tool detects them and asks for a text-based PDF instead.",
          question: "Can I edit scanned (image-only) PDFs?",
        },
        {
          answer:
            "Not yet. V1 only supports replacing existing text. Adding new text boxes, editing images and splitting pages will come in later versions.",
          question: "Can I add new text boxes to the PDF?",
        },
      ],
      features: [
        "Detects existing text blocks with their position, size and font",
        "Click any text block to edit in place",
        "Reuses embedded fonts when possible and falls back to Noto Sans SC for CJK",
        "Supports uploading your own TTF/OTF font as a fallback",
        "Runs entirely in the browser without uploading the file",
      ],
      keywords: [
        "edit pdf online",
        "pdf text editor",
        "modify pdf text",
        "online pdf editor",
        "browser pdf editor",
        "no upload pdf editor",
      ],
      name: "Online PDF Text Editor",
      steps: [
        "Upload a PDF that has a real text layer.",
        "Click any text in the preview to enter edit mode.",
        "If CJK characters are detected, wait for the Noto Sans SC fallback font to load.",
        "Review changes and download the edited PDF.",
      ],
      summary:
        "Replace text inside a PDF in the browser while keeping the original font look as much as possible.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      limitsDescription: "V1 intentionally leaves the following out of scope.",
      limitsItems: [
        "Scanned (image-only) PDFs without a text layer are detected and skipped.",
        "Adding new text boxes, editing images, reordering or deleting pages will arrive in later versions.",
        "Password-protected PDFs are not unlocked here — remove the password first with our PDF password remover.",
        "Color text is exported in black for now. A manual color picker is planned.",
      ],
      limitsTitle: "Known limitations",
      stepsDescription: "Follow these steps to edit your PDF.",
      stepsTitle: "How to use it",
      supportDescription:
        "The tool detects editable text layers and lets you edit them in place.",
      supportTitle: "What the tool can do",
    },
    client: {
      badges: {
        beta: "Beta",
        localProcessing: "Browser-side processing",
        scannedDetected: "Scanned PDF detected",
        supportedFormats: "PDF",
      },
      upload: {
        choosePdf: "Choose PDF",
        clear: "Clear",
        description:
          "Drag a PDF into the area below or click the button to choose one. The file never leaves your browser.",
        emptyDescription:
          "Supports PDFs with a real text layer. Try a small file first.",
        emptyTitle: "Drop a PDF to begin editing",
        maxSizeHint: "Maximum file size is {size}.",
        pageCountLabel: "{count} pages",
        reselect: "Choose another",
        title: "Upload PDF",
      },
      scanned: {
        description:
          "This PDF does not have an editable text layer (likely a scan or image). Please OCR it first or pick a native text PDF.",
        title: "Scanned PDFs are not supported yet",
      },
      viewer: {
        nextPage: "Next page",
        pageOf: "Page {current} / {total}",
        prevPage: "Previous page",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
      },
      editor: {
        activeBlockTitle: "Active text block",
        clickToEditHint:
          "Click text on the page to edit it. Press Esc or Enter to exit edit mode.",
        description: "Edited blocks have a yellow background.",
        editedCount: "{count} edited blocks",
        escToExit: "Press Esc or click elsewhere to leave edit mode.",
        overflowWarning:
          "Text exceeds the original area. Font size will shrink automatically on export.",
        resetBlock: "Discard this edit",
        title: "Edit text",
      },
      fonts: {
        acceptedFontTypes: "TTF or OTF font files supported.",
        cjkFailed:
          "Failed to load Noto Sans SC. Check your network or upload a font.",
        cjkIdle: "No CJK fallback font loaded yet",
        cjkLoading: "Loading Noto Sans SC",
        cjkReady: "Noto Sans SC is ready",
        description:
          "Prefer the embedded PDF font; auto-load Noto Sans SC for CJK; fall back to your uploaded font when characters are missing.",
        removeUserFont: "Remove",
        title: "Font strategy",
        uploadFontButton: "Upload font",
        userFontLoaded: "Font loaded: {name}",
      },
      export: {
        button: "Download PDF",
        buttonEdited: "Download edited PDF",
        cleanHint: "No edits yet. The download will return the original file.",
        description:
          "Click the button to download the edited PDF when everything looks right.",
        editedHint: "Will export the PDF with {count} edits applied.",
        exporting: "Exporting",
        missingGlyphChars: "Missing characters: {chars}",
        title: "Download",
      },
      errors: {
        cjkFontLoadFailed:
          "Failed to download Noto Sans SC. Please check your network or upload a font.",
        encryptedNotSupported:
          "This PDF is password-protected and cannot be edited directly. Remove the password first, then come back.",
        encryptedNotSupportedCta: "Open the PDF password remover",
        exportFailed: "Export failed. Please try again later.",
        fileTooLarge: "File is too large. Maximum is {size}.",
        fontEmbedFailed:
          "Failed to embed the font. The fallback font was used instead.",
        fontMissingGlyph:
          "Some edits contained characters the original font does not support. The fallback font was used or the change was skipped.",
        loadFailed:
          "Failed to parse the PDF. Please confirm the file is intact.",
        loadFailedDetail: "Failed to parse the PDF: {detail}",
        scannedNotSupported: "Scanned PDFs are not supported yet.",
        unsupportedFont:
          "The font file is invalid. Only TTF or OTF is supported.",
        unsupportedFormat:
          "This file type is not supported. Please upload a PDF.",
        workerFailed:
          "The PDF worker failed to start. Please refresh the page and try again.",
      },
    },
  },
  pdfPasswordRemover: {
    metadata: {
      description:
        "Upload a password-protected PDF, enter the password, and download a decrypted PDF with identical content. Everything runs locally in your browser, and your file is never uploaded to a server.",
      keywords: [
        "pdf password remover",
        "remove password from pdf",
        "unlock encrypted pdf",
        "remove pdf password",
        "unlock pdf online",
        "decrypt pdf",
      ],
      title: "PDF Password Remover Online",
    },
    hero: {
      badges: {
        category: "Document tools",
        localProcessing: "Processed in your browser",
        noUpload: "Files never leave your device",
      },
      description:
        "Upload a password-protected PDF, enter the password you know, and get a new file with the password removed and the content unchanged. Decryption happens entirely in your browser, so your file never leaves your device.",
      title: "Remove PDF Password Online",
    },
    scenarios: {
      description:
        "Perfect when you already have the password and just want to stop typing it every time you open the file.",
      knownPassword:
        "You know the PDF password but don't want to re-enter it every time you open the file.",
      permission:
        "The PDF has printing, copying, or editing restrictions you want to lift.",
      privacy:
        "The PDF contains sensitive information like contracts or bills, and you'd rather not upload it to a third-party server to decrypt.",
      title: "Great for these situations",
    },
    tool: {
      category: "Document tools",
      description:
        "Upload a password-protected PDF, enter the password, and download a decrypted PDF with identical content. Everything runs locally in your browser and your file is never uploaded to a server.",
      faq: [
        {
          answer:
            "No. Your PDF is decrypted and exported entirely in your browser and is never sent to any server.",
          question: "Will my PDF be uploaded to a server?",
        },
        {
          answer:
            "No. This tool doesn't brute-force passwords. You need to know the correct password to decrypt the file. PDFs whose password you've forgotten can't be unlocked.",
          question: "Can you crack a password I've forgotten?",
        },
        {
          answer:
            "Yes. If the PDF only has printing, copying, or editing restrictions (an owner password), those restrictions are removed automatically without entering any password.",
          question: "Can it handle PDFs with only print/copy restrictions?",
        },
        {
          answer:
            "It stays identical. Decryption only removes the encryption. The page content, text, images, and layout are all preserved exactly.",
          question: "Will the content change after decryption?",
        },
      ],
      features: [
        "Remove a PDF's open password by entering the correct password",
        "Automatically lift print, copy, and edit restrictions when that's all that's set",
        "Content and layout stay identical to the original file",
        "The decryption engine loads on demand only the first time you use it",
        "Everything is processed locally in your browser and files never leave your device",
      ],
      keywords: [
        "pdf password remover",
        "remove password from pdf",
        "unlock encrypted pdf",
        "remove pdf password",
        "unlock pdf online",
        "decrypt pdf",
      ],
      name: "PDF Password Remover Online",
      steps: [
        "Upload a password-protected PDF.",
        "If prompted for a password, enter the correct one you know.",
        "Wait for your browser to finish decrypting locally.",
        "Click download to save the password-free PDF.",
      ],
      summary:
        "Remove PDF passwords locally in your browser and get a new file with identical content.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "Frequently asked questions",
      limitsDescription: "The following cases aren't covered yet.",
      limitsItems: [
        "PDFs with forgotten passwords: this tool doesn't brute-force, so you must know the correct password.",
        "Corrupted or non-standard PDFs: these may fail to parse correctly.",
        "Files larger than {size}: please split or compress them first.",
      ],
      limitsTitle: "Known limitations",
      stepsDescription: "Follow the steps below to remove the password.",
      stepsTitle: "How to use it",
      supportDescription:
        "The tool automatically detects the PDF's encryption type: it prompts you for a password when one is needed, and lifts permission restrictions automatically when that's all there is.",
      supportTitle: "What it can do",
    },
    client: {
      badges: {
        localProcessing: "Processed in your browser",
        noUpload: "Files never leave your device",
        supportedFormats: "Supports PDF",
      },
      upload: {
        choosePdf: "Choose PDF",
        clear: "Clear",
        description:
          "Drag a PDF into the area below, or click the button to select a file. Nothing ever leaves your browser.",
        emptyDescription:
          "Supports PDFs with passwords or permission restrictions.",
        emptyTitle: "Drop a PDF to start removing its password",
        maxSizeHint: "Each file must be no larger than {size}.",
        reselect: "Choose another",
        title: "Upload PDF",
      },
      loading: {
        description:
          "The first time you use it, a decryption component of about 1.3MB is downloaded, then cached in your browser so you never have to download it again.",
        failed:
          "Failed to load the decryption engine. Check your connection and try again.",
        progress: "{percent}% downloaded",
        retry: "Retry",
        title: "Loading the decryption engine",
      },
      password: {
        description:
          "This PDF needs a password to open. Please enter the password you know.",
        label: "PDF password",
        placeholder: "Enter the open password",
        submit: "Decrypt",
        submitting: "Decrypting",
        title: "Enter the PDF password",
        wrongPassword: "Incorrect password. Please try again.",
      },
      status: {
        decrypting: "Decrypting…",
        detecting: "Checking the PDF's encryption…",
      },
      result: {
        downloadButton: "Download password-free PDF",
        notEncryptedSuccess:
          "This PDF isn't encrypted, so you can download the original file directly with no processing needed.",
        ownerOnlySuccess:
          "The print, copy, and edit restrictions on this PDF have been removed. It's ready to download.",
        privacyNote:
          "Decryption happens entirely on your device, and your file never left it.",
        title: "Done",
        userPasswordSuccess:
          "The password has been removed. You can download a new file with identical content.",
      },
      errors: {
        decryptFailed:
          "Decryption failed. Make sure the file isn't corrupted and try again.",
        decryptFailedDetail: "Decryption failed: {detail}",
        fileTooLarge:
          "The file is too large. The maximum supported size is {size}.",
        invalidPassword: "Incorrect password. Please try again.",
        loadFailed:
          "Failed to load the decryption engine. Check your connection and try again.",
        unsupportedFormat:
          "This file type isn't supported yet. Please upload a PDF.",
      },
    },
  },
  ogImageValidator: {
    metadata: {
      description:
        "Enter a URL to fetch and validate its Open Graph and Twitter Card tags, preview the share cards on Facebook, X, LinkedIn, Discord and Slack, and check the og:image dimensions, ratio and file size. You can also upload an image to validate directly.",
      keywords: [
        "og image validator",
        "open graph debugger",
        "twitter card validator",
        "social share preview",
        "og:image size",
        "opengraph validator",
        "og image checker",
      ],
      title: "OG Image Validator / Social Share Preview Debugger",
    },
    hero: {
      badges: {
        category: "SEO tool",
        platforms: "5-platform preview",
        realtime: "Live tag check",
      },
      description:
        "Enter a URL to fetch and parse its Open Graph / Twitter Card tags, preview how it looks when shared on Facebook, X, LinkedIn, Discord and Slack, and validate the og:image dimensions, ratio, file size and format. You can also upload a single image to validate on its own.",
      title: "OG Image & Social Share Preview Validator",
    },
    scenarios: {
      description:
        "Best for checking share appearance before publishing, not for bulk monitoring.",
      debug:
        "Your shared link shows no image or title on social platforms and you want to debug the OG tags.",
      optimize:
        "You want to confirm the og:image dimensions, ratio and size meet each platform's requirements to improve click-through.",
      preview:
        "Before publishing an article or landing page, you want to see how it will look when shared on each platform.",
      title: "Good for these cases",
    },
    tool: {
      category: "SEO tool",
      description:
        "Fetch the Open Graph and Twitter Card tags of any URL online, preview the share cards for Facebook, X, LinkedIn, Discord and Slack, and validate the og:image dimensions, ratio, file size and format. You can also upload an image for offline validation.",
      faq: [
        {
          answer:
            "URL mode fetches the target page on the server to parse its tags (browsers can't fetch cross-origin pages); it only reads public page content and stores nothing. Upload mode runs entirely in your browser and never uploads the image.",
          question: "How is my data handled when validating a URL?",
        },
        {
          answer:
            "Some sites return stripped-down content to non-browser requests, or inject OG tags via JavaScript; such pages may not expose complete tags, which is expected.",
          question: "Why can't some sites be parsed?",
        },
        {
          answer:
            "1200×630 pixels with roughly a 1.91:1 ratio is the common recommendation. Below 600×315 some platforms show a small card, and below 200×200 the image is generally not picked up.",
          question: "What's the recommended og:image size?",
        },
        {
          answer:
            "Roughly 8MB for Facebook / Discord and 5MB for X / LinkedIn / Slack. Always defer to each platform's official docs; this tool flags issues against those thresholds.",
          question: "What are the image file-size limits per platform?",
        },
      ],
      features: [
        "Fetch the Open Graph and Twitter Card tags of any URL",
        "Preview share cards for Facebook, X, LinkedIn, Discord and Slack",
        "Validate og:image dimensions, ratio (1.91:1), file size and format",
        "Per-platform pass / warning / fail diagnostics",
        "Upload an image to validate dimensions and ratio offline",
        "Resolve twitter:image→og:image and og:title→title fallbacks",
      ],
      keywords: [
        "og image validator",
        "open graph debugger",
        "twitter card validator",
        "social share preview",
        "og:image size",
        "share card preview",
        "opengraph validator",
        "og image checker",
      ],
      name: "OG Image Validator — Social Share Preview Debugger",
      steps: [
        'Switch to "From URL" and paste the page URL you want to check.',
        "Click Check and wait while we fetch and parse the page's OG / Twitter tags.",
        "Review the per-platform share-card previews and the dimension, ratio, size and tag report.",
        'Or switch to "Upload image" to validate a single image against each platform\'s spec.',
      ],
      summary:
        "Fetch a URL's Open Graph / Twitter tags, preview multi-platform share cards and validate the image.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription: "A few notes before you use it.",
      privacyItems: [
        "URL mode needs the server to fetch the target page for you (to bypass browser cross-origin limits); it reads public content only and stores nothing.",
        "Private, loopback and internal-network addresses are blocked by the safety policy and can't be fetched.",
        "Upload mode validates entirely in your browser; the image never leaves your device.",
      ],
      privacyTitle: "Notes",
      stepsDescription: "Follow the steps below to run a check.",
      stepsTitle: "How to use",
      supportDescription:
        "Validates Open Graph, Twitter Card and basic SEO tags, covering the share cards of Facebook, X, LinkedIn, Discord and Slack.",
      supportTitle: "What it checks",
    },
    client: {
      modes: {
        upload: "Upload image",
        url: "From URL",
      },
      url: {
        emptyDescription:
          "Paste a publicly accessible page URL and we'll fetch its OG / Twitter tags and preview the share cards for each platform.",
        emptyTitle: "Enter a URL to start",
        fetching: "Fetching and parsing the page…",
        hint: "Enter the full URL (including https://) whose share appearance you want to check.",
        label: "Page URL",
        placeholder: "https://example.com/article",
        resubmit: "Re-check",
        submit: "Check",
      },
      upload: {
        choose: "Choose image",
        clear: "Clear",
        decoding: "Reading image…",
        description:
          "Drag an image onto the area below, or click to choose. It only validates dimensions, ratio, size and format locally — nothing is uploaded.",
        dropHint: "Release to load the image",
        emptyDescription:
          "Supports PNG, JPG, WebP and GIF. Validates dimensions, ratio and size against each platform's OG spec.",
        emptyTitle: "Drop an image to validate",
        reselect: "Reselect",
        title: "Upload image",
      },
      result: {
        dimensionsUnknown: "Dimensions unknown",
        generalTitle: "Overall checks",
        noImage: "No og:image found",
        overallFail: "Issues found",
        overallPass: "All good",
        overallWarn: "Room for improvement",
        platformsTitle: "Per-platform diagnostics",
        previewTitle: "Share card previews",
        sizeUnknown: "Size unknown",
        sourceLabel: "Image source",
        tagsTitle: "Parsed tags",
      },
      status: {
        fail: "Fail",
        pass: "Pass",
        warn: "Warn",
      },
      platforms: {
        discord: "Discord",
        facebook: "Facebook",
        linkedin: "LinkedIn",
        slack: "Slack",
        twitter: "X (Twitter)",
      },
      checks: {
        "image-dimensions": "Image dimensions",
        "image-ratio": "Aspect ratio",
        "platform-filesize": "File size",
        "platform-format": "Image format",
        "platform-min-size": "Minimum size",
        "platform-required-tags": "Required tags",
        "tag-description": "Description (description)",
        "tag-image-alt": "Image alt text (og:image:alt)",
        "tag-og-image": "Image (og:image)",
        "tag-og-url": "Canonical URL (og:url)",
        "tag-title": "Title (og:title / title)",
        "tag-twitter-card": "Card type (twitter:card)",
      },
      details: {
        "image-dimensions":
          "{width}×{height} px (recommended {idealWidth}×{idealHeight})",
        "image-ratio": "{ratio} : 1 (recommended {idealRatio} : 1)",
        missing: "Missing",
        "platform-filesize": "{size} / limit {max}",
        "platform-format": "{format}",
        "platform-min-size":
          "{width}×{height} px (minimum {minWidth}×{minHeight})",
        present: "Set",
        requiredTagsMissing: "Missing {missing}",
        unknown: "Couldn't read",
      },
      errors: {
        BLOCKED_HOST:
          "This address is blocked by the safety policy (private / local / internal addresses can't be fetched).",
        FETCH_FAILED:
          "Couldn't connect to the target site. Check that the URL is reachable.",
        FETCH_TIMEOUT:
          "The fetch timed out — the target site responded too slowly. Try again later.",
        INVALID_URL: "Invalid URL. Please enter a full http(s) URL.",
        NOT_HTML: "This URL didn't return a web page, so tags can't be parsed.",
        TOO_MANY_REDIRECTS: "Too many redirects — couldn't fetch this URL.",
        UPSTREAM_ERROR:
          "The target site returned an error — the page may not exist or is temporarily unavailable.",
        UNKNOWN: "Validation failed. Please try again later.",
      },
    },
  },
  jsonViewer: {
    metadata: {
      description:
        "Paste JSON online and format it into a collapsible tree with type-based colors. Search and filter, and expand nested JSON strings. Everything runs locally in your browser — great for inspecting HTTP requests and responses.",
      keywords: [
        "JSON formatter",
        "JSON viewer",
        "json viewer",
        "json formatter",
        "json tree",
        "online json tool",
      ],
      title: "JSON Formatter & Tree Viewer",
    },
    hero: {
      badges: {
        category: "Developer tools",
        localProcessing: "Runs in your browser",
        nested: "Nested JSON support",
      },
      description:
        "Paste JSON and instantly format it into an expandable, collapsible tree. Type-based colors, search and filter, and parsing of nested JSON strings — built for inspecting HTTP requests and responses, with data never leaving your browser.",
      title: "JSON Formatter & Tree Viewer",
    },
    scenarios: {
      description:
        "Best for quickly viewing and debugging JSON, not for large-scale data editing.",
      local:
        "You care about privacy and don't want to paste API data into a third-party site.",
      nested:
        "An escaped JSON string is nested inside an HTTP body and you want to expand it.",
      search:
        "You work with a large response and want to search for a field or value and jump to it.",
      title: "Great when you need to",
    },
    tool: {
      category: "Developer tools",
      description:
        "Paste JSON online and format it into a collapsible tree with type-based colors. Search and filter, and expand nested JSON strings. Everything runs locally in your browser — great for inspecting HTTP requests and responses.",
      faq: [
        {
          answer:
            "No. Parsing, formatting and search all happen locally in your browser; your data is never sent to a server.",
          question: "Is my JSON uploaded to a server?",
        },
        {
          answer:
            "It shows why parsing failed and pinpoints the exact line and column so you can fix it quickly.",
          question: "What happens if my JSON is invalid?",
        },
        {
          answer:
            "HTTP responses often store a chunk of JSON as a string inside a field. When such a string is detected, you can click a button to expand it into a subtree.",
          question: "What does “parse nested JSON strings” mean?",
        },
      ],
      features: [
        "Format on paste and render an expandable, collapsible tree",
        "Color values by type: string / number / boolean / null",
        "Search keys and values, highlight matches and auto-expand, with a matches-only mode",
        "Expand or collapse all nodes at once, and copy the formatted JSON",
        "Detect and expand JSON strings nested inside fields",
      ],
      keywords: [
        "JSON formatter",
        "JSON viewer",
        "json viewer",
        "json formatter",
        "json tree",
        "online json tool",
      ],
      name: "JSON Formatter & Tree Viewer",
      steps: [
        "Paste or type JSON into the box on the left.",
        "The right side instantly formats it into a collapsible, color-coded tree.",
        "Use the search box to locate a field or value, and turn on “Matches only” if needed.",
        "For nested JSON strings, click the button on the node to expand them; copy the formatted result when you need it.",
      ],
      summary:
        "Format JSON into a collapsible tree locally in your browser, with search and nested-JSON expansion.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription: "Good to know before you use it.",
      privacyItems: [
        "Nothing is uploaded — parsing and search run entirely in your browser.",
        "Standard JSON is supported; comments, trailing commas and other non-standard syntax will fail to parse.",
        "Expanding a very large JSON fully can be slow — collapse it first or use search to navigate.",
      ],
      privacyTitle: "Notes",
      stepsDescription: "Follow these steps to view your JSON.",
      stepsTitle: "How to use",
      supportDescription:
        "Practical features built around inspecting HTTP requests and responses.",
      supportTitle: "Key features",
    },
    client: {
      empty: {
        description:
          "Paste JSON on the left and the formatted, collapsible tree will appear here.",
        title: "Paste JSON to get started",
      },
      error: {
        location: "Line {line}, column {column}",
        title: "Couldn't parse JSON",
      },
      input: {
        clear: "Clear",
        placeholder:
          "Paste JSON here, e.g. the body of an HTTP request or response…",
        title: "JSON input",
      },
      status: {
        characters: "{count} characters",
        invalid: "Invalid JSON",
        valid: "Valid JSON",
      },
      toolbar: {
        collapseAll: "Collapse all",
        copied: "Copied",
        copy: "Copy",
        expandAll: "Expand all",
        onlyMatches: "Matches only",
        searchPlaceholder: "Search keys or values…",
      },
      tree: {
        parseNested: "Parse as JSON",
      },
    },
  },
  markdownToPdf: {
    metadata: {
      description:
        "Convert AI-generated Markdown into a formatted PDF, readable on both mobile and desktop. Supports headings, lists, tables, and code blocks. All processing happens locally in your browser.",
      keywords: [
        "markdown to pdf",
        "convert markdown pdf",
        "AI output to PDF",
        "markdown formatter",
        "mobile friendly PDF",
      ],
      title: "Markdown to PDF",
    },
    hero: {
      badges: {
        category: "Document Tools",
        localProcessing: "Browser-local Processing",
        mobileFriendly: "Mobile Friendly",
      },
      description:
        "Paste your AI Markdown output, see a live formatted preview, and export to PDF via browser print. The default phone-friendly width lets friends read on mobile without zooming.",
      title: "Markdown to PDF",
    },
    scenarios: {
      description:
        "Great for turning AI text into shareable formatted documents. Not for complex layouts.",
      ai: "Got a Markdown reply from AI and want to send a formatted document to friends unfamiliar with Markdown.",
      share:
        "Friends can't render Markdown on their phones and need a PDF with visible formatting.",
      privacy:
        "Content is sensitive and you don't want to upload it to a third-party server.",
      title: "Good For",
    },
    tool: {
      category: "Document Tools",
      description:
        "Free online Markdown to PDF converter. Turn ChatGPT, Claude, or any AI Markdown output into a formatted PDF friends can read on any phone without zooming. Supports headings, lists, tables, and code blocks. All processing is local — nothing uploaded.",
      faq: [
        {
          answer:
            "No. Markdown is rendered to HTML locally in your browser and never sent to a server.",
          question: "Will my content be uploaded to a server?",
        },
        {
          answer:
            "Click 'Download PDF' to open a new tab. The browser print dialog appears automatically — choose 'Save as PDF' to export.",
          question: "How do I export to PDF?",
        },
        {
          answer:
            "The default 'Phone Friendly' width is ~105mm, close to a phone's portrait width, so the PDF fills the screen without zooming. You can switch to A5 or A4.",
          question: "Why set a page width?",
        },
        {
          answer:
            "A popup-blocked message will appear. Click the popup icon in your browser's address bar to allow popups from this site, then try again.",
          question:
            "Nothing happens when I click 'Download PDF'. What do I do?",
        },
        {
          answer:
            "Yes. Paste text from ChatGPT, Claude, Gemini, or any AI tool directly — the converter handles standard GFM Markdown, which nearly all AI assistants produce.",
          question: "Can I use output from ChatGPT, Claude, or other AI tools?",
        },
      ],
      features: [
        "Supports headings (H1–H6), paragraphs, bold, italic, and links",
        "Supports ordered lists, unordered lists, and task lists",
        "Supports GFM tables",
        "Supports fenced code blocks (```) with automatic line wrapping",
        "Supports blockquotes",
        "Three page widths: Phone Friendly / A5 / A4",
        "Browser-local processing — content never leaves your device",
        "Designed for ChatGPT, Claude, and other AI output — paste and convert instantly",
      ],
      keywords: [
        "markdown to pdf",
        "convert markdown to pdf",
        "chatgpt to pdf",
        "claude to pdf",
        "AI output to PDF",
        "chatgpt output pdf",
        "markdown pdf online free",
        "markdown to pdf no upload",
        "mobile friendly PDF",
        "online document tool",
      ],
      name: "Markdown to PDF",
      steps: [
        "Paste your Markdown into the left panel — a live preview appears on the right.",
        "Choose a page width: 'Phone Friendly' for mobile sharing, 'A5' for general use.",
        "Click 'Download PDF', then choose 'Save as PDF' in the browser print dialog.",
      ],
      summary:
        "Render Markdown in the browser and export it as a mobile-friendly PDF via browser print.",
    },
    content: {
      faqDescription: "Common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription: "Read these notes before using the tool.",
      privacyItems: [
        "Markdown is rendered locally in your browser and never uploaded to a server.",
        "Click 'Download PDF' to open a new tab, then choose 'Save as PDF' in the print dialog.",
        "If popups are blocked, allow this site to open popups in your browser's address bar, then retry.",
        "The default 'Phone Friendly' width produces a PDF that fills a mobile screen without zooming.",
      ],
      privacyTitle: "Notes",
      stepsDescription: "Follow these steps to export your PDF.",
      stepsTitle: "How to Use",
      supportDescription: "Based on GFM (GitHub Flavored Markdown).",
      supportTitle: "Supported Formats",
    },
    client: {
      empty: {
        description:
          "Enter Markdown on the left to see a live formatted preview here.",
        title: "Paste Markdown to Preview",
      },
      input: {
        clear: "Clear",
        dragHint:
          "Drag and drop a Markdown file here, or click to select a file",
        fileError:
          "Failed to read file. Please select a valid Markdown or text file.",
        fileTooLarge: "File is too large. Maximum size is 10MB.",
        loadedFile: "Loaded file: {name}",
        placeholder:
          "Paste AI-generated Markdown here, write your own, or select a local .md / .txt file…\n\n# Heading\n\n**Bold** and *italic*\n\n- List item 1\n- List item 2\n\n```\ncode block\n```",
        title: "Markdown Input",
        upload: "Select File",
      },
      preview: {
        title: "Preview",
      },
      toolbar: {
        estimatedPages: "~{count} page(s)",
        pageWidth: "Page Width",
        pageWidthOptions: {
          a4: "Standard (A4 210mm)",
          a5: "Universal (A5 148mm)",
          phone: "Phone Friendly (105mm)",
        },
        popupBlockedWarning:
          "Popup blocked. Click the popup icon in your browser's address bar to allow popups from this site, then try again.",
        print: "Download PDF",
        style: "Style",
        styleOptions: {
          classic: "Classic",
          shadcnTypeset: "Typeset",
          tailwindTypography: "Tailwind Typography",
        },
        dialect: "Dialect",
        dialectOptions: {
          commonmark: "CommonMark",
          github: "GitHub (GFM)",
        },
        wordCount: "{count} characters",
      },
    },
  },
  sitemapValidator: {
    hero: {
      badges: {
        category: "SEO tool",
        instant: "Results in one fetch",
        protocol: "Protocol compliance check",
      },
      description:
        "Enter a sitemap.xml URL and we'll fetch it and validate it against the sitemaps.org protocol: whether the root element is valid, whether every URL has a valid <loc>, and whether lastmod, priority and changefreq are formatted correctly — plus whether the entry count or file size exceed the protocol limits.",
      title: "Sitemap Validator",
    },
    scenarios: {
      description:
        "Great for a quick sitemap compliance check, not for checking whether every listed link is reachable.",
      audit:
        "Periodically health-check a live sitemap after redesigns or migrations.",
      launch:
        "Before launching a new site or redesign, confirm sitemap.xml itself is well-formed.",
      seo: "Before submitting a sitemap to search engines, catch entries that would get rejected or ignored.",
      title: "Good for these situations",
    },
    tool: {
      category: "SEO tool",
      description:
        "Fetch a sitemap.xml online and validate its structure against the sitemaps.org protocol: root element type, whether every URL's <loc> is valid, whether lastmod/priority/changefreq follow the spec, plus duplicate URLs, entry count and file size limits. Sitemap index files are supported.",
      faq: [
        {
          answer:
            "The server fetches that URL's content on your behalf to parse it (browsers can't read cross-origin), reads it once, and doesn't store it. Private, loopback and internal addresses are blocked by the safety policy and can't be fetched.",
          question: "What happens to my sitemap content during validation?",
        },
        {
          answer:
            "We list two things: the validation result for the index file itself, and whether each child sitemap's <loc> is valid. To avoid unbounded fan-out fetches, we don't recursively validate the entries inside child sitemaps yet.",
          question: "How are sitemap index files (sitemapindex) validated?",
        },
        {
          answer:
            "This tool only checks structure and spec compliance — it doesn't visit the pages listed in the sitemap, so it won't catch broken links.",
          question: "Does it check whether the listed links actually work?",
        },
        {
          answer:
            "Per the sitemaps.org protocol, a single sitemap can list at most 50,000 URLs and must not exceed 50MB uncompressed; going over either limit is flagged as a failure.",
          question: "Are there limits on entry count or file size?",
        },
      ],
      features: [
        "Fetch any sitemap.xml URL and parse its structure",
        "Detect a regular sitemap (urlset) vs. a sitemap index (sitemapindex)",
        "Validate that every <loc> is a valid absolute URL",
        "Validate lastmod, priority and changefreq against the protocol format",
        "Detect duplicate URLs and flag entry count / file size limit overruns",
        "Problem entries are shown as a capped sample so huge sitemaps won't stall the page",
      ],
      keywords: [
        "sitemap validator",
        "sitemap.xml checker",
        "sitemap compliance",
        "sitemap index",
        "sitemapindex",
        "seo sitemap tool",
        "validate sitemap",
        "sitemap check before submit",
      ],
      name: "Sitemap Validator",
      steps: [
        "Paste the full sitemap.xml URL you want to check.",
        "Click Validate and wait for the server to fetch and parse the file.",
        "Review the general checks: root element type, entry count, size, duplicate URLs and more.",
        "For any problem entries, see whether it's a missing <loc> or an invalid field format.",
      ],
      summary:
        "Fetch sitemap.xml and validate its structure, entry fields and size limits against the protocol.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription:
        "A few limitations and notes worth knowing before you use the tool.",
      privacyItems: [
        "Validation requires the server to fetch the target sitemap on your behalf (to bypass browser cross-origin limits); it's read once and never stored.",
        "Private, loopback and internal addresses are blocked by the safety policy and can't be fetched.",
        "This only checks structure and spec compliance — it doesn't visit the pages in the sitemap, so it won't catch broken links.",
      ],
      privacyTitle: "Notes",
      stepsDescription: "Follow these steps to validate a sitemap.",
      stepsTitle: "How it works",
      supportDescription:
        "Covers the core sitemaps.org protocol rules: root structure, URL field formats, entry count and size limits.",
      supportTitle: "What gets checked",
    },
    client: {
      url: {
        emptyDescription:
          "Paste a publicly accessible sitemap.xml URL and we'll fetch it and validate its structure against the protocol.",
        emptyTitle: "Enter a URL to start validating",
        hint: "Enter the full sitemap.xml URL (including https://).",
        label: "Sitemap URL",
        placeholder: "https://example.com/sitemap.xml",
        resubmit: "Re-validate",
        submit: "Validate",
      },
      result: {
        entryCount: "{count} URL(s) found",
        generalTitle: "General checks",
        issuesTitle: "Entry issues",
        noIssues: "No entry-level issues found.",
        overallFail: "Issues found",
        overallPass: "All checks passed",
        overallWarn: "Some improvements suggested",
        rootTypeSitemapindex: "Sitemap index (sitemapindex)",
        rootTypeUnknown: "Unrecognized root element",
        rootTypeUrlset: "Regular sitemap (urlset)",
        showingSample: "Showing the first {shown} of {total} problem entries",
      },
      status: {
        fail: "Fail",
        pass: "Pass",
        warn: "Suggestion",
      },
      checks: {
        "byte-size-limit": "File size limit (50MB)",
        "changefreq-invalid": "<changefreq> value is invalid",
        "content-truncated": "Content was truncated",
        "duplicate-locs": "Duplicate URLs",
        "entry-count-limit": "Entry count limit (50,000)",
        "entry-count-zero": "Has at least one valid entry",
        "gzip-unsupported": "Gzip-compressed sitemap",
        "lastmod-invalid": "<lastmod> format is invalid",
        "loc-invalid": "<loc> is not a valid URL",
        "loc-missing": "Missing <loc>",
        "priority-invalid": "<priority> is outside 0.0–1.0",
        "root-element": "Root element is valid",
      },
      details: {
        "byte-size-limit": "{bytes} / limit {maxBytes}",
        "changefreq-invalid": "Value is {changefreq}",
        "content-truncated": "Read {bytes}; content may be incomplete",
        "duplicate-locs": "Found {count} duplicate(s)",
        "entry-count-limit": "{count} entries / limit {maxEntries}",
        "lastmod-invalid": "Value is {lastmod}",
        "loc-invalid": "Value is {loc}",
        "priority-invalid": "Value is {priority}",
      },
      errors: {
        BLOCKED_HOST:
          "That address is blocked by the safety policy (private/local/internal addresses can't be fetched).",
        FETCH_FAILED:
          "Couldn't connect to the target site — check that the URL is reachable.",
        FETCH_TIMEOUT:
          "The fetch timed out because the target site responded too slowly. Try again later.",
        INVALID_URL: "Invalid URL. Please enter a full http(s) URL.",
        TOO_MANY_REDIRECTS: "Too many redirects — couldn't fetch that URL.",
        UNKNOWN: "Validation failed. Please try again later.",
        UPSTREAM_ERROR:
          "The target site returned an error — the file may not exist or may be temporarily unavailable.",
      },
    },
  },
  htmlToMarkdown: {
    metadata: {
      description:
        "Paste content copied from a webpage, or raw HTML source, and convert it to clean Markdown in one click. Keeps headings, bold text, links, lists, tables, and code blocks — everything runs locally in your browser, nothing is uploaded.",
      keywords: [
        "html to markdown",
        "webpage to markdown",
        "paste to markdown",
        "html to md converter",
        "convert html to markdown online",
      ],
      title: "Webpage to Markdown",
    },
    hero: {
      badges: {
        category: "Content tool",
        localProcessing: "Runs in your browser",
        pasteReady: "Paste and convert",
      },
      description:
        "Select and copy content from any webpage, then paste it here — or paste raw HTML source directly. It converts instantly into clean Markdown, keeping headings, bold, italics, links, lists, tables, and code blocks. Everything runs locally in your browser; nothing is uploaded.",
      title: "Webpage to Markdown",
    },
    scenarios: {
      description:
        "Great for turning webpage content into Markdown notes or docs — not for reproducing complex page layouts.",
      dev: "You need to quickly convert an HTML snippet to Markdown while developing.",
      migrate:
        "You're migrating HTML content from an old site or CMS into Markdown documents.",
      notes:
        "You found a great article and want to save the key parts as Markdown notes.",
      title: "Good for",
    },
    tool: {
      category: "Content tool",
      description:
        "Convert webpage content or raw HTML source to Markdown online: supports headings, bold, italics, strikethrough, links, images, ordered/unordered lists, blockquotes, tables, and code blocks. Pasting rich content automatically reads the HTML structure from your clipboard; pasting raw HTML source works the same way. Everything runs locally in your browser — nothing is uploaded.",
      faq: [
        {
          answer:
            "No. Pasting, parsing, and conversion all happen locally in your browser; nothing is sent to a server.",
          question: "Is my content uploaded to a server?",
        },
        {
          answer:
            "Select the content you want on the webpage, copy it, then paste it into the input box — the tool automatically reads the rich HTML structure from your clipboard and converts it.",
          question: "How do I convert a webpage article to Markdown?",
        },
        {
          answer:
            "Yes. Paste or type raw HTML source text directly — it works the same as pasting rich content.",
          question: "Can I paste raw HTML source instead?",
        },
        {
          answer:
            "Yes, GFM-style tables and fenced code blocks are supported, and code blocks try to detect the original language annotation.",
          question: "Do tables and code blocks convert correctly?",
        },
        {
          answer:
            "Not exactly. Only the common formatting Markdown can express (headings, lists, links, etc.) is kept — complex layout, styling, and page design are not preserved.",
          question: "Will the result look exactly like the original webpage?",
        },
      ],
      features: [
        "Automatically reads the clipboard's HTML structure when pasting rich content; also supports pasting raw HTML source",
        "Supports headings, bold, italics, strikethrough, links, and images",
        "Supports ordered/unordered lists (including nesting) and blockquotes (including nesting)",
        "Supports GFM tables and fenced code blocks, with automatic language detection",
        "Runs locally in your browser — nothing is uploaded",
        "One-click copy of the converted result",
      ],
      keywords: [
        "html to markdown",
        "webpage to markdown",
        "paste to markdown",
        "html to md converter",
        "convert html to markdown online",
      ],
      name: "Webpage to Markdown",
      steps: [
        "Select and copy content from any webpage, or prepare a snippet of HTML source.",
        "Paste it into the input box on the left — the right side converts it to Markdown instantly.",
        "Click copy and paste the result into your notes, docs, or CMS.",
      ],
      summary:
        "Convert pasted webpage content or raw HTML source into Markdown, locally in your browser.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription: "A few things worth knowing before you use this.",
      privacyItems: [
        "Nothing is uploaded — conversion happens entirely in your browser.",
        "Pasting rich content automatically reads the HTML structure from your clipboard; you can also paste or edit HTML source directly.",
        "Complex layout, styling, and page design are not preserved — only the common formatting Markdown can express is converted.",
      ],
      privacyTitle: "Good to know",
      stepsDescription: "Follow these steps to convert your content.",
      stepsTitle: "How to use",
      supportDescription:
        "Covers the formatting used most often in everyday writing and documentation.",
      supportTitle: "Supported formatting",
    },
    client: {
      empty: {
        description:
          "Paste webpage content or HTML source on the left, and the converted Markdown will show up here.",
        title: "Paste content to get started",
      },
      error:
        "This content couldn't be converted right now — try pasting something simpler, or use the raw HTML source instead.",
      input: {
        clear: "Clear",
        placeholder:
          "Paste content copied from a webpage here, or paste raw HTML source directly…",
        title: "Webpage content",
      },
      output: {
        title: "Markdown output",
      },
      status: {
        characters: "{count} characters",
      },
      toolbar: {
        copied: "Copied",
        copy: "Copy",
      },
    },
  },
  chineseConverter: {
    metadata: {
      description:
        "Convert between Simplified and Traditional Chinese online, with regional wording for Standard, Taiwan, and Hong Kong/Macau Traditional. Conversion runs entirely in your browser — nothing is uploaded.",
      keywords: [
        "chinese converter",
        "simplified to traditional chinese",
        "traditional to simplified chinese",
        "convert chinese online",
        "taiwan traditional chinese",
        "hong kong traditional chinese",
      ],
      title: "Chinese Converter - Simplified & Traditional Online",
    },
    hero: {
      badges: {
        category: "Text Tool",
        localProcessing: "Local browser processing",
        regionalAware: "Taiwan & Hong Kong wording",
      },
      description:
        "Convert between Simplified and Traditional Chinese. For Traditional output, choose Standard, Taiwan, or Hong Kong/Macau to automatically apply regional wording (e.g. 软件 ↔ 軟體). Everything runs locally in your browser — nothing is uploaded.",
      title: "Chinese Converter Online",
    },
    scenarios: {
      description:
        "Great for everyday text conversion and localization — not intended for classical-text or character-variant scholarship.",
      localize:
        "Localizing copy for Taiwan or Hong Kong readers, matching local wording (e.g. 軟體 instead of 軟件).",
      publish:
        "You've written Simplified content and need a Traditional version for readers in Hong Kong, Macau, or Taiwan.",
      read: "You have a Traditional Chinese document and want to quickly convert it to Simplified to read it more easily.",
      title: "Good for these situations",
    },
    tool: {
      category: "Text Tool",
      description:
        "Convert Simplified and Traditional Chinese online: choose Standard Traditional, Taiwan Traditional (with regional wording), or Hong Kong/Macau Traditional (with regional wording), and switch direction with one click. Runs entirely in your browser — nothing is uploaded.",
      faq: [
        {
          answer:
            "No. All conversion happens locally in your browser — nothing is sent to a server.",
          question: "Is my content uploaded to a server?",
        },
        {
          answer:
            "Standard Traditional only converts characters (e.g. 汉 → 漢). Taiwan and Hong Kong/Macau Traditional additionally convert regional vocabulary (e.g. 软件 → 軟體 or 軟件) to match how local readers actually write.",
          question:
            "What's the difference between Standard, Taiwan, and Hong Kong/Macau Traditional?",
        },
        {
          answer:
            "The tool converts using dictionary rules, which covers the vast majority of everyday words, but it can't cover every proper noun, name, or newly coined term. Have a native speaker review the result before publishing.",
          question: "Is the conversion always accurate?",
        },
        {
          answer:
            "Yes. Choose the Traditional → Simplified direction, and regional wording from Taiwan or Hong Kong/Macau Traditional converts back to the correct Simplified vocabulary too.",
          question: "Does it support Traditional to Simplified?",
        },
      ],
      features: [
        "Convert both ways: Simplified to Traditional and Traditional to Simplified",
        "Traditional output supports Standard, Taiwan, and Hong Kong/Macau regional wording",
        "Converts regional vocabulary (e.g. 软件 → 軟體, 网络 → 網路), not just characters",
        "Switch direction with one click, or swap input and output",
        "Local browser processing — nothing is uploaded",
        "Copy the result with one click",
      ],
      keywords: [
        "chinese converter",
        "simplified to traditional chinese",
        "traditional to simplified chinese",
        "convert chinese online",
        "taiwan traditional chinese",
        "hong kong traditional chinese",
      ],
      name: "Chinese Converter Online",
      steps: [
        "Paste or type the Chinese text you want to convert.",
        "Pick a direction (Simplified → Traditional or Traditional → Simplified), and a target region if converting to Traditional.",
        "The result appears instantly on the right — click Copy to use it.",
      ],
      summary:
        "Convert Simplified and Traditional Chinese locally in your browser, with Standard, Taiwan, and Hong Kong/Macau regional wording.",
    },
    content: {
      faqDescription: "A few common questions before you start.",
      faqTitle: "FAQ",
      privacyDescription: "A few things to know before you start.",
      privacyItems: [
        "Conversion runs entirely in your browser — nothing is uploaded to a server.",
        "Regional wording is converted using dictionary rules, which can't cover every proper noun, name, or newly coined term.",
        "Have a native speaker review the result before using it for formal publishing.",
      ],
      privacyTitle: "Good to know",
      stepsDescription: "Follow these steps to convert your text.",
      stepsTitle: "How to use",
      supportDescription:
        "Covers the most common everyday writing, publishing, and localization scenarios.",
      supportTitle: "What's supported",
    },
    client: {
      direction: {
        toSimplified: "Traditional → Simplified",
        toTraditional: "Simplified → Traditional",
      },
      empty: {
        description:
          "Type or paste Chinese text on the left, and the converted result will show up here.",
        title: "Enter text to start converting",
      },
      error: "Conversion failed — please try again or refresh the page.",
      input: {
        clear: "Clear",
        placeholder: "Type or paste the Chinese text you want to convert here…",
        title: "Input",
      },
      output: {
        title: "Result",
      },
      status: {
        characters: "{count} characters",
        converting:
          "Downloading the dictionary (about {size}). It is cached after this first load, so later conversions start instantly…",
        preparing: "Preparing dictionary…",
      },
      toolbar: {
        copied: "Copied",
        copy: "Copy",
        swap: "Swap",
      },
      variant: {
        hongkong: "Hong Kong/Macau",
        label: "Traditional region",
        standard: "Standard",
        taiwan: "Taiwan",
      },
    },
  },
};
