---
title: "Designing an AI-Assisted Reading Experience"
summary: "Complex papers scatter related ideas across text, figures, and captions. I built an AI reading prototype that makes those relationships navigable without open-ended chat and improved quiz performance in a between-subjects study."
skills: "AI prototyping · UX research · LLM integration · Usability studies"
project_type: HCI Research
eyebrow_label: research
layout:  post
thumbnail: /assets/images/project_thumbnails/1_research.svg
category: projects
---

<style>
    figcaption {
        font-weight: bold;
    }
    caption {
        font-weight: bold;
    }
    iframe {
        width: 100%;
        aspect-ratio: 16 / 9;
    }
</style>

Reading a research paper involves a lot of scrolling. What if the details you needed came to you instead?

This post walks through my 2026 arXiv preprint "<a href="https://arxiv.org/abs/2602.16895" target="_blank" rel="noopener noreferrer">Connecting the Dots: Surfacing Structure in Documents through AI-Generated Cross-Modal Links</a>," which grew out of my <a href="/papers/dissertation">PhD dissertation</a>. The <a href="/papers/connecting-the-dots">abstract and demo video</a> are also available, and you can <a href="/assets/demos/reading-interface/" target="_blank" rel="noopener noreferrer">try the prototype</a> in your browser.

Disclosure: This post was written by Claude with my supervision.

<figure>
  <img src="/assets/files/project_articles/hci_research/overview.png" alt="Simplified drawing of the reading interface. Purple figure points sit on a graph and purple highlights mark phrases in the text. A reference panel to the right shows a copy of the graph, a description, and related passages. A visual index of figure thumbnails runs along the far right.">
  <figcaption>Our prototype connects details in figures to details in the text, then gathers them in one place.</figcaption>
</figure>

**Try the demo!** You can <a href="/assets/demos/reading-interface/" target="_blank" rel="noopener noreferrer"><strong>try the prototype yourself</strong></a> on the paper from our user studies. It works best on a laptop or larger screen.

# Understanding Reading Challenges
Research papers rarely explain an idea all in one place. A diagram might appear on one page, the paragraph that explains it on another, and an important caveat in the appendix. Readers have to find these pieces and put them together on their own.

To see how this plays out, I invited ten researchers from fields like physics, history, and computer science to the lab. Each person brought a paper of their choice and read it as they normally would while thinking aloud. We then talked about how they read and what they find difficult.

<table>
  <caption>Challenges participants faced when reading research papers.</caption>
  <thead>
    <tr>
      <th>#</th>
      <th>Challenge</th>
      <th>Description</th>
      <th>Representative Observation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td><strong>Fragmentation</strong></td>
      <td>Figures are far away from the text that explains them.</td>
      <td>Figures “cannot be read alone because the prose indicates why they matter.” (F2)</td>
    </tr>
    <tr>
      <td>2</td>
      <td><strong>Complexity</strong></td>
      <td>Figures are dense, with many components, unclear notation, or ambiguous labels.</td>
      <td>When a figure was unclear, there was “no base case to fall back on.” (F2)</td>
    </tr>
    <tr>
      <td>3</td>
      <td><strong>Interpretation</strong></td>
      <td>The point of a figure is unclear, even when its contents are readable.</td>
      <td><em>F2 and F3 were unsure about basic cues, like which side of a graph represented improvement.</em></td>
    </tr>
  </tbody>
</table>

These challenges make each other worse. A confusing figure sends readers back to the text, where they have to search for the right passage and then find their way back. All of that searching takes attention away from understanding the paper.

# Designing AI Augmentation
An obvious way to add AI to a paper is to put a chatbot next to it. Chat is flexible, but it asks readers to know what they are missing and how to ask for it. It also pulls them out of the document. I wanted to bring out the connections that were already there, right where people were reading.

Our framework has two building blocks. **Entities** are small, meaningful pieces of a document, like a line in a graph, a box in a diagram, or a claim in a paragraph. **Links** are the relationships between them, like a sentence that explains the box.

I turned this framework into a working prototype that augments the HTML version of papers in the ACM Digital Library.

<table>
  <caption>Main features of the reading interface.</caption>
  <thead>
    <tr>
      <th>#</th>
      <th>Feature</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td><strong>Figure Points</strong></td>
      <td>Clickable points that mark the key elements of a figure.</td>
    </tr>
    <tr>
      <td>2</td>
      <td><strong>Highlighted Phrases</strong></td>
      <td>Phrases in captions and body text that refer to those elements. Hovering over a phrase activates its point, and vice versa.</td>
    </tr>
    <tr>
      <td>3</td>
      <td><strong>Reference Panel</strong></td>
      <td>A side panel with a copy of the figure, a short AI-generated description, and links to related passages. It stays open while the user scrolls.</td>
    </tr>
    <tr>
      <td>4</td>
      <td><strong>Figure Scan</strong></td>
      <td>A step-by-step tour that focuses on one element of a figure at a time.</td>
    </tr>
    <tr>
      <td>5</td>
      <td><strong>Visual Index</strong></td>
      <td>Thumbnails of every figure, like a graphical table of contents.</td>
    </tr>
  </tbody>
</table>

<figure>
  <img src="/assets/files/project_articles/hci_research/reference_panel.png" alt="The reading interface with the reference panel in focus. The panel shows a figure with one point selected, a description under the heading Tell me more about this, and two passages under the heading Direct references.">
  <figcaption>The reference panel after clicking on a point in a figure from <a href="https://doi.org/10.1145/3613904.3642782" target="_blank" rel="noopener noreferrer">Duan et al. (2024)</a>.</figcaption>
</figure>

Behind the scenes, a GPT model identifies the important elements in each figure and finds phrases that refer to them, even when the wording is different. Molmo, an open multimodal model, then locates each element in the image so that we know where to put the points. We split the work this way because neither model could do both parts well at the time. Finally, GPT writes the descriptions and finds related passages using the full paper as context.

<figure>
  <img src="/assets/files/project_articles/hci_research/pipeline.png" alt="Pipeline in five steps: extract figures, captions, and body text from a paper; identify entities with GPT; visualize entities as points with Molmo and as highlights with GPT; generate descriptions with GPT; and integrate everything into HTML.">
  <figcaption>The AI pipeline that generates points, highlights, and descriptions for a paper.</figcaption>
</figure>

The design changed a lot through prototyping. Too many points made figures harder to read, so we kept only the most important ones. We had also planned for generated descriptions to replace the original captions during a figure scan, but pilot participants still wanted to see the authors' words. We decided that AI should supplement the paper, not replace it.

<iframe src="https://www.youtube.com/embed/5t7xdtUqXBw?si=MkCftCrX53uia7D1" title="Demo of the reading interface" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

# Testing Our Prototype
I evaluated the prototype in two stages: first to learn whether it was usable, then to measure whether it helped.

**Usability study.** Fourteen participants, mostly researchers in HCI and related fields, read a paper with our prototype while thinking aloud. Most of them (8 of 14) used the reference panel to view figures and text side by side. The visual index, which I had thought of as a simple navigation feature, also gave some readers a “bird's-eye view” of the paper. Participants even used the passage links to check the AI-generated descriptions against the original text, which we had not expected.

They also showed us what to fix. Some figures were still too cluttered, and some descriptions were generic or repetitive. We removed unnecessary points, regenerated the descriptions with a newer model, and connected the figure scan to the reference panel before moving on.

<figure>
  <img src="/assets/files/project_articles/hci_research/figure_scan.png" alt="The reading interface with a figure scan in focus. A single point is visible on the figure, and a description of that element appears in a box below the caption.">
  <figcaption>A figure scan shows one element at a time, with a description below the original caption.</figcaption>
</figure>

**Comparative study.** Next, 18 engineering students read the same research paper, half with our prototype and half with a baseline that had the same layout but none of our features. Everyone had 25 minutes to read and complete an open-book quiz with ten short-answer questions. Two external annotators scored the answers with a rubric. We also measured how long each question took and how demanding the task felt. Before these sessions, 38 pilot participants helped us refine the quiz and procedure.

# What We Learned
Participants who used our prototype gave significantly better answers. About 62% of scores were full credit, compared to about 35% with the baseline. The share of scores for incorrect answers dropped from about 19% to 7%.

<figure>
  <img src="/assets/files/project_articles/hci_research/results.png" alt="Stacked bar chart of quiz scores by condition. Compared to the baseline, the experimental condition has a larger proportion of fully correct responses and smaller proportions of partially correct and incorrect responses.">
  <figcaption>Quiz responses scored as incorrect (0), partially correct (1), or fully correct (2).</figcaption>
</figure>

**Distance matters.** The improvement was clearest when the details needed for an answer were two or four paragraphs away from the figure. The benefit seemed to disappear when they were very far apart. One question depended on a figure in the appendix, 62 paragraphs away, and only one of the 18 participants received full credit from both annotators. That person was using our prototype and spotted the missing detail in the reference panel.

**Better answers did not come with a measurable cost.** We found no significant difference in time or perceived cognitive load, even though our prototype added an average of 7 points per figure and 116 highlighted phrases to the paper. With a sample this small, we cannot say that the two conditions were equivalent, only that we did not find evidence of a tradeoff.

**Finding information became easier.** Six of nine baseline participants described difficulty finding the right information, and five reported a lot of scrolling. In contrast, seven of nine participants with our prototype named figure points as the most helpful feature:

> “Whenever a question referenced something like, for example, Figure 1 Box 2, I can easily go to Figure 1, Box 2, click the purple circle there, and then be able to get the direct information I need.” (PE2)

Not every feature was a hit. The pop-out and zoomable figures received the lowest ratings, and reactions to figure scans were mixed. Participants in both groups also wished for summaries, and some wanted to talk to a language model directly. Leaving out chat helped us focus on what else AI can do for readers, but the two could work well together.

This was also a short session with one HCI paper and a fairly similar group of students. I would love to see how these ideas hold up with other kinds of documents, a wider range of readers, and the messiness of everyday reading.

# On the Future of AI Integrations
In a very quickly approaching future, I believe that the most important questions in AI will be ones of design. The hardest work will be in figuring out how our tools can be more intuitive, efficient, effective, and useful.

This project is one example of what that can look like. The models did a huge amount of work behind the scenes, but readers never had to write a prompt. They pointed at what they wanted to understand, and the paper itself had more to say.
