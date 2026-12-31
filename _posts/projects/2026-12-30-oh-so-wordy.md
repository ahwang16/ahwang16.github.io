---
title: "The Scoop on Oh So Wordy!"
title_html: 'The Scoop on <span class="oh-so-wordy">Oh So Wordy<span>!</span></span>'
summary: "I'm always itching to play a word game, so I made one for myself. It ended up being a fun exercise in AI-assisted design and vibe coding."
skills: "Game design · Visual identity · Interaction design · AI-assisted prototyping"
project_type: Game Design
eyebrow_label: play
layout:  post
thumbnail: /assets/images/project_thumbnails/4_wordy.svg
playground: true
category: projects
---

<style>
    figcaption {
        font-weight: bold;
    }
    figure video {
        display: block;
        width: 100%;
        border-radius: 8px;
    }
    .play,
    .play:visited {
        display: inline-block;
        padding: 10px 24px;
        border-radius: 12px;
        background: #BF52AA;
        box-shadow: 0 5px 0 #8A3579;
        color: #fff;
        font-weight: 700;
        transition: transform .09s ease-out, box-shadow .09s ease-out;
    }
    .play:hover {
        color: #fff;
        text-decoration: none;
        transform: translateY(2px);
        box-shadow: 0 3px 0 #8A3579;
    }
    /* The brand fuchsia would disappear on the button. */
    .play .oh-so-wordy {
        color: #fff;
    }
    .play .oh-so-wordy span {
        color: #FFD3F6;
    }
    .play:active {
        transform: translateY(5px);
        box-shadow: none;
    }
</style>

I remember playing a word unscrambling game years ago that involved trying to find all possible words in a big long scrambled one. Tragically, I could never remember the name or find versions online that scratched the same itch. What is one to do in such dire straits? Make it myself and share it with the internet, I suppose.

<p style="margin: 24px 0 30px; text-align: center;"><a class="play" href="https://alyssahwang.com/oh-so-wordy/" target="_blank" rel="noopener noreferrer">Play <span class="oh-so-wordy">Oh So Wordy<span>!</span></span></a></p>

I have been having a lot of fun playing around with Claude and ChatGPT. Working on <span class="oh-so-wordy">Oh So Wordy<span>!</span></span> ended up being a great primer on my personal approach to AI product management and design. In that spirit, I'll walk us through the process in this mostly-AI-generated post. My commit messages and conversations with AI also ended up being interesting artifacts, almost like a digital version of archeology.

Let's begin! <span class="oh-so-wordy">Oh So Wordy<span>!</span></span> is also open source on <a href="https://github.com/ahwang16/oh-so-wordy" target="_blank" rel="noopener noreferrer">GitHub</a>.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/hero.png" alt="The Oh So Wordy! logo, a garland of letter tiles in light and dark fuchsia, surrounded by gold stars. Below it are two found words among rows of blank squares, and a rack of fuchsia tiles spelling caramel with three tiles pressed.">
</figure>

# Starting with a Brief
I started with a conversation, not code. I brainstormed the game with ChatGPT, asked for a summary, and gave that summary to Claude Code as a design brief. It described the game, how it should look, and how it should feel to play. It also set a few principles for settling later decisions:

- Completion over competition.
- Discovery over chance.
- Cute through form and color, not decoration.
- Dense inventory, spacious controls.

The first one shaped the game the most. Every possible word is on the screen from the start as a row of blanks, so you always know how many are left and how long they are. There is no score. The reward is watching the gaps fill in.

The brief also listed what I had not decided yet, like the lettering, the exact shape of the tiles, and how many words a puzzle should have. That left room to experiment.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/timeline.png" alt="Timeline of the project. December 29: design brief at 8:28 pm, dictionary at 8:34, five rounds of mockups starting at 8:40, first playable version at 9:15, spacebar shuffle at 9:35, logos at 10:05, new puzzle button at 10:20, and mobile fixes at 10:45. December 30: spinning letters at 1:16 pm, stars at 1:31, optional timer at 1:39, drag and lock tiles at 1:52, shortcut list at 2:01, more flavors at 2:17, letters moved below the word at 8:56, and slide to lock at 9:03.">
  <figcaption>From the design brief to sliding locks, in a little over 24 hours.</figcaption>
</figure>

The first drafts of the screen and the logo also came from ChatGPT, and I refined them with Claude. I would describe what I wanted, react to what came back, and go another round. The quotes in this post are my actual notes from those rounds.

# Making a Tile You Want to Press
The screen has two parts with opposite personalities. The word list is flat and light, so it can hold a lot of words without feeling crowded. The letters are big and chunky, because they are the part you touch.

I knew that I wanted raised tiles, but not what kind. I compared four playable mockups, each with its own style of tiles and buttons. Claude Artifacts were extremely helpful here. They allowed me to experiment with and iterate on a lot of options very quickly. ChatGPT was also useful as a pre-step. I would often describe what I wanted, expand my thinking, and ask for a generated image that would serve as the basis of the Claude Artifacts.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/tiles.png" alt="Four mockups of the letter rack and text box in dusty pink: classic tiles with a darker bottom edge, labeled my pick; puffy, very rounded tiles; retro keyboard keys with a rim; and crisp blocks with square corners.">
  <figcaption>Round 1: four tile styles.</figcaption>
</figure>

The classic tile won, buttons included. I then tried four corner sizes, from nearly square to completely round, and went with the size from the first round. I wanted the design to evoke classic word tile games while standing on its own as a distinctive entity. I also did not want to come across as a Words With Friends knockoff. Incorporating a classic style without looking like a tired copy was tricky, but I am very happy with how it turned out.

This one shape ties the whole game together. A tile is a rounded square with a darker edge underneath, and it sinks into that edge when you press it. Flatten the same square and shrink it down, and it becomes a blank in the word list. The blank squares in the undiscovered word list are meant to echo the tiles themselves, and the tiles also appear in our favicon and logo.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/key.png" alt="Four versions of the same rounded square: a raised tile with a darker bottom edge, a pressed tile, a flat square with no letter, and a row of seven tiny squares.">
  <figcaption>The tiles and the blanks share the same proportions, down to the roundness of their corners.</figcaption>
</figure>

# Getting the Colors Right
Some may see it as tedious, but I love brainstorming color schemes. The colors are pleasing to look at and greatly affect the mood of the game. I have been absorbing a lot of color theory in the process. The vocabulary of colors is surprisingly and stunningly complex and precise. For example, I had a lot of trouble explaining that I wanted a "lighter" version of a color at one point, but "lighter" can mean closer to white, less black, or less gray.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/lighter.png" alt="Four letter tiles. The first is a dusty pink starting color. The other three are lighter in different ways: closer to white is a pale, soft pink; less black is a brighter pink; and less gray is a vivid pink.">
  <figcaption>Three ways to make the same dusty pink “lighter.”</figcaption>
</figure>

I have come to realize that choosing a color scheme, at least for me, means starting with choosing a mood. For this game, I wanted something light, fun, and playful. The ice cream theme was there from the start, but it took a few tries to land on the right version of it: "clear pastels." Protip: the next time a color feels "too dead," try increasing the saturation (removing gray). I learned that the hard way!

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/colors.png" alt="Five versions of the game screen with a note under each. First draft in dusty pink: can we make the colors less muted? Brighter, in hot pink and yellow: nope too bright and too cheerful. Softer, in muted pink: these are back to being dusty. Clear pastel pink: a bunch of color schemes and rotate among them. Mint chip: i like when the background changes, build this for me please.">
  <figcaption>Five steps from the first draft to mint chip, with my notes on each one.</figcaption>
</figure>

Now that I had finally settled on some visuals (my favorite flavor, mint chocolate chip), I felt ready to dive into the mechanics of gameplay.

# Finding Puzzles Worth Finishing
If the goal is to find every word, the number of words matters a lot. The example in the brief was PLANETS, which turned out to contain 142 words. That is a lot to ask someone to finish.

I started with 6,720 fairly common seven-letter words from <a href="http://wordlist.aspell.net/" target="_blank" rel="noopener noreferrer">SCOWL</a>, an open collection of English word lists, and narrowed them down:

1. **Skip the letter S.** An S mostly adds plurals of words that are already on the list.
2. **Keep puzzles with 30 to 50 words.** That is enough to explore, but still possible to finish.
3. **Remove puzzles with offensive answers.** Players have to find every word, so one bad answer rules out the whole puzzle.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/puzzles.png" alt="Bar chart of how many words can be made from each of 3,040 sets of seven letters without an S. Most sets make between 10 and 50 words, and a long tail reaches 112. The bars from 30 to 50 are highlighted.">
  <figcaption>Of the 3,040 letter sets without an S, 1,059 make 30 to 50 words.</figcaption>
</figure>

After the last step, 947 puzzles were left.

# Celebrating Every Word
What makes a game feel so satisfying? I think the key is responsiveness, especially *celebratory* responsiveness. I wanted to reward players in proportion to their achievement. Translation: I started spinning letters and throwing stars all over the place.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/celebrate.png" alt="Top: five moments in which a row of squares spins into the word cream, one letter at a time. Bottom: the word arm with a few small stars, cream with more stars, and caramel surrounded by large stars.">
  <figcaption>Blanks spin into letters (top), and longer words earn more stars (bottom).</figcaption>
</figure>

<figure>
  <video id="gameplay" autoplay loop muted playsinline poster="/assets/files/project_articles/oh_so_wordy/gameplay_poster.png" aria-label="Looping gameplay animation: finding the words ace, cream, and caramel, then starting a new puzzle in strawberry colors">
    <source src="/assets/files/project_articles/oh_so_wordy/gameplay.mp4" type="video/mp4">
  </video>
  <script>
    // Visitors who ask for less motion get a still image that they can choose to play.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const clip = document.getElementById('gameplay');
      clip.autoplay = false;
      clip.pause();
      clip.controls = true;
    }
  </script>
  <figcaption>Finding ACE, CREAM, and CARAMEL, then moving on to a new flavor.</figcaption>
</figure>

# Changing My (Our?) Mind
Originally, I didn't bother with a timer because the fun was in finding the words. I don't think I ever said so explicitly, but ChatGPT and Claude seemed to mistake my lack of desire for a desire for lack.

The first README that Claude wrote also described <span class="oh-so-wordy">Oh So Wordy<span>!</span></span> as "cozy," which was not my intention either. Perhaps the lack of a timer made it seem like a chill, cozy game. Plus I love cozy games in general, so maybe it thought I wanted to make what I love. Still, I never asked for either one. ChatGPT's brief said that the game should be “unhurried” and not about “racing against a clock,” and Claude ran with it. One teammate's assumption became the next one's requirement, which was amusing (and something to look out for in my serious or complex projects).

Anyway, I ended up adding a timer because playing without one made the games last forever and I got bored. The timer helped keep everything moving. I also saw this as an opportunity for adaptive, user-centered design. Rather than mandate a timer for all, I made it optional and off by default. When the two minutes are up, you can keep playing without it or end the round immediately. I wanted to support flexibility and user control without overwhelming them with choice. I think I handled it well, but the user researcher in me craved external feedback even for a simple hobby. :)

Another problem that appeared through user experience (aka me playing my own game) was on mobile. When the tiles were at the top of the playing area, my thumb kept hiding the input box, so I couldn't see the word I was building. A quick flip fixed that. It made me appreciate how something so small could have a huge impact while being challenging to anticipate during implementation.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/first_and_now.png" alt="Two screenshots of the same puzzle. The first version has a plain title and an underlined new puzzle link. The later version adds a two-color wordmark, a timer button, a raised new puzzle button, a logo, and a list of keyboard shortcuts. The text box is now above the letters, and the letter R is locked, sitting higher than the rest with a small lock below it.">
  <figcaption>The same puzzle in the first version and the current one.</figcaption>
</figure>

As a whole, the game should be a pleasure to interact with. That's why I loaded it up with a ton of additional quality-of-life features beyond gameplay: spacebar to shuffle, shift+T to toggle the timer, shift+P to play/pause the timer, clicking and dragging to move letters around, and swiping up and down to lock or unlock letters in place. These came one at a time as I found myself wishing for certain features while playing, another example of how crucial user experience is for product development.

# Designing the Logo
The game changes color with every puzzle, so of course the branding does too, but I needed to choose one color set to represent the brand as a whole. I ended up with candy fuchsia in two shades, with a warm off-white for the tiles. All of the lettering is in Nunito, the same typeface as the game. You may wonder how I convinced myself to settle on one branding set when I previously avoided this decision by rotating through color schemes. The answer is deliciously simple: I went with what made me happy.

The logo is a garland of letter tiles, and it took a few tries to hang properly. The first draft, also from ChatGPT, had bows. When I gave each word its own curve, “wordy!” drooped below the others. When I evened them out, the curve disappeared. Moving “wordy!” to its own line finally gave it enough room. I didn't like having such a square logo, but I compromised by incorporating a rectangular word mark.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/logo_rounds.png" alt="Four versions of the garland logo. First draft: one hot pink garland with bows. Three curves: wordy hangs lower than the other words. Evened out: all three words are nearly level and wordy looks straight. Two lines: oh so on top and wordy on its own curve below.">
  <figcaption>Four versions of the garland. The last one stuck.</figcaption>
</figure>

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/brand.png" alt="The logo mark, a tilted tile with an exclamation point; the logo, a two-line garland of tiles; and the word mark, oh so wordy in dark fuchsia with a light fuchsia exclamation point. Below are swatches for dark fuchsia, light fuchsia, and warm off-white.">
  <figcaption>The logo mark, logo, and word mark in the brand colors.</figcaption>
</figure>

The logos only use these three colors, so they can also borrow the colors of whichever flavor is on the screen. Even the icon in the browser tab changes to match.

# Filling the Freezer
With the clear pastels settled, I got to have some fun. I gave each flavor two main colors, like pink and red for strawberry or green and tan for pistachio. A few needed special treatment: chocolate is a dark mode, and rainbow sherbert spreads a rainbow across the tiles.

There is no menu for picking a flavor. Every new puzzle simply comes in the next one. I think rotating through a bunch of color schemes adds to the whimsy.

<figure>
  <img src="/assets/files/project_articles/oh_so_wordy/flavors.png" alt="Twelve cards with tiles spelling wordy, one for each flavor: mint chip, strawberry, cookies and cream, blueberry, creamsicle, chocolate, cotton candy, pistachio, cherry garcia, vanilla bean, rainbow sherbert, and cookie dough.">
  <figcaption>All twelve flavors, in the order that they appear in the game.</figcaption>
</figure>

# One Last Scoop
<span class="oh-so-wordy">Oh So Wordy<span>!</span></span> started as a way to scratch an itch, but it also taught me a lot about how I like to work with AI. ChatGPT and Claude were great at elevating my rough drafts. I could bring a half-formed idea, see it as a working prototype, and spend my energy on the part I enjoy most: figuring out what felt right and what didn't.

That last part was still my job. AI helped me move faster, but it also filled in blanks that I didn't know I had left, like the missing timer. And no brief or mockup told me that my thumb would cover the word I was building. I had to play the game to find that out.

Next, I'd love to bring this process to a bigger project with a fuller team. I would use AI the same way, to get from a rough idea to something we can try together as quickly as possible. I would also be more careful to write down what we haven't decided, and I would test with people who aren't me much earlier.

Until then, I have 947 puzzles to finish.
