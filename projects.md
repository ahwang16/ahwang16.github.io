---
layout: default
title: Projects
---

<style>
    .wrapper {
        width: min(100% - 4rem, 1400px);
        margin-inline: auto;
        max-width: 80%;
    }

    .featured {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 2rem;
        align-items: stretch;
        margin-bottom: 1rem;
    }

    .project {
        display: flex;
        flex-direction: column;
        min-width: 0;
        background: #fff;
        border: 1px solid #E4E1D8;
        border-radius: 16px;
        overflow: hidden;
        transition: border-color .15s ease, transform .15s ease;
    }

    .project:hover {
        border-color: #B9B4A6;
        transform: translateY(-2px);
        text-decoration: none;
        color: inherit;
    }

    .project__content {
        display: flex;
        flex: 1;
        flex-direction: column;
        padding: 1rem;
    }

    .project__eyebrow {
        display: inline-block;
        align-self: flex-start;
        font-size: 0.7rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        background: #E6F1FB;
        color: #0C447C;
        border-radius: 20px;
        padding: 4px 10px;
        margin-bottom: 0.75rem;
        text-decoration: none;
    }

    .project__eyebrow--research { background: #EEEDFE; color: #3C3489; }
    .project__eyebrow--evaluation { background: #EAF3DE; color: #27500A; }
    .project__eyebrow--product { background: #E6F1FB; color: #0C447C; }
    .project__eyebrow--play { background: #FBE8F7; color: #7D2A6E; }
    .project__eyebrow--information { background: #FDEEE6; color: #8A3413; }

    .project__image-placeholder {
        width: 100%;
        aspect-ratio: 16 / 10;
        /* background: #EEECE6; */
    }

    .project__title {
        /* font-family: 'Fraunces', serif; */
        font-weight: 560;
        /* font-size: 1.05rem; */
        line-height: 1.3;
        color: #1B1D22;
        margin: 0 0 0.5rem;
        min-height: calc(1.3em * 2);
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
    }

    .project__summary {
        font-size: 0.9rem;
        color: #63625B;
        line-height: 1.6;
        margin: 0;
        padding-bottom: 0.6rem;
    }

    .project__skills {
        margin-top: auto;
        margin-bottom: 0;
        padding-top: 0.6rem;
        border-top: 1px solid #EEECE4;
        font-size: 0.75rem;
        color: #8A8880;
    }

    @media (max-width: 1000px) {
        .featured {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 640px) {
        .wrapper {
            width: min(100% - 2rem, 1400px);
        }

        .featured {
            grid-template-columns: 1fr;
            gap: 2.5rem;
        }
    }
</style>

<div class="wrapper">
  <h1 style="text-align: center;">Projects</h1>
  <h2 style="text-align: center;">Featured Work</h2>
    <p style="text-align: center;">My most significant projects, mostly from my PhD.</p>

  <div class="featured">

    {% for post in site.posts %}
      {% if post.path contains 'projects' %}
        {% unless post.hide or post.playground %}
          <a class="project" href="{{ post.url }}">
              <img src="{{ post.thumbnail }}" alt="{{ post.title }}">
              <!-- <div class="project__eyebrow--{{ post.eyebrow_label }} project__image-placeholder"></div> -->
            <div class="project__content">
                {% if post.project_type %}
                    <span class="project__eyebrow project__eyebrow--{{ post.eyebrow_label }}">{{ post.project_type }}</span>
                {% endif %}
                <h3 class="project__title">{{ post.title_html | default: post.title }}</h3>
                <p class="project__summary">{{ post.summary }}</p>
                <p class="project__skills">{{ post.skills }}</p>
            </div>
          </a>
        {% endunless %}
      {% endif %}
    {% endfor %}
  </div>


<h2 style="text-align: center;">Playground</h2>
<p style="text-align: center;">Smaller experiments, prototypes, and ideas I’ve explored for fun.</p>

  <div class="featured">
    {% for post in site.posts %}
      {% if post.path contains 'projects' %}
        {% if post.playground and post.hide != true %}
          <a class="project" href="{{ post.url }}">
              <img src="{{ post.thumbnail }}" alt="{{ post.title }}">
              <!-- <div class="project__eyebrow--{{ post.eyebrow_label }} project__image-placeholder"></div> -->
            <div class="project__content">
                {% if post.project_type %}
                    <span class="project__eyebrow project__eyebrow--{{ post.eyebrow_label }}">{{ post.project_type }}</span>
                {% endif %}
                <h3 class="project__title">{{ post.title_html | default: post.title }}</h3>
                <p class="project__summary">{{ post.summary }}</p>
                <p class="project__skills">{{ post.skills }}</p>
            </div>
          </a>
        {% endif %}
      {% endif %}
    {% endfor %}
  </div>

</div>