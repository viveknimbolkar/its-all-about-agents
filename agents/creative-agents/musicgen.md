---
name: MusicGen
slug: musicgen
category: Creative
description: Meta's AI model for generating high-quality music from text descriptions.
creator: Meta AI (FAIR)
frameworks:
  - Audiocraft
technologies:
  - Python
  - PyTorch
tags:
  - creative
  - music-generation
  - audio
  - text-to-music
status: active
openSource: true
github: https://github.com/facebookresearch/audiocraft
documentation: https://github.com/facebookresearch/audiocraft#readme
featured: false
---

# MusicGen

> Meta's AI model for generating high-quality music from text descriptions.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Creative |
| **Creator / Org** | Meta AI (FAIR) |
| **Primary Language** | Python |
| **Framework** | Audiocraft |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Voice & Audio Stream |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `musicgen` |

## Executive Overview & Architecture

**MusicGen** is Meta AI's flagship open-source music generation model from the AudioCraft suite. MusicGen generates high-quality 32kHz stereo music from text descriptions (e.g. '90s rock guitar solo with energetic drums') or conditioned on an existing audio melody.

## Core Architectural Pillars

- **Autoregressive Music Transformer** (`Music Core`): Trained on 20,000 hours of licensed music to predict acoustic tokens matching text prompts.
- **Melody-Conditioned Synthesis** (`Melody`): Condition generated music on a hummed melody or reference audio track.
- **Stereo 32kHz EnCodec Output** (`Stereo Audio`): Synthesizes wide stereo audio with rich acoustic fidelity across all frequency ranges.
- **Open Weights & Commercial License** (`Open Weights`): Model weights freely available on Hugging Face (Small, Medium, Large, Melody).

## 5-Stage Execution Lifecycle

1. **Text Prompt Entry** [`Prompt`]: User enters prompt specifying genre, tempo, instruments, and mood.
2. **T5 Text Encoding** [`Encoding`]: Encodes prompt into musical semantic embeddings using T5 model.
3. **Transformer Acoustic Sampling** [`Sampling`]: Autoregressively generates acoustic codebook tokens across 4 parallel codebooks.
4. **EnCodec Audio Synthesis** [`Synthesis`]: Decodes acoustic tokens into high-fidelity 32kHz stereo WAV audio.
5. **Audio Playback & Download** [`Delivery`]: Delivers generated audio track ready for music production.

## Key Capabilities

- **Controllable Text-to-Music** (`Music Gen`): Specify instruments, tempo (BPM), musical key, genre, and mood in text prompts.
- **Melody-Guided Generation** (`Melody Guided`): Upload a melody audio clip to dictate the melodic structure while changing the style.
- **Stereo Soundstage** (`Stereo`): Produces immersive stereo separation across left and right audio channels.
- **High Token Generation Speed** (`Performance`): Faster than real-time music generation on modern GPUs.
- **Continuation & Looping** (`Looping`): Extend existing audio tracks or create seamless looping background music.
- **Open Source PyTorch** (`PyTorch`): Integrates easily into Python applications via AudioCraft and Hugging Face.

## Integration & Deployment Topology

MusicGen is available via AudioCraft (`pip install audiocraft`), Hugging Face `transformers`, and web demos.

## Production Use Cases

- **Video & Podcast Background Scores** (`Content Creation`): Generate customized background music matching the exact duration and mood of videos.
- **Video Game Dynamic Soundtracks** (`Gaming`): Generate adaptive music tracks for video game environments and boss battles.
- **Music Producer Beat Ideation** (`Music Production`): Generate novel chord progressions, synth leads, and drum loops for music production.
- **Custom Advertising Jingles** (`Advertising`): Generate catchy, royalty-free musical jingles for brand marketing campaigns.

## Links & Resources

| Resource | Link |
|----------|------|
| 📦 GitHub | [https://github.com/facebookresearch/audiocraft](https://github.com/facebookresearch/audiocraft) |
| 📚 Documentation | [https://github.com/facebookresearch/audiocraft#readme](https://github.com/facebookresearch/audiocraft#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
