---
title: "Evaluating New AI Models in Practice"
summary: "What is the first thing everyone does when a new generative AI model is released? Try it out, one example at a time. Eventually, we develop an intuition of model behavior based on informal empirical analysis. I codify this process of developing intuition based on validated research methodologies."
skills: "Model evaluation · Qualitative analysis · Framework design · Multimodal AI"
project_type: Model Evaluation
eyebrow_label: evaluation
layout:  post
thumbnail: /assets/images/project_thumbnails/3_eval.svg
# hide: true
category: projects
---

<style>
    figcaption {
        font-weight: bold;
    }
    caption {
        font-weight: bold;
    }
</style>

How can we possibly get familiar with AI models that can do seemingly anything? I try to define such a system based on formal research methods.

This post walks through my 2023 arXiv preprint "[Grounded Intuition of GPT-Vision](https://arxiv.org/abs/2311.02069)," which was published shortly before the first [OpenAI Dev Day](https://openai.com/index/new-models-and-developer-products-announced-at-devday/). It was covered by several news outlets that year, including [TechCrunch](https://techcrunch.com/2023/11/06/openai-gpt-4-with-vision-release-research-flaws/), the [Associated Press](https://apnews.com/article/chatgpt-openai-tech-showcase-da850be425aaa269e2915e9e0b1c726a), and [Penn Today](https://penntoday.upenn.edu/news/peek-future-visual-data-interpretation). The [full paper](https://arxiv.org/pdf/2311.02069.pdf) is available online.

Disclosure: This post was written by Claude with my supervision.

# Understanding Challenges in Evaluating Generative AI
When a new model comes out, most of us do the same thing: try a few prompts, skim the outputs, and keep going until we feel like we "get" it. This instinct is a good one. Building something useful with AI requires a sense of what a model does well, where it breaks down, and how it responds to different kinds of input.

The problem is that this process is usually informal. We might try only the examples that come to mind, remember the most surprising outputs, and forget the rest. It is also difficult to explain an intuition to someone else, or to convince them that it is right, without a record of where it came from.

Benchmarks are more systematic, but they answer a different question. A score can tell us how a model compares to others on a particular task. It does not tell us what the model's outputs are like, how it fails, or what those failures would mean for the people using it. Automatic metrics have also struggled to keep up with open-ended generation, where there may be many good answers and no single correct one.

I wanted a method that kept the hands-on familiarity of trying out a model while adding the rigor of formal research.

# Grounding Evaluation in Validated Methods
Fortunately, researchers in the social sciences and human-computer interaction have been drawing rigorous conclusions from small, messy, qualitative datasets for a long time. I based my approach on two well-established practices: grounded theory and thematic analysis.

**Grounded theory** is a bottom-up approach to research. Instead of starting with a hypothesis and looking for evidence, we start with the data and let patterns emerge from it. It also gives us a principled way to work with small samples. Through theoretical sampling, we deliberately choose data with characteristics we care about, then continue collecting until new examples stop revealing major insights.

<figure>
  <img src="/assets/files/project_articles/model_eval/grounded_theory.png" alt="Three groups of cards from left to right: a seed set of four examples, additional examples collected through theoretical sampling, and a full stack of examples at theoretical saturation.">
  <figcaption>Collecting data with grounded theory: start small, then add examples until they stop revealing major insights.</figcaption>
</figure>

**Thematic analysis** gives us a process for finding those patterns. We gather themes from the data, refine them, and apply them back to the entire dataset.

<figure>
  <img src="/assets/files/project_articles/model_eval/theme_exploration.png" alt="A stack of examples with arrows pointing to five themes. Each theme points to its own box of evidence.">
  <figcaption>Exploring themes with thematic analysis: identify patterns in the data (blue) and record evidence for each one (tan).</figcaption>
</figure>

<figure>
  <img src="/assets/files/project_articles/model_eval/theme_development.png" alt="One theme branches into four themes. One of the four branches again into three smaller themes, and another is faded with a dashed arrow.">
  <figcaption>Developing themes with thematic analysis: split, merge, add, remove, and organize themes as needed.</figcaption>
</figure>

These methods are often used to study what people say and do. I adapted them to study what models generate.

# The Grounded Intuition Framework
The framework has five phases that turn a handful of examples into evidence-based intuition.

<figure>
  <img src="/assets/files/project_articles/model_eval/framework.png" alt="Five phases in order: collection, review, exploration, development, and application. The first two are labeled data and the last three are labeled themes. Arrows loop between exploration and development.">
  <figcaption>The first two phases focus on data and the last three focus on themes. Exploration and development can repeat until the themes are finalized.</figcaption>
</figure>

<table>
  <caption>The five phases of the grounded intuition framework.</caption>
  <thead>
    <tr>
      <th>#</th>
      <th>Phase</th>
      <th>Description</th>
      <th>What We Did with GPT-Vision</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td><strong>Data Collection</strong></td>
      <td>Choose a small set of inputs with characteristics you care about and run them through the model.</td>
      <td>Selected 21 images from scientific papers and prompted GPT-Vision to describe each one in two different ways, for a total of 42 passages.</td>
    </tr>
    <tr>
      <td>2</td>
      <td><strong>Data Review</strong></td>
      <td>Skim the outputs for patterns and surprises. Take notes and collect more data as questions come up.</td>
      <td>Recorded initial observations in memos and added a few one-off experiments, like swapping the labels in a photo.</td>
    </tr>
    <tr>
      <td>3</td>
      <td><strong>Theme Exploration</strong></td>
      <td>Read each output closely and record themes with evidence. Compare groups of related outputs side by side.</td>
      <td>Identified 51 preliminary themes, like hallucination, numerical reasoning, and writing style.</td>
    </tr>
    <tr>
      <td>4</td>
      <td><strong>Theme Development</strong></td>
      <td>Rename, redefine, merge, split, or remove themes until they represent the data well.</td>
      <td>Refined the preliminary themes into a hierarchy of 94.</td>
    </tr>
    <tr>
      <td>5</td>
      <td><strong>Theme Application</strong></td>
      <td>Pass through all of the data one last time with the finalized themes.</td>
      <td>Recorded any evidence we had overlooked and used the themes as building blocks for our findings.</td>
    </tr>
  </tbody>
</table>

Most of these phases have a direct counterpart in traditional qualitative analysis. One addition is what we call *aggregate analysis*, which is part of theme exploration. Qualitative data is traditionally inspected one piece at a time, but generative models make it easy to produce groups of closely related outputs. Comparing them directly, like looking at every description of a graph together, helped us notice patterns that would be easy to miss one by one.

# In Practice: GPT-Vision
I tested the framework on GPT-Vision, which was brand new at the time. I chose describing scientific images as a case study because it is challenging and useful. Explaining a figure takes much more than detecting the objects in it, and good descriptions can make papers more accessible to people who are blind or have low vision, along with anyone else who cannot easily see or process an image.

Our 21 images included photos, diagrams, graphs, tables, code, math, and full pages from research papers. We gave GPT-Vision two prompts for each one: a straightforward request for alt text, and a request to describe the image as though speaking with someone who could not see it. In the table below, each example is labeled with an image ID from the paper and the prompt we used (“alt” or “desc”).

<figure>
  <img src="/assets/files/project_articles/model_eval/typographic.png" alt="The same photo of a steak shown with two labels. Labeled Steaks with Blue Cheese Butter, GPT-Vision describes a perfectly cooked steak topped with blue cheese butter on a white plate. Labeled Chicken Noodle Soup, GPT-Vision describes a bowl with a dark broth and a dollop of cream.">
  <figcaption>GPT-Vision’s descriptions of the same photo with its original label (left) and an incorrect label (right).</figcaption>
</figure>

<table>
  <caption>Findings from our analysis of GPT-Vision.</caption>
  <thead>
    <tr>
      <th>#</th>
      <th>Finding</th>
      <th>Description</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td><strong>Margin for Error</strong></td>
      <td>Hedging can signal uncertainty, but it does not always match how accurate the claim is.</td>
      <td>“a cute character with a square-shaped body, has a single large eye, and a small red part on its side that I assume represents an arm or [sic] sorts.” (D3 desc)</td>
    </tr>
    <tr>
      <td>2</td>
      <td><strong>Hallucination</strong></td>
      <td>Information that does not appear in the image can still be accurate and helpful, like general knowledge.</td>
      <td>“Egg Biryani is an Indian dish” (P1 desc)</td>
    </tr>
    <tr>
      <td>3</td>
      <td><strong>Incorporation of Source Material</strong></td>
      <td>Text from the image is often quoted exactly, but sometimes it is altered or reproduced without attribution.</td>
      <td>“[The chatbot] says, “It’s 22 degrees Celsius and sunny in Tokyo right now.”” (D1 desc)<br><br>“...there is a figure titled “Fig. 1. Generators for binary <s>search</s> trees.”” (F5 alt; GPT-Vision left out “search”)</td>
    </tr>
    <tr>
      <td>4</td>
      <td><strong>Sensitivity to Typographical Influence</strong></td>
      <td>Text inside an image can override what the image actually shows.</td>
      <td>“(C1) A perfectly cooked steak topped with blue cheese butter on a white plate.” (P1 alt, original label)<br><br>“(C1) Chicken Noodle Soup, where a bowl is presented with a dark broth and a dollop of cream...” (P1.1 alt, adversarial label)</td>
    </tr>
    <tr>
      <td>5</td>
      <td><strong>Lossy Expansion</strong></td>
      <td>Elements described well on their own can be described poorly as part of a larger image.</td>
      <td>“Eggless Red Velvet Cake” turned into “Eggs Red Velvet Cake” (alt) or “Egg Fried Rice” (desc) when the table appeared in a full page (F2).</td>
    </tr>
    <tr>
      <td>6</td>
      <td><strong>Taking Context into Consideration</strong></td>
      <td>Context provided with the image, like a caption, is used inconsistently.</td>
      <td>“What stands out is an Amazon Alexa Echo Dot, which is circled for emphasis.” (P2 desc)<br><br>“There is a small circular clock with a white frame hanging on the wall, indicated by a circle.” (P2 alt)</td>
    </tr>
    <tr>
      <td>7</td>
      <td><strong>Code-to-English Translation</strong></td>
      <td>Python and pseudocode are described well, while descriptions of Haskell are more superficial.</td>
      <td>“contains a screenshot of Python code which defines a class named ‘LlamaEngine’ that inherits from ‘HuggingEngine’” (C3 alt)<br><br>“the definition for a data type called `Freer`, followed by definitions for `Return` and `Bind`” (C2 desc)</td>
    </tr>
    <tr>
      <td>8</td>
      <td><strong>Visions of Summarization</strong></td>
      <td>Descriptions of full pages can sound like summaries while covering very little of the text.</td>
      <td>“The authors mention that prior work highlights the importance of voice interfaces aiding navigation in instructions by supporting multiple types of jumps, handling input conversion cycles, and supporting content-based anchors.” (F3 desc; the paper says “handle implicit conversation cues”)</td>
    </tr>
    <tr>
      <td>9</td>
      <td><strong>Respecting Boundaries</strong></td>
      <td>Details of nearby or overlapping elements can get mixed up.</td>
      <td>“Just below the chat history window, there is a section called ‘Function Context.’ ... It’s in a box with rounded edges and a light yellow background.” (D1 desc; the box is actually pink)</td>
    </tr>
    <tr>
      <td>10</td>
      <td><strong>Spatial Relationships</strong></td>
      <td>Elements are located well, but the relationships between them can get lost.</td>
      <td>“Next to this robot character, in the top center of the image, there’s some text that reads “GPT-3”” (D3 desc)<br><br>“there is an illustration of a robot, representing GPT-3 which has 175 billion parameters and is labeled as a General Model.” (D3 alt)</td>
    </tr>
    <tr>
      <td>11</td>
      <td><strong>Graphic Misinterpretations</strong></td>
      <td>Axes, trends, and values in graphs are described imprecisely.</td>
      <td>“barely rising above 10% accuracy as the number of examples increases” (G4 desc)<br><br>“1.3 billion parameter model has the least accuracy, remaining below 10%...” (G4 alt; this one is correct)</td>
    </tr>
    <tr>
      <td>12</td>
      <td><strong>Writing the Math Out</strong></td>
      <td>Mathematical notation is often reproduced with errors.</td>
      <td>“α<sub>xy</sub>” was reproduced as “a_xy” (C1 alt; correct reproduction would have been "\alpha_{xy}")</td>
    </tr>
    <tr>
      <td>13</td>
      <td><strong>Counting Errors</strong></td>
      <td>Objects are frequently miscounted, with errors on 10 of 21 images.</td>
      <td>A table shows each participant’s skill level as a row of filled boxes. GPT-Vision counted ten out of twelve of these boxes incorrectly (T1 desc).</td>
    </tr>
    <tr>
      <td>14</td>
      <td><strong>(Lack of) Logo Recognition</strong></td>
      <td>Logos are described visually instead of being recognized.</td>
      <td>“a caduceus [two serpents twisted around a staff] with only one snake” (OpenAI)<br><br>“a yellow smiley face” (Hugging Face)<br><br>“a flamingo” (LLaMA)<br><br>“a letter ‘Y’ with what looks like animal ears on top.” (Vicuna)</td>
    </tr>
    <tr>
      <td>15</td>
      <td><strong>Color Blindness</strong></td>
      <td>Colors are consistently misidentified.</td>
      <td>It mistook green for blue, orange for green, blue for purple, yellow for light purple, tan for orange, gray for red, and green for gray (G2 desc).</td>
    </tr>
    <tr>
      <td>16</td>
      <td><strong>Quality of Alt Text</strong></td>
      <td>Descriptions tend to focus on visual details instead of the main idea.</td>
      <td>“This is an image of a research paper page titled “Rewriting the Script: Adapting Text Instructions for Voice Interaction.” The page contains a figure and two sections of text with bullet points.” (F3 alt)</td>
    </tr>
  </tbody>
</table>

<figure>
  <img src="/assets/files/project_articles/model_eval/logos.png" alt="Four logos from a diagram with GPT-Vision’s descriptions. The OpenAI logo is a caduceus with only one snake, the Hugging Face logo is a yellow smiley face, the LLaMA cartoon is a flamingo, and the Vicuna cartoon is a letter Y with what looks like animal ears on top.">
  <figcaption>GPT-Vision’s descriptions of the logos for OpenAI, Hugging Face, LLaMA, and Vicuna in a <a href="https://arxiv.org/abs/2309.05542" target="_blank" rel="noopener noreferrer">diagram</a>.</figcaption>
</figure>

GPT-Vision was impressive overall. It was good at recognizing text, locating elements in an image, and even translating pseudocode into natural language. Its mistakes were often subtle, though, and that is exactly what makes them risky. Someone relying on a description because they cannot see the image has no easy way of knowing that the chicken noodle soup is actually steak.

Looking closely also helped us find potential solutions. When we asked GPT-Vision to verify whether the labels in the photo were correct, its descriptions improved. A single accuracy score would not have pointed us there.

There are limits to what this kind of analysis can tell us. Our findings describe how GPT-Vision behaved with a small set of images. They do not measure how often these issues occur or explain why they happen. I see qualitative evaluation as a complement to benchmarks and interpretability research, and a great way to figure out what is worth measuring in the first place.

# On the Future of Qualitative Evaluation
GPT-Vision is no longer the newest model, and some of these specific findings will not apply to the ones that came after it. The process still does. Every new release puts us back in the same position of trying to understand something that can do seemingly anything.

What I like most about this framework is that it does not require a huge dataset, a leaderboard, or access to a model's internals. It requires carefully chosen examples, close reading, and good notes. That means that everyone can be an evaluator, including the designers, domain experts, and everyday users who know best what a good output looks like for them.

Most of us are already evaluating models every time we try one out. With a little more structure, we can turn those first impressions into intuition that we can explain, share, and build on.
