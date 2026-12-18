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

  <section id="research-projects">
    <h2>Research Projects</h2>
    <dl>
      <dt>Developing models to detect abnormal grain growth (AGG) and cracks in carburized steel</dt>
      <dd>Korea Institute of Materials Science</dd>
      <dt>Advising on the development of X-ray image stitching software</dt>
      <dd>Pohang Accelerator Laboratory</dd>
      <dt>Reducing memory use in long-context LLM inference through adaptive KV cache restoration</dt>
      <dd>National Research Foundation of Korea</dd>
    </dl>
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
