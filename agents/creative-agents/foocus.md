---
name: Fooocus
slug: foocus
category: Creative
description: Offline image generating software combining Midjourney-like simplicity with Stable Diffusion power.
creator: lllyasviel
frameworks:
  - Automated Diffusion Pipeline
technologies:
  - Python
  - PyTorch
  - Gradio
  - SDXL
tags:
  - creative
  - diffusion
  - image-generation
  - sdxl
  - offline
status: active
openSource: true
website: https://github.com/lllyasviel/Fooocus
github: https://github.com/lllyasviel/Fooocus
documentation: https://github.com/lllyasviel/Fooocus#readme
featured: false
---

# Fooocus

> Offline image generating software combining Midjourney-like simplicity with Stable Diffusion power.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Creative |
| **Creator / Org** | lllyasviel |
| **Primary Language** | Python |
| **Framework** | Automated Diffusion Pipeline |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | API & CLI Engine |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Local / Air-Gapped |
| **Status** | Active |
| **Slug** | `foocus` |

## Executive Overview & Architecture

**Fooocus** is an open-source image generation software created by lllyasviel (creator of ControlNet). Fooocus reimagines the Stable Diffusion XL (SDXL) user experience by automating complex technical settings (samplers, CFG scales, negative prompts, LoRA weights)—allowing artists to focus purely on creative prompts while getting Midjourney-level quality offline.

## Core Architectural Pillars

- **Automated Prompt Expansion & Styling** (`Prompt Expansion`): Automatically enriches user prompts with photographic styles and curated negative prompts.
- **Built-In ControlNet & Inpainting Engine** (`Inpainting`): Native Image Prompt (CPDS/IP-Adapter) and seamless inpainting/outpainting tools.
- **Streamlined One-Click Desktop GUI** (`Simple GUI`): Clean Gradio web interface that hides unnecessary technical complexity.
- **Hardware-Optimized SDXL Execution** (`Optimization`): Runs smoothly on consumer GPUs with 4GB-8GB VRAM with automatic RAM offloading.

## 5-Stage Execution Lifecycle

1. **Prompt & Style Selection** [`Input`]: User enters prompt, selects style preset (e.g. Cinematic), and sets aspect ratio.
2. **Automated Prompt Enhancement** [`Enhancement`]: Fooocus expands prompt with quality tags and injects specialized negative prompts.
3. **SDXL Latent Denoising** [`Denoising`]: Executes multi-stage latent denoising with optimized sampler settings.
4. **Refiner / Inpainting Stage** [`Refining`]: Applies SDXL refiner pass to sharpen fine textures and details.
5. **Image Export** [`Delivery`]: Saves high-resolution image to local gallery with full generation metadata.

## Key Capabilities

- **Midjourney-Quality Offline Generation** (`Quality`): Achieve top-tier image quality offline on your own GPU with zero subscription fees.
- **Image Prompt & Style Mixing** (`Image Prompt`): Upload reference images to guide character appearance, face similarity, and artistic style.
- **Precision Inpainting & Outpainting** (`Inpainting`): Easily brush over image areas to replace objects or extend image canvas borders.
- **Curated Style Presets** (`Styles`): Choose from 100+ artistic styles (Cinematic, Anime, Cyberpunk, Watercolor).
- **Low VRAM Compatibility** (`Low VRAM`): Optimized for laptops and consumer gaming GPUs with minimum 4GB VRAM.
- **Open Source (GPL-3.0)** (`Open Source`): Over 39,000 GitHub stars and completely open source.

## Integration & Deployment Topology

Fooocus installs as a one-click standalone package for Windows/Linux or via git (`python entry_with_update.py`). It requires an NVIDIA or AMD GPU.

## Production Use Cases

- **Frictionless Concept Art Generation** (`Art`): Generate stunning concept art without tweaking dozens of technical parameters.
- **Face-Consistent Character Creation** (`Characters`): Generate consistent character scenes using Fooocus Image Prompt face swapping.
- **Image Inpainting & Object Removal** (`Photo Editing`): Remove unwanted elements or add new props to existing photos with simple brush strokes.
- **Offline Private Image Creation** (`Privacy`): Create images privately on local hardware without internet access.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) |
| 📦 GitHub | [https://github.com/lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) |
| 📚 Documentation | [https://github.com/lllyasviel/Fooocus#readme](https://github.com/lllyasviel/Fooocus#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
