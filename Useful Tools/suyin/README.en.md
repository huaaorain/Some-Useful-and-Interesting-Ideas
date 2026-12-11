![素印 · Suyin](media/banner.svg)

<h1 align="center">素印 · Suyin</h1>

<p align="center">Add a single purpose label to a signature sample or cover a shared image with a repeating watermark.</p>

![Version](https://img.shields.io/badge/version-0.1.0-276155) ![Platform](https://img.shields.io/badge/platform-Browser%20%7C%20Windows%20x64-394857)

<p align="center"><a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a></p>

[Download](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/tag/suyin-v0.1.0) · [Features](#features) · [Preview](#preview) · [Quick start](#quick-start) · [Versions](#all-releases) · [Feedback](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/issues)

[Useful Tools](../README.en.md) · [Collection home](../../README.en.md) · [Source on GitHub](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/tree/main/Useful%20Tools/suyin)

> [!TIP]
> Use Suyin to mark what a copy of a signature or image is intended for before sharing it.

<a id="problems"></a>

## 💡 When to use it

How can you mark an image “Preview only” while keeping the original file and its dimensions?

## ✅ What you get

- ✅ Choose a single or tiled watermark and export a PNG with the original pixel dimensions.
- ✅ The browser edition opens from disk and processes the image locally.

<a id="features"></a>

## ✨ Features

| Control | Result |
| --- | --- |
| Import | Drag in a picture or choose a file, then check its thumbnail, name and pixel dimensions. |
| Layout | Position one line of text or tile the same message across the image. |
| Styling and reset | Adjust size, color, opacity and rotation before downloading. Reset restores the default text and settings together. |
| Export | The preview scales to fit the window. The exported PNG keeps the source dimensions and leaves the original file available. |

<a id="preview"></a>

## 🖼️ Editor preview

<p align="center"><a href="media/editor.png"><img src="media/editor.png" width="800" alt="The browser editor previews a tiled watermark with the controls on the left and the result on the right."></a><br><em>The browser editor previews a tiled watermark with the controls on the left and the result on the right.</em></p>

<p align="center"><a href="media/tiled-export.png"><img src="media/tiled-export.png" width="800" alt="The actual 800 × 480 PNG exported by the browser edition, with diagonal watermark text baked into the image."></a><br><em>The actual 800 × 480 PNG exported by the browser edition, with diagonal watermark text baked into the image.</em></p>

<a id="quick-start"></a>

## 🚀 Quick start

### 1. Choose an edition

| Download | When to choose it |
| --- | --- |
| [Suyin-0.1.0-browser.zip](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/Suyin-0.1.0-browser.zip) | For a modern browser. Extract and open index.html. |
| [Suyin-0.1.0-windows-x64.zip](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/Suyin-0.1.0-windows-x64.zip) | For Windows x64. Extract and run 素印.exe. |

> [!IMPORTANT]
> Extract the whole browser ZIP so index.html, app.js and style.css stay together.

### 2. Set the watermark

Import a picture and type its intended use in the watermark text field, for example “Preview only”.

### 3. Export a copy

Adjust opacity and angle, then click “下载加水印图片” (download image). Open the resulting PNG to verify the text and dimensions.

<a id="build"></a>

## 🔧 Build from source

With Node.js installed on Windows, run these commands from this directory. The portable executable appears in release/.

```sh
npm ci
npm run dist:win
```

<a id="all-releases"></a>

## 📦 Release history

<!-- release-catalog:start -->
Latest: [素印 · Suyin 0.1.0](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/tag/suyin-v0.1.0)

| Version | Published | Release notes |
| --- | --- | --- |
| `suyin-v0.1.0` | 2026-12-11 | [Open](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/tag/suyin-v0.1.0) |

<details>
<summary><strong>All version downloads</strong></summary>

### 素印 · Suyin 0.1.0

Release notes: [Open](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/tag/suyin-v0.1.0)

- [FILE_MANIFEST.md](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/FILE_MANIFEST.md) — 1.1 KB
- [release-manifest.json](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/release-manifest.json) — 4.0 KB
- [SHA256SUMS.txt](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/SHA256SUMS.txt) — 184 B
- [Suyin-0.1.0-browser.zip](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/Suyin-0.1.0-browser.zip) — 10.4 KB
- [Suyin-0.1.0-windows-x64.zip](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/releases/download/suyin-v0.1.0/Suyin-0.1.0-windows-x64.zip) — 71.8 MB
- [Source code (zip)](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/archive/refs/tags/suyin-v0.1.0.zip)
- [Source code (tar.gz)](https://github.com/huaaorain/Some-Useful-and-Interesting-Ideas/archive/refs/tags/suyin-v0.1.0.tar.gz)

</details>
<!-- release-catalog:end -->

<a id="license"></a>

## 📄 License

Suyin permits noncommercial use. The Windows package includes the Electron and Chromium notices. [PolyForm Noncommercial 1.0.0](../../LICENSE)

<a id="star-history"></a>

## 📈 Star History

<a href="https://www.star-history.com/huaaorain/Some-Useful-and-Interesting-Ideas#history"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=huaaorain/Some-Useful-and-Interesting-Ideas&amp;type=Date&amp;theme=dark"><img alt="Star History" src="https://api.star-history.com/chart?repos=huaaorain/Some-Useful-and-Interesting-Ideas&amp;type=Date"></picture></a>
