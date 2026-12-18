---
layout: default
title: About
permalink: /
announcements:
  limit: 5
---

<div class="lab-home">
  <header>
    <h1>{{ site.title }}</h1>
    <p class="affiliation">Division of Artificial Intelligence Engineering, Sookmyung Women’s University</p>
    <p class="intro">We develop efficient AI models and systems, with a focus on large language models, multimodal intelligence, and signal processing.</p>
    <p>Directed by <a href="{{ '/professor/' | relative_url }}">Prof. Seungjun Shin</a></p>
  </header>

  <section>
    <h2>Featured Research</h2>
    <div class="lab-grid">
      <article>
        <a class="figure-link" href="{{ '/assets/img/ansl/neoprune.png' | relative_url }}" target="_blank" rel="noopener">
          <img src="{{ '/assets/img/ansl/neoprune.png' | relative_url }}" alt="Video frames showing tokens retained by OmniZip, DASH and NEOPrune alongside a plot of WorldSense accuracy versus prefill time.">
        </a>
        <h3>NEOPrune <span>ICLR 2027</span></h3>
        <p>Training-free token pruning for efficient multimodal inference.</p>
        <div><a href="https://openreview.net/pdf?id=S6pZLDnnka">Paper</a></div>
      </article>
      <article>
        <a class="figure-link" href="{{ '/assets/img/ansl/restorekv.png' | relative_url }}" target="_blank" rel="noopener">
          <img src="{{ '/assets/img/ansl/restorekv.png' | relative_url }}" alt="Qwen3-8B benchmark comparing RULER-4K accuracy at three KV cache compression ratios and compression time for KVzip and RestoreKV variants.">
        </a>
        <h3>RestoreKV <span>arXiv Preprint</span></h3>
        <p>Recovering full-cache performance under aggressive KV cache eviction.</p>
        <div>
          <a href="https://arxiv.org/abs/2608.01247">Paper</a> ·
          <a href="https://paper.pnu-cvsp.com/RestoreKV/">Project</a> ·
          <a href="https://huggingface.co/spaces/nvidia/kvpress-leaderboard">1st Place, NVIDIA KVPress</a>
        </div>
      </article>
    </div>
  </section>

  <section id="research">
    <h2>Research Areas</h2>
    <div class="lab-grid">
      <div>
        <h3>Efficient AI Systems</h3>
        <p>LLM inference, KV cache compression, token pruning, and on-device AI</p>
      </div>
      <div>
        <h3>Multimodal Intelligence</h3>
        <p>Vision-language models, video understanding, speech and audio processing</p>
      </div>
      <div>
        <h3>AI for Creative Media &amp; Security</h3>
        <p>AI-assisted music post-production, deepfake detection and prevention</p>
      </div>
      <div>
        <h3>Applied AI &amp; Signal Processing</h3>
        <p>Industrial anomaly detection, neural codecs, and AI-native communications</p>
      </div>
    </div>
  </section>

  <section>
    <h2><a href="{{ '/news/' | relative_url }}">News</a></h2>
    {% include news.liquid limit=true %}
  </section>

  <section id="join-us">
    <h2>Join Us</h2>
    <p>Undergraduate and graduate students interested in joining the lab are welcome to email Prof. Seungjun Shin at <a href="mailto:seungjun@sookmyung.ac.kr">seungjun@sookmyung.ac.kr</a>. Please describe your research interests and attach your CV and transcripts.</p>
  </section>
</div>
