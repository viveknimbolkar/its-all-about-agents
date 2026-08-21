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

## Overview

WhisperX is an open-source speech recognition agent that supercharges OpenAI's Whisper with word-level phonetic forced alignment, speaker diarization (who spoke when), and batch inference acceleration via CTranslate2 (up to 70x real-time speed).

## Capabilities

- ✅ 70x real-time speech transcription via CTranslate2 and VAD preprocessing
- ✅ Word-level precision timestamp alignment using phoneme models
- ✅ Multi-speaker diarization and speaker labeling (PyAnnote)
- ✅ Multi-language audio transcription and translation
- ✅ Subtitle subtitle generation (.srt, .vtt, .json)

## Use Cases

- **Automated Video Subtitling**: Generate word-accurate animated subtitles for social media videos.
- **Meeting Transcription & Speaker Identification**: Transcribe multi-participant corporate calls with exact speaker labels.
- **Audio Dataset Preprocessing**: Align long-form voice recordings for text-to-speech model training.
