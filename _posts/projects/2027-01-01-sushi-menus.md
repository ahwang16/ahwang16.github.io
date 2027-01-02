---
title: "Sushi Menus Should Be Grids" # working title
summary: "The way we present information is just as important as the information itself. Let me convince you by redesigning sushi menus."
skills: "Information design · Data visualization" # adjust to fit the final post
project_type: Information Design
eyebrow_label: information
layout:  post
thumbnail: /assets/images/project_thumbnails/6_sushi.svg
playground: true
# published: false # outline only; delete this line when the post is ready
category: projects
---

<style>
    figcaption {
        font-weight: bold;
    }
</style>

<!-- OUTLINE: the bullets are notes to write from, not draft text. Headings are placeholders too. -->

# The Problem
I love sushi, but I've always been overwhelmed by sushi menus. They are usually long lists of rolls, each with its own long list of ingredients. I go cross-eyed and dizzy trying to figure out what to order. And if I'm ordering multiple rolls and don't want too many overlapping ingredients? Nightmare.

<figure>
  <img src="/assets/files/project_articles/sushi_menus/menu.png" alt="Yama Sushi's chef special roll menu: 16 rolls, each with a name, a price, and a sentence listing its ingredients." style="display: block; max-width: 380px; margin: 0 auto;">
  <figcaption>An example sushi menu from one of my favorite restaurants, Yama Sushi in Denville, NJ. <span style="font-weight: normal;">No hate! Just the classic menu style that all sushi restaurants seem to have. If you ever stop by, be sure to get their Yama salad. Yum!</span></figcaption>
</figure>

# What Makes It Hard to Read
List-style sushi menus are a great example of the gulf of execution: I know what I want, but the menu doesn't show me how to get there. I think it all comes down to a simple mismatch: sushi menus are not written by their users. A list is one of the simplest forms of writing out there, which makes it straightforward for the chef or restaurateur to produce. But what are the challenges for readers?

First of all, sushi menus contain a lot of information at once. There are often 10, 20, maybe even 30 different rolls with fanciful names. Names like California, Philadelphia, or rainbow roll are pretty standard, but many specialty names don't hint at what the roll actually is. Newcomers in particular have 10+ new names to meet as soon as they sit down. The signifier doesn't signify anything.

Then, the details keep coming. Most of the rolls on this menu list at least five ingredients. So the reader-sushi-eater has to work pretty hard: scanning the whole list, looking for ingredients they like, and predicting which combinations would taste good. They might forget the first few rolls by the time they get to the bottom. Comparing two rolls is difficult, especially if they are far apart.

<figure>
  <img src="/assets/files/project_articles/sushi_menus/reading_path.png" alt="The Yama Sushi menu with a winding purple line running down through the descriptions and five numbered stops. 1: What's in a Friendship roll? 2: Parsippany has eel and avocado! 3: Who's Anthony? 4: So does Dancing. 5: Look back up to check, with an arrow returning to Parsippany.">
  <figcaption>One possible route to choosing between two rolls.</figcaption>
</figure>

# The Grid
My proposal is to turn the menu into a grid. Each roll gets a row, each ingredient gets a column, and a simple mark shows which ingredients are in which rolls.

Now the menu can be read in two directions. Read across a row to see what's in a roll, just like the original list. Read down a column to see every roll with a certain ingredient, which the list can't show you without a full read-through. If I'm craving eel, I can start with eel.

A grid also makes it easier to compare rolls. Similar ones can sit next to each other, so the differences stand out. Take the Dragon and Orange Dragon rolls: both have eel, but one is topped with avocado and the other with salmon. In a grid, they would share one mark and differ in two.

This is hardly a new idea. Feature comparison tables help shoppers choose between products, and allergen charts help diners figure out what they can eat. Even confusion matrices, a staple of machine learning, use rows and columns to show where a model gets mixed up. Why not sushi menus too?

{% include sushi_grid.html %}

<figure>
  <img src="/assets/files/project_articles/sushi_menus/marks.png" alt="The same three rolls, Volcano, Zack, and Parsippany, in four small grids. The first uses X's, the second checkmarks, and the third black dots, labeled my pick. The fourth uses a roll icon with an orange center for ingredients inside the roll, a roll icon with an orange cap for ingredients on top, and a black dot for sauces.">
  <figcaption>Four ways to mark the same three rolls.</figcaption>
</figure>

# Making It Work
If I were to make this happen in real life, a few fine details would be a big deal. The most important of all is size. If a typical sushi menu has 20 rolls and 30 ingredients, can a 20x30 grid fit on a paper menu? I would love for a sushi menu to be one giant piece of paper, but it might have to be split into smaller grids of similar rolls.

Then come the digital versions. Desktop screens tend to be wide instead of tall, the inverse of the portrait-style layout we tend to print on. The same grid could be printed in landscape and used for both, but we can do better than that. Desktop has affordances that paper does not, like filtering, grouping, and searching. Customers could even fill out their own row to order a custom roll. Products really come to life when we design interactions that are native to each modality.

The most challenging of all is probably mobile because even the biggest smartphones are oh so tiny compared to their paper and desktop cousins. With the rise of QR code menus and online ordering, I'd rather not subject hungry readers to painstakingly zooming and panning around a giant grid.

Luckily, mobile menus can be dynamic too. This is a good place for progressive disclosure, or showing people only what they need when they need it. The menu could start by asking for your favorite ingredients, then show a small grid of only the rolls that match. Minor ingredients like masago or "crunch" could move to footnotes to save a few columns (while keeping allergens easy to find). The menu could even help you choose: pick one roll, and it could suggest others with a lot of the same ingredients if you want more of what you love, or very few if you want variety.

<figure>
  <img src="/assets/files/project_articles/sushi_menus/formats.png" alt="Mockups of the grid in three formats. Paper: one large grid of all 16 rolls and 28 ingredients. Desktop: a grid filtered to rolls with avocado and spicy mayo and without fried crab, with an empty row for a custom roll. Phone: a screen for choosing eel and avocado, then a small grid of the three matching rolls with suggestions for similar and different ones.">
  <figcaption>The same menu, designed for paper, desktop, and phone.</figcaption>
</figure>

# Wrapping Up
The list and the grid contain the same rolls and the same ingredients. The only thing that changed is how they are arranged, but now I can find every roll with eel in a few seconds. When it comes to being understood, the presentation of information matters just as much as the information itself.

What I like most about this redesign is how simple it is. There's no new technology or clever algorithm behind it, just rows, columns, and dots. In my (slightly biased) opinion, that small change makes a huge difference. It came from asking what readers are trying to do with a menu, not just what the restaurant needs to put on it.

Sushi menus are a low-stakes example, but the same problem shows up everywhere. Insurance plans, medication instructions, and research papers can all be accurate and complete while still being hard to use. Adding more information won't always fix that, but rearranging what's already there might. A list works well for reading one thing at a time, and a grid works well for comparing many. Neither one is better in general. Good information design means choosing the one that fits the question people came with.
