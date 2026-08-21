---
name: WhisperX
slug: whisperx
category: Creative
description: Fast automatic speech recognition agent with word-level forced alignment and speaker diarization.
creator: Max Bain
frameworks:
  - Speech Transcription & Alignment Agent
technologies:
  - Python
  - PyTorch
  - Whisper
  - PyAnnote
  - CTranslate2
tags:
  - creative
  - audio
  - speech-to-text
  - transcription
  - diarization
status: active
openSource: true
website: https://github.com/m-bain/whisperX
github: https://github.com/m-bain/whisperX
documentation: https://github.com/m-bain/whisperX#readme
featured: false
---

# WhisperX

> Fast automatic speech recognition agent with word-level forced alignment and speaker diarization.

## Specification Details

| Attribute | Value |
|-----------|-------|
| **Category** | Creative |
| **Creator / Org** | Max Bain |
| **Primary Language** | Python |
| **Framework** | Speech Transcription & Alignment Agent |
| **Autonomy Tier** | L2 Plan & Execute |
| **Interface Mode** | Voice & Audio Stream |
| **License** | Open Source (MIT/Apache) |
| **Deployment** | Self-Hosted / CLI |
| **Status** | Active |
| **Slug** | `whisperx` |

## Executive Overview & Architecture

**WhisperX** is a high-performance open-source speech recognition, word-level timestamp alignment, and speaker diarization engine built on top of OpenAI's Whisper model. Developed by researchers at Oxford and the open-source community, WhisperX achieves up to **70x real-time transcription speeds** with batched inference and phoneme-level alignment via wav2vec2.

## Core Architectural Pillars

- **Batched Faster-Whisper Inference** (`CTranslate2`): Uses CTranslate2 batched inference to achieve up to 70x real-time transcription speed on GPUs.
- **Phoneme-Level Word Alignment (wav2vec2)** (`Alignment`): Aligns word timestamps with sub-frame accuracy using phoneme recognition models.
- **PyAnnote Speaker Diarization** (`Diarization`): Separates and labels distinct speakers (Speaker 1, Speaker 2) across multi-speaker audio.
- **Voice Activity Detection (VAD) Filtering** (`VAD`): Pre-segments audio using Silero VAD to eliminate hallucinated transcriptions during silence.

## 5-Stage Execution Lifecycle

1. **Audio Ingestion & VAD Segmentation** [`VAD`]: Loads audio file and uses Silero VAD to segment speech from background silence.
2. **Batched Faster-Whisper Transcription** [`Transcription`]: Executes batched CTranslate2 inference across all speech segments simultaneously.
3. **Phoneme Alignment via wav2vec2** [`Alignment`]: Aligns transcription against audio waveform to generate millisecond word timestamps.
4. **PyAnnote Speaker Diarization** [`Diarization`]: Clusters speaker acoustic embeddings to assign speaker labels (SPEAKER_00, SPEAKER_01).
5. **JSON / SRT / VTT Delivery** [`Delivery`]: Outputs rich structured JSON with word timestamps, speaker labels, and SRT subtitles.

## Key Capabilities

- **Ultra-Fast 70x Real-Time Transcription** (`Speed`): Transcribe a 1-hour audio recording in under 60 seconds on a modern GPU.
- **Precise Word-Level Timestamps** (`Timestamps`): Get exact millisecond start and end timestamps for every individual spoken word.
- **Multi-Speaker Diarization** (`Diarization`): Accurately identifies who spoke when in panel discussions and interviews.
- **Zero Hallucination on Silence** (`Accuracy`): VAD pre-filtering prevents Whisper from hallucinating text during silent pauses.
- **Multilingual Support (99+ Languages)** (`Languages`): High-accuracy transcription and translation across 99+ languages.
- **Open Source (BSD-2-Clause)** (`Open Source`): Over 14,000 GitHub stars and the gold standard for high-performance transcription.

## Integration & Deployment Topology

WhisperX installs via pip (`pip install whisperx`). It runs on PyTorch with NVIDIA CUDA or Apple Silicon acceleration.

## Production Use Cases

- **Automated Video Subtitle & Caption Generation** (`Subtitles`): Generate word-level animated subtitles (Karaoke style) for TikTok, YouTube, and films.
- **Enterprise Meeting Transcription at Scale** (`Enterprise`): Transcribe thousands of hours of recorded corporate meetings with speaker attribution.
- **Podcast & Media Search Indexing** (`Podcasts`): Index audio podcasts with clickable word timestamps for instant search.
- **Academic & Legal Transcription** (`Legal`): Generate court and research interview transcripts with verified speaker labels.

## Links & Resources

| Resource | Link |
|----------|------|
| 🌐 Website | [https://github.com/m-bain/whisperX](https://github.com/m-bain/whisperX) |
| 📦 GitHub | [https://github.com/m-bain/whisperX](https://github.com/m-bain/whisperX) |
| 📚 Documentation | [https://github.com/m-bain/whisperX#readme](https://github.com/m-bain/whisperX#readme) |

---

*Part of [It's All About Agents](https://github.com/viveknimbolkar/its-all-about-agents)*
