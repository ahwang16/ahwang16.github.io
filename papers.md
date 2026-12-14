---
layout: default
title: Papers
---
<h1 style="text-align: center;">Papers</h1>

I was a human-AI interaction researcher in a recent past life. During my PhD in particular, I focused on how we can integrate raw generative AI capabilities into useful, intuitive products/interfaces. To that end, my research spanned prototype-driven user research as well as principled approaches to leveraging LLMs.

This section includes a list of my major publications, articles, and preprints, with the most recent first. Each page includes links to slide decks, demos, videos, and other resources when available. For my full publication record, visit my <a href="https://scholar.google.com/citations?user=Tb-h12kAAAAJ&hl=en">Google Scholar</a>.

<div style="display: flex; flex-direction: column; row-gap: 2vmin;">
    {% for post in site.posts %}
        {% if post.path contains 'papers' %}
            {% unless post.hide %}
                <div style="display: flex; align-items: center; column-gap: 3%;">
                    <img src="{{ post.thumbnail }}" alt="" style="object-fit: scale-down; height: auto; width: 20%;">
                    <div style="display: flex; flex-direction: column; align-items: flex-start;">
                        <h2><a href="{{ post.url }}">{{ post.title }}</a></h2>
                        <p>{{ post.authors }}</p>
                        <p>{{ post.venue }}. {{ post.pubdate | date: "%b %d, %Y" }}.</p>
                    </div>
                </div>
            {% endunless %}
        {% endif %}
    {% endfor %}
</div>
