---
name: FLUX.1
slug: flux
category: Creative
description: State-of-the-art 12B parameter open-weights text-to-image foundation suite by Black Forest Labs.
creator: Black Forest Labs
frameworks:
  - Flow Matching Image Synthesis Pipeline
technologies:
  - Python
  - PyTorch
  - Flow Matching
  - ComfyUI / Diffusers
tags:
  - creative
  - text-to-image
  - diffusion
  - flow-matching
  - open-weights
status: active
openSource: true
website: https://blackforestlabs.ai
github: https://github.com/black-forest-labs/flux
documentation: https://docs.bfl.ml
featured: true
---

# FLUX.1

> State-of-the-art 12B parameter open-weights text-to-image foundation suite by Black Forest Labs.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Creative |
| **Creator / Org** | Black Forest Labs |
| **Primary Language** | Python |
| **Framework** | Flow Matching Image Synthesis Pipeline |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Web GUI |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `flux` |

## Executive Overview & Architecture

**FLUX.1** is a state-of-the-art 12-billion parameter rectified flow transformer image generation model developed by Black Forest Labs (founded by the original creators of Stable Diffusion). FLUX.1 sets new visual standards in image quality, complex prompt adherence, photorealistic human anatomy, and precise text rendering inside generated images.

## Core Architectural Pillars

- **12B Parameter Flow Transformer Core** (`12B Transformer`): Built on hybrid multimodal and parallel diffusion transformer blocks with 12 billion parameters.
- **Rectified Flow Matching Formulation** (`Flow Matching`): Uses rectified flow matching instead of traditional diffusion for faster sampling and sharper details.
- **Flawless Text & Typography Rendering** (`Typography`): Renders legible, spelled-correct text on signs, t-shirts, packaging, and logos.
- **Three-Tier Model Family (Schnell, Dev, Pro)** (`Model Tiers`): Available in Schnell (4-step ultra-fast), Dev (open weights), and Pro (cloud API) tiers.

## 5-Stage Execution Lifecycle

1. **Text Prompt Ingestion** [`Input`]: User enters prompt with desired scene, lighting, and embedded text.
2. **T5 & CLIP Dual Text Encoding** [`Encoding`]: Encodes prompt using T5-XXL and CLIP-L text encoders for deep semantic understanding.
3. **Rectified Flow Sampling** [`Sampling`]: Iteratively denoises latent representation across 4 (schnell) to 28 (dev) steps.
4. **VAE Latent Decoding** [`Decoding`]: Decodes 16-channel latent space into full-resolution RGB image.
5. **High-Resolution Image Delivery** [`Delivery`]: Outputs crisp, artifact-free image to user.

## Key Capabilities

- **Photorealistic Image Generation** (`Photorealism`): Generates skin textures, natural lighting, and photorealistic human hands flawlessly.
- **Accurate In-Image Text Rendering** (`Text Rendering`): Spells complex words and phrases accurately inside image scenes.
- **Complex Multi-Subject Prompt Adherence** (`Prompt Adherence`): Follows intricate multi-subject prompts with correct spatial relationships.
- **Ultra-Fast 4-Step Schnell Mode** (`Speed`): Generate high-resolution images in under 1 second using FLUX.1 [schnell].
- **Open Weights on Hugging Face** (`Open Weights`): FLUX.1 [dev] and [schnell] weights are freely available for local GPU execution.
- **ComfyUI & Diffusers Integration** (`Ecosystem`): Native support across ComfyUI, Hugging Face Diffusers, and WebUI tools.

## Integration & Deployment Topology

FLUX.1 runs locally via ComfyUI, Hugging Face `diffusers` (`pip install diffusers`), and cloud APIs (Replicate, Fal.ai, Together AI).

## Production Use Cases

- **Advertising & Marketing Visuals** (`Marketing`): Create high-end product ad visuals with perfectly spelled brand slogans and packaging.
- **Photorealistic Portrait Generation** (`Portraits`): Generate photorealistic human portraits with authentic skin pores and lighting.
- **Graphic Design & Typography Assets** (`Design`): Generate posters, album covers, and logos with crisp embedded typography.
- **Concept Art & Visual Development** (`Concept Art`): Explore film and game concept art with complex architectural compositions.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://blackforestlabs.ai](https://blackforestlabs.ai) |
| 📦 GitHub | [https://github.com/black-forest-labs/flux](https://github.com/black-forest-labs/flux) |
| 📚 Documentation | [https://docs.bfl.ml](https://docs.bfl.ml) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
