---
meta_title: "AI-Native Systems Lab (ANSL) | Sookmyung Women’s University"
layout: default
title: About
permalink: /
announcements:
  limit: 6
---

<div class="lab-home">
  <header>
    <h1>{{ site.title }}</h1>
    <p class="affiliation">Division of Artificial Intelligence Engineering, Sookmyung Women’s University</p>
    <p class="intro">We develop efficient AI models and systems, with a focus on large language models, multimodal intelligence, and signal processing.</p>
    <p>Directed by <a href="{{ '/professor/' | relative_url }}">Prof. Seungjun Shin</a></p>
  </header>

  <section id="research">
    <h2>Research Areas</h2>
    <ul class="lab-grid">
      <li>
        <h3>Efficient AI Systems</h3>
        <p>LLM inference, KV cache compression, token pruning, and on-device AI</p>
      </li>
      <li>
        <h3>Multimodal Intelligence</h3>
        <p>Vision-language models, video understanding, speech and audio processing</p>
      </li>
      <li>
        <h3>AI for Creative Media &amp; Security</h3>
        <p>AI-assisted music post-production, deepfake detection and prevention</p>
      </li>
      <li>
        <h3>Applied AI &amp; Signal Processing</h3>
        <p>Industrial anomaly detection, neural codecs, and AI-native communications</p>
      </li>
    </ul>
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
