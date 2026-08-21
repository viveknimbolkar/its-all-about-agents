---
name: AudioCraft
slug: audiocraft
category: Creative
description: Meta AI deep learning library and agent suite for audio generation, sound effects, and music.
creator: Meta AI Research
frameworks:
  - Generative Audio Suite
technologies:
  - Python
  - PyTorch
  - EnCodec
  - MusicGen
  - AudioGen
tags:
  - creative
  - audio
  - music
  - sound-effects
  - meta
status: active
openSource: true
website: https://audiocraft.metademolab.com
github: https://github.com/facebookresearch/audiocraft
documentation: https://github.com/facebookresearch/audiocraft#readme
featured: true
---

# AudioCraft

> Meta AI deep learning library and agent suite for audio generation, sound effects, and music.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Creative |
| **Creator / Org** | Meta AI Research |
| **Primary Language** | Python |
| **Framework** | Generative Audio Suite |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Voice & Audio Stream |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `audiocraft` |

## Executive Overview & Architecture

**AudioCraft** is Meta AI's state-of-the-art open-source PyTorch library for deep learning audio generation. AudioCraft unifies three breakthrough generative models: **MusicGen** (high-fidelity music generation from text prompts), **AudioGen** (realistic sound effects generation), and **EnCodec** (neural audio compression codec).

## Core Architectural Pillars

- **EnCodec Neural Audio Compression** (`EnCodec`): High-fidelity neural audio codec that compresses raw audio waveforms into discrete acoustic tokens.
- **Autoregressive Transformer Music Generation** (`MusicGen`): Single-stage autoregressive transformer operating over quantized audio codebooks for music synthesis.
- **Controllable Melody Conditioning** (`Melody Control`): Condition generated music on reference melodies, whistling, or hummed audio tracks.
- **Open Weights & Code (MIT)** (`Open Source`): Created by Meta AI Research and released under permissive open-source license.

## 5-Stage Execution Lifecycle

1. **Text Prompt / Melody Ingestion** [`Input`]: User enters prompt (e.g. 'lo-fi hip hop beat with smooth saxophone') and optional audio melody.
2. **Acoustic Token Prediction** [`Inference`]: MusicGen transformer predicts discrete acoustic tokens matching the prompt.
3. **EnCodec Waveform Synthesis** [`Decoding`]: EnCodec neural decoder converts predicted tokens into raw stereo audio waveforms.
4. **Audio Post-Processing** [`Audio`]: Normalizes audio levels and exports 32kHz high-fidelity WAV audio.
5. **Audio File Delivery** [`Delivery`]: Returns audio file or streaming playback buffer to user.

## Key Capabilities

- **Text-to-Music Synthesis (MusicGen)** (`Music Gen`): Generate diverse music genres, tempos, and instruments from text descriptions.
- **Text-to-Sound Effects (AudioGen)** (`Sound Effects`): Generate realistic environmental sound effects (dog barking, sirens, thunder).
- **Melody-Conditioned Generation** (`Melody`): Guide generated music with reference audio tracks while altering instruments and genre.
- **High-Fidelity Audio Compression** (`Compression`): Compress audio up to 10x smaller than MP3 without perceptual quality loss.
- **Pre-Trained Weights on Hugging Face** (`Weights`): Available in small, medium, and large model sizes for consumer and server GPUs.
- **Python PyTorch Library** (`PyTorch`): Easy-to-use Python API for integrating audio generation into applications.

## Integration & Deployment Topology

AudioCraft installs via pip (`pip install audiocraft`). It runs on PyTorch with CUDA or Apple Silicon acceleration.

## Production Use Cases

- **Game Soundtrack & SFX Generation** (`Gaming`): Generate original background music and sound effects for video games.
- **Royalty-Free Video Background Music** (`Video Production`): Produce custom background music tracks tailored to video pacing.
- **Music Production Prototyping** (`Music`): Explore novel musical arrangements, chord progressions, and beats rapidly.
- **Academic Neural Audio Research** (`Research`): Advance generative audio modeling and acoustic tokenization architectures.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://audiocraft.metademolab.com](https://audiocraft.metademolab.com) |
| 📦 GitHub | [https://github.com/facebookresearch/audiocraft](https://github.com/facebookresearch/audiocraft) |
| 📚 Documentation | [https://github.com/facebookresearch/audiocraft#readme](https://github.com/facebookresearch/audiocraft#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
