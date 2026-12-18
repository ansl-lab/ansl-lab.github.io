---
meta_description: "Explore Seungjun Shin’s research, publications, industry experience, patents, and awards at the AI-Native Systems Lab."
layout: page
title: "Seungjun Shin, Ph.D."
hide_header: true
permalink: /professor/
nav: false
nav_order: 2
---

<header class="d-flex flex-column flex-md-row align-items-center text-center text-md-left">
  <img class="rounded mb-3 mb-md-0 mr-md-4" src="{{ '/assets/img/prof_shin.jpeg' | relative_url }}" width="154" height="198" alt="Seungjun Shin">
  <div>
    <h1 class="h3 font-weight-bold mb-2">{{ page.title }} <small class="text-nowrap" lang="ko">(신승준)</small></h1>
    <p class="mb-1">Assistant Professor<span class="d-none d-md-inline"> · </span><a class="d-block d-md-inline text-nowrap" href="{{ '/' | relative_url }}">AI-Native Systems Lab (ANSL)</a></p>
    <p class="mb-2">
      Division of Artificial Intelligence Engineering<br>
      Sookmyung Women’s University
    </p>
    <p class="mb-1">
      <a href="mailto:seungjun@sookmyung.ac.kr" aria-label="Email Seungjun Shin at seungjun@sookmyung.ac.kr">Email</a> ·
      <a class="text-nowrap" href="https://scholar.google.com/citations?hl=ko&amp;user={{ site.data.socials.scholar_userid }}">Google Scholar</a> ·
      <a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}/">LinkedIn</a>
    </p>
    <p class="mb-0">Office: <span lang="ko">수련교수회관 314호</span></p>
  </div>
</header>

<div class="professor-profile">
  <section>
    <h2 id="research">Research</h2>
    <div>
      <p>Seungjun Shin leads the AI-Native Systems Lab at Sookmyung Women’s University. He studies how to reduce the computation and memory needed to run language and multimodal models. His research also covers video representation, neural compression, and signal processing.</p>
      <nav aria-label="Profile sections">
        <a href="#selected-publications">Publications</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#patents">Patents</a>
        <a href="#honors">Honors</a>
      </nav>
    </div>
  </section>

  <section>
    <h2 id="selected-publications">Selected Publications</h2>
    <div class="publications">
      <p class="author-key">
        <span><sup>*</sup> Equal contribution</span>
        <span><sup>†</sup> Corresponding author</span>
      </p>
      {% bibliography --query @*[profile=true] --group_by none %}
      <a href="{{ '/publications/' | relative_url }}">View all publications →</a>
    </div>
  </section>

  <section>
    <h2 id="experience">Professional Experience</h2>
    <dl>
      <dt>Sookmyung Women’s University</dt>
      <dd>Assistant Professor</dd>
      <dt>TwelveLabs</dt>
      <dd>Research Scientist · Video-language models</dd>
      <dt>Samsung Electronics (SAIT / S.LSI)</dt>
      <dd>AI Researcher · Autonomous driving, neural codecs, and AI systems</dd>
      <dt>LG Display</dt>
      <dd>AI Researcher · AI Algorithm Task</dd>
    </dl>
  </section>

  <section>
    <h2 id="education">Education</h2>
    <dl>
      <dt>POSTECH</dt>
      <dd>Ph.D. in Electrical Engineering (Integrated M.S./Ph.D.)<br>Advised by Woo-Jin Song</dd>
      <dt>POSTECH</dt>
      <dd>B.S. in Electrical Engineering</dd>
    </dl>
  </section>

  <section>
    <h2 id="patents">Patents</h2>
    <div>
      <h3>Granted Patents</h3>
      <ul>
        <li>Apparatus and method for implicit neural video representation<br><strong>US 12,720,083 B2</strong> (2026)</li>
        <li>Method and apparatus with region of interest extraction<br><strong>US 12,536,765 B2</strong> (2026)</li>
        <li>Image segmentation method and device (one patent family)<br>
          <strong>US 12,229,965 B2</strong> (2025) · <strong>EP 4,125,054 B1</strong> (2026) · <strong>JP 7,948,512 B2</strong> (2026)
        </li>
        <li>Deep learning-based sensor information fusion<br><strong>KR 10-2072757 B1</strong> (2020)</li>
      </ul>
      <h3>Selected Published Patent Applications</h3>
      <ul>
        <li>KV cache data compression for transformer-based language models<br><strong>US 2026/0228532 A1</strong></li>
        <li>Token position information augmentation<br><strong>US 2026/0178621 A1</strong></li>
        <li>Large language model compression<br><strong>US 2026/0119874 A1</strong></li>
        <li>Memory usage reduction for large language models<br><strong>US 2026/0087348 A1</strong></li>
      </ul>
    </div>
  </section>

  <section>
    <h2 id="honors">Honors &amp; Awards</h2>
    <ul>
      <li><strong>Samsung Best Paper Award</strong><br>Bronze Prize (2025) · Silver Prize (2020)</li>
      <li><strong>Continual Learning Challenge for CVPR Workshop</strong><br>1st Place, Supervised Learning Track (2021)</li>
      <li><strong>Dongbu Cultural Foundation Scholarship</strong><br>2010 and 2011</li>
    </ul>
  </section>
</div>
