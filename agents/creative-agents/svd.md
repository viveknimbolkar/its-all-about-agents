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

## Overview

Stable Video Diffusion (SVD) is an open-weights latent video generation model created by Stability AI. By training temporal attention layers on top of high-resolution 2D diffusion models, SVD synthesizes smooth 25-frame video animations from a single source image, respecting realistic camera motion, 3D physics, and lighting consistency.

## Capabilities

- ✅ High-resolution image-to-video generation (576x1024 at 14/25 frames)
- ✅ Motion bucket controls regulating subtle camera pan vs. dynamic action
- ✅ Open weights available on Hugging Face for local GPU deployment
- ✅ ComfyUI node ecosystem integration for multi-pass video generation
- ✅ Temporal attention ensuring consistent object identity across frames

## Use Cases

- **Still Photography Animation**: Animate product catalog images, portraits, and landscapes into dynamic video clips.
- **Visual Effects & Concept Art**: Generate cinematic camera fly-throughs for film and game concept pitches.
- **Social Media Content Creation**: Convert static graphics and digital illustrations into looping video reels.
