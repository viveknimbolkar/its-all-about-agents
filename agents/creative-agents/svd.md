---
name: Stable Video Diffusion
slug: svd
category: Creative
description: Open-weights latent video diffusion model capable of generating high-resolution video clips from single still images.
creator: Stability AI
frameworks:
  - Latent Video Diffusion Pipeline
technologies:
  - Python
  - PyTorch
  - Video Diffusion
  - ComfyUI / Diffusers
tags:
  - creative
  - video-generation
  - image-to-video
  - open-weights
  - stability-ai
status: active
openSource: true
website: https://stability.ai/stable-video
github: https://github.com/Stability-AI/generative-models
documentation: https://huggingface.co/stabilityai/stable-video-diffusion-img2vid-xt
featured: false
---

# Stable Video Diffusion

> Open-weights latent video diffusion model capable of generating high-resolution video clips from single still images.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Creative |
| **Creator / Org** | Stability AI |
| **Primary Language** | Python |
| **Framework** | Latent Video Diffusion Pipeline |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | IDE Extension |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `svd` |

## Executive Overview & Architecture

**Stable Video Diffusion (SVD)** is Stability AI's open-source latent video diffusion foundation model. Trained on millions of video clips, SVD generates high-resolution, photorealistic 14-frame and 25-frame video animations from static reference images (Image-to-Video) with temporal consistency and realistic motion.

## Core Architectural Pillars

- **3D Latent Video Diffusion Model** (`3D Latent Core`): Extends 2D latent diffusion into the temporal domain using interleaved spatial and temporal attention layers.
- **Image-to-Video Conditioned Synthesis** (`I2V Conditioning`): Animates static input images into realistic motion clips matching camera and scene dynamics.
- **Motion Bucket & Frame Rate Controls** (`Motion Control`): Control the intensity of motion and camera dynamics using numerical motion bucket IDs.
- **Open Weights on Hugging Face** (`Open Weights`): Available as SVD (14 frames) and SVD-XT (25 frames) under open-source research license.

## 5-Stage Execution Lifecycle

1. **Image Input & Motion Parameter Setup** [`Input`]: User uploads input image, sets motion bucket ID, and chooses frame count (14 or 25).
2. **VAE Latent Encoding** [`Encoding`]: Encodes input image into latent space as the initial conditioning anchor.
3. **Spatio-Temporal Denoising** [`Denoising`]: 3D UNet denoises video latents across time and space simultaneously.
4. **Temporal VAE Decoding** [`Decoding`]: Decodes 3D latent tensor into sequence of high-resolution RGB video frames.
5. **MP4 Video Export** [`Delivery`]: Encodes frames into smooth MP4 video file ready for download.

## Key Capabilities

- **Image-to-Video Animation** (`I2V`): Turn still portraits, landscape photography, and digital art into realistic video clips.
- **Configurable Motion Intensity** (`Motion`): Adjust motion bucket ID to create subtle breathing motion or high-speed dynamic action.
- **Temporal Coherence** (`Coherence`): Maintains object identity and structure smoothly across all generated video frames.
- **ComfyUI & Diffusers Native Support** (`Ecosystem`): Execute SVD workflows inside ComfyUI or Python `diffusers` scripts.
- **Frame Interpolation Compatibility** (`Interpolation`): Interpolate generated 25 frames to 60fps smooth video using RIFE.
- **Open Weights Availability** (`Open Weights`): Run privately on consumer GPUs with 16GB+ VRAM.

## Integration & Deployment Topology

SVD runs via ComfyUI, Hugging Face `diffusers` (`pip install diffusers`), and Stability AI API.

## Production Use Cases

- **Photo & Art Animation** (`Animation`): Animate still artwork, historical photographs, and digital paintings with cinematic motion.
- **E-Commerce Product Showcases** (`E-Commerce`): Convert static product photography into rotating 3D video showcases.
- **Video Background Generation** (`Video`): Generate looping cinematic ambient backgrounds for streaming and web design.
- **Generative Video Research** (`Research`): Advance open-source spatio-temporal video diffusion research and fine-tuning.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://stability.ai/stable-video](https://stability.ai/stable-video) |
| 📦 GitHub | [https://github.com/Stability-AI/generative-models](https://github.com/Stability-AI/generative-models) |
| 📚 Documentation | [https://huggingface.co/stabilityai/stable-video-diffusion-img2vid-xt](https://huggingface.co/stabilityai/stable-video-diffusion-img2vid-xt) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
