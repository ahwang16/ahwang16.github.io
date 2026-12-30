---
title: "Rethinking Voice-Guided Tasks"
summary: "Written instructions were not designed to be followed by ear, but most voice assistants guide users through instructions by text-to-speeching content found online. I observed real users cook with Alexa to identify voice-specific breakdowns and opportunities for simple LLM-driven solutions."
skills: "Observational research · Qualitative analysis · Product evaluation · Voice UX"
project_type: Product Evaluation
eyebrow_label: product
layout:  post
thumbnail: /assets/images/project_thumbnails/2_product.svg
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

Voice assistants are well positioned to guide users through complicated tasks, but how well do they work in practice?

This post walks through my DIS 2023 paper "<a href="https://dl.acm.org/doi/10.1145/3563657.3596059" target="_blank" rel="noopener noreferrer">Rewriting the Script: Adapting Text Instructions for Voice Interaction</a>." The <a href="/papers/rewriting-the-script">slides, video, and citation</a> are also available.

<figure>
  <img src="/assets/files/project_articles/product_eval/hero.png" alt="Participant cooking in the kitchen">
  <figcaption>Participant cooking with Alexa during an in-home study session.</figcaption>
</figure>

# Understanding Current Practices
Voice assistants guide users through complex tasks by reading aloud text instructions verbatim. We have a huge amount of existing text-based instructional content, which makes this an appealing approach, but verbatim delivery is probably not the best way to adapt that content for voice.

<figure>
    <video style="width: 100%;" controls>
    <source src="/assets/files/project_articles/product_eval/example.mov" type="video/mp4">
    </video>
    <figcaption>An actual <a href="https://www.foodnetwork.com/recipes/valerie-bertinelli/herb-roasted-salmon-with-tomato-avocado-salsa-8121686" target="_blank" rel="noopener noreferrer">recipe</a> step delivered by a fourth-generation Amazon Alexa Echo Dot.</figcaption>
</figure>

Reading and listening work differently. When reading, users have a lot of control over how they consume information. They can go faster or slower, reread something, skip ahead, or jump between different parts of the instructions. When listening, much of that control is transferred to the voice assistant.

I suspected that instructions needed to be transformed before being read aloud to make existing text resources more viable for voice. To learn more about user needs for voice guidance, I evaluated a commercially available voice assistant with cooking as a case study.

# Observing Real-Time Challenges

<figure>
  <img src="/assets/files/project_articles/product_eval/dishes.png" alt="Dishes prepared by participants">
  <figcaption>Dishes prepared by participants.</figcaption>
</figure>

I chose cooking as a case study because it is a widely practiced and highly varied skill. Different recipes, levels of cooking experience, and individual approaches to cooking gave us opportunities to observe a range of needs for voice guidance.

I recruited 12 participants with varying levels of self-reported cooking skill and prior experience with voice assistants. Each participant selected a recipe and prepared it in their own home using Alexa for guidance. Conducting the study at home allowed us to observe voice assistance in a more naturalistic setting, where participants could cook as they normally would.

As participants cooked, we observed how they interacted with Alexa and where they encountered challenges. This let us evaluate the experience as it unfolded during a real task, rather than asking participants to anticipate what they might want from a voice assistant.

<table>
  <caption>Challenges observed when participants used voice guidance while cooking.</caption>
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
      <td><strong>Missing the Big Picture</strong></td>
      <td>Lacking awareness of what the recipe entails or what steps remain.</td>
      <td>“Alexa maybe could give me the bigger picture in the introduction. <em>‘This is basically what we are going to do, and let me guide you through, step by step.’</em>” (C10)</td>
    </tr>
    <tr>
      <td>2</td>
      <td><strong>Information Overload</strong></td>
      <td>Too much information is provided by the voice assistant at once.</td>
      <td><em>C3 requested that this step be repeated twice:</em> “Step 2. Heat a large skillet over medium-high heat. Add the ground beef, breaking up with a spoon. Cook until browned, about five to seven minutes. Drain off excess grease. When you’re ready, say ‘repeat’ or ‘next step.’”</td>
    </tr>
    <tr>
      <td>3</td>
      <td><strong>Fragmentation</strong></td>
      <td>Information is broken up in a way that makes it difficult to act upon.</td>
      <td>“All of the garnishing, [Alexa] told me them in three different steps … So I had to stand there, wait for it to say it, and then be like, ‘Alexa, next step, previous step, previous step.’” (C9)</td>
    </tr>
    <tr>
      <td>4</td>
      <td><strong>Time Insensitivity</strong></td>
      <td>Time-sensitive directions are delivered after they are needed.</td>
      <td>“A lot of information that I think is really important is time… like preheating the oven … If you’re not preparing [preheating or thawing] that ahead of time, then either you’re gonna be waiting 20 minutes or you’ll just be going ahead with whatever, cold meat or something which will cook slower.” (C1)</td>
    </tr>
    <tr>
      <td>5</td>
      <td><strong>Missing Details</strong></td>
      <td>Useful details are left out of the recipe.</td>
      <td><em>C11 requested the bolded text be added to the instructions.</em> “In the same pan, heat the remaining 1 Tbsp olive oil <strong>on medium heat</strong>… Cook until the juices run clear. <strong>If chicken is not consistent thickness, consider cutting into chunks.</strong>”</td>
    </tr>
    <tr>
      <td>6</td>
      <td><strong>Discarded Context</strong></td>
      <td>Answers are based on external resources instead of the recipe.</td>
      <td><em>C2:</em> Alexa, how much vinegar do I need? <em>Alexa:</em> From “reference.com,” most medical studies suggest taking no more than two tablespoons of vinegar before a meal.</td>
    </tr>
    <tr>
      <td>7</td>
      <td><strong>Failure to Listen</strong></td>
      <td>The voice assistant does not respond to requests or interruptions.</td>
      <td>“Alexa, what should I do with the sausage? <em>[11 seconds pass while C8 chops onions]</em>… She ignored me.”</td>
    </tr>
    <tr>
      <td>8</td>
      <td><strong>Uncommunicated Affordances</strong></td>
      <td>The voice assistant is not clear about its features.</td>
      <td>“You cannot expect it to answer any questions you ask. You need to think, ‘Okay, I have this problem, and in what way it can assist me.’” (C7)</td>
    </tr>
    <tr>
      <td>9</td>
      <td><strong>Limitations of Audio</strong></td>
      <td>Desiring visual information or affordances.</td>
      <td>“It would also be nice to have a visual image of what the sauce is supposed to look like, or the chicken.” (C4)</td>
    </tr>
  </tbody>
</table>

# What We Learned

<figure>
  <img src="/assets/files/project_articles/product_eval/rewritten.png" alt="Example of rewritten script">
  <figcaption>Example of a written recipe transformed for voice guidance.</figcaption>
</figure>

Across the 12 cooking sessions, we identified nine recurring challenges with voice-guided instructions. Some were directly related to translating written information into audio, such as information overload, fragmentation, and losing the bigger picture. Others reflected limitations in how users could interact with the voice assistant, such as not knowing what the assistant could do or being unable to get useful answers to questions.

We then asked what would need to change about the instructions themselves to address these challenges. We identified eight transformations: summarize, signpost, split, elaborate, volunteer, reorder, redistribute, and visualize.

Rather than treating these as independent features, we imagined how they could work together to transform an existing written recipe into instructions designed specifically for voice.

<table>
  <caption>Transformations for adapting written instructions for voice guidance.</caption>
  <thead>
    <tr>
      <th>#</th>
      <th>HCI Goal</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td></td>
      <td><strong>Rewrite</strong></td>
      <td><strong>Adapt written instructions into a form more easily consumed over audio.</strong></td>
    </tr>
    <tr>
      <td>1</td>
      <td><strong>Summarize</strong></td>
      <td>Provide overviews of entire procedures and complex steps.</td>
    </tr>
    <tr>
      <td>2</td>
      <td><strong>Signpost</strong></td>
      <td>Convey a user’s progress and how to navigate to desired information.</td>
    </tr>
    <tr>
      <td>3</td>
      <td><strong>Split</strong></td>
      <td>Segment complex steps into easy-to-follow substeps.</td>
    </tr>
    <tr>
      <td>4</td>
      <td><strong>Elaborate</strong></td>
      <td>Anticipate details the user wants without requiring them to ask.</td>
    </tr>
    <tr>
      <td>5</td>
      <td><strong>Volunteer</strong></td>
      <td>Proactively tell the user what affordances are available.</td>
    </tr>
    <tr>
      <td>6</td>
      <td><strong>Reorder</strong></td>
      <td>Move time-sensitive steps to the point in instructions where users should begin to follow them.</td>
    </tr>
    <tr>
      <td>7</td>
      <td><strong>Redistribute</strong></td>
      <td>Repeat information that was fragmented in the written instructions whenever it is needed over audio.</td>
    </tr>
    <tr>
      <td>8</td>
      <td><strong>Visualize</strong></td>
      <td>Describe or show visual information to clarify techniques, materials, and intended results.</td>
    </tr>
  </tbody>
</table>

The key idea is that a text instruction can be adapted quite straightforwardly into a format that is easier to hear, thanks to the almighty power of LLMs. Some quick experimentation with GPT-3 way back in the day showed more than promising results when applying the transformations from the table above.

More importantly, this project shaped how I think about design in the context of AI. "Translating" text to voice is more than just reading it aloud, and building successful tools requires a deep understanding of how they will be used. I am deeply curious about what makes an interaction or product feel "native" to its context, a perspective I now bring to all of my future work.