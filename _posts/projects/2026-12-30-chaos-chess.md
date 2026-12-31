---
title: "The Method Behind Chaos Chess"
title_html: 'The Method Behind <span class="chaos-chess-name">CHAOS <span>CHESS</span></span>'
summary: "I made a chess game where something is always a little bit wrong. What started as a joke taught me a lot about the nature of gameplay."
skills: "Game design · Rule design · Interaction design · AI-assisted prototyping"
project_type: Game Design
eyebrow_label: play
layout:  post
thumbnail: /assets/images/project_thumbnails/5_chaos.svg
playground: true
# published: false # outline only; delete this line when the post is ready
category: projects
---

<style>
    /* Variant groups: smaller and bolder than the main headings. */
    .post-content h2 {
        margin-top: 36px;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: 0;
        color: #6B4A92;
    }
    figcaption {
        font-weight: bold;
    }
    .play,
    .play:visited {
        display: inline-block;
        padding: 10px 24px;
        border-radius: 12px;
        background: #8A5FC7;
        box-shadow: 0 5px 0 #5F3D96;
        color: #fff;
        font-weight: 700;
        transition: transform .09s ease-out, box-shadow .09s ease-out;
    }
    .play:hover {
        color: #fff;
        text-decoration: none;
        transform: translateY(2px);
        box-shadow: 0 3px 0 #5F3D96;
    }
    /* The brand purple would disappear on the button. */
    .play .chaos-chess-name {
        color: #fff;
    }
    .play .chaos-chess-name span {
        color: #FFD0EA;
    }
    .play:active {
        transform: translateY(5px);
        box-shadow: none;
    }
</style>

# The Opening
One afternoon at The Ground Rittenhouse cafe in Philadelphia, Liam and I were talking about funny chess scenarios. He loves the game. I find it boring but still want to be involved, so I love to threaten him with "Alyssa Chess," in which I get to make whatever move I want for any player who takes too long.

The conversation eventually devolved into increasingly absurd ideas. What if the board wrapped around, so I could move a piece across the edge and land on the other side? What if the board rotated after each move? What if there was a river in the middle of the board, and you had to build a bridge before a piece could cross it?

*I'll build it*, I said as a joke. Then a pause. Wait. I actually could. So I did. <span class="chaos-chess-name">CHAOS <span>CHESS</span></span> was born that day, and you can play too.

<p style="margin: 24px 0 30px; text-align: center;"><a class="play" href="https://alyssahwang.com/chaos-chess/" target="_blank" rel="noopener noreferrer">Play <span class="chaos-chess-name">CHAOS <span>CHESS</span></span></a></p>

I vibe coded the game with Claude, and it is open source on <a href="https://github.com/ahwang16/chaos-chess" target="_blank" rel="noopener noreferrer">GitHub</a>.

*Psst: try playing the crab, London, or French openings.*

<figure>
  <img src="/assets/files/project_articles/chaos_chess/hero.png" alt="The Chaos Chess logo, a pawn in a crown and royal robe, above three pieces of chessboards. On the first, one knight sits in a house and another is behind bars. On the second, a knight says no in a speech bubble. On the third, a bishop marked with a cross can capture a knight on the far side of a pawn.">
</figure>

# The Middlegame
Most of these variants exist because I thought they would be funny. Along the way, I uncovered some interesting implications that required changing the rules to keep the game enjoyable. It made me appreciate that rules preserve the "sanctity" of gameplay as well as the fun of it, which honestly should count as part of the sanctity. What's the point of playing a boring or miserable game anyway?

There are 17 variants so far, plus standard chess for the purists.

## Knight School
**Training mode** is regular chess with a coach who names the type of piece to move, but not which one or where. Besides Standard, this is the one variant that does not try to trip up its players. It came from an idea I had about helping novice players develop an intuition for the best next move. I would love to hear if it is successful.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/training.png" alt="A chess position early in a game, next to a message that reads: Coach: the best move is a queen move.">
  <figcaption>The coach will only tell you so much. Can you find the move?</figcaption>
</figure>

## Across the Board
**Wrap-around** was one of the first variants we thought of. The edges connect, so a piece can leave one side of the board and come back on the opposite one. This gives pieces a funnily far reach, especially bishops, rooks, and queens. It would also break the game immediately: the two back rows become neighbors, so both kings would start in check. To prevent that, a piece can't move or attack backwards until it has moved once.

In **Rotating**, the whole board shifts over by one column every few moves, and the last column wraps around to become the first. It is a simple change that introduces a surprising amount of entropy to the game in a deterministic way. Liam is curious about developing the theory of rotating chess.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/board.png" alt="Three boards. Wrap-around: a bishop near the right edge has highlighted moves that continue from the left edge, ending with a rook it can capture. Rotating: a board before and after every piece shifts one column to the right, with the last column moving to the first.">
  <figcaption>In Wrap-around, the bishop exits on the right and threatens a rook on the left. In Rotating, the last column becomes the first.</figcaption>
</figure>

## No Piece of Mind
In **Flip-flop**, the players swap sides every few moves. You may think that the players would just sabotage their new side so they can return to the original one and win, but they won't know which side they will be on when the endgame truly starts. It is a fun experiment in hedging.

**Switcheroo** leaves the players alone and scrambles the pieces instead. Before each move, your pieces swap types at random. Everything stays on its square, but your rook might now be a knight and your pawn might be a queen. Only the king is safe from reassignment.

In **Kirby**, a piece that captures becomes the piece it captured. This gives pawns a huge advantage in two ways. The more obvious one is that a pawn can promote itself by capturing something more powerful. The subtler one is that a powerful piece gets demoted if it captures a pawn, which makes pawns extremely strong defenders. This variant also messes with multi-turn check sequences in a funny way. If you capture a piece that blocks your check, you turn into the blocker, so you can't rely on your attacker staying the same.

**Demotion** punishes ambition. Any piece except the king that reaches the far side turns into a pawn. As a consolation prize, that pawn can also step backwards.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/identity.png" alt="Four pairs of boards showing before and after. Flip-flop: the same position seen from White’s side and then from Black’s. Switcheroo: White’s pieces stay on the same squares but change types. Kirby: a pawn captures a queen and becomes a queen. Demotion: a rook reaches the far row and becomes a pawn marked with an up and down arrow.">
  <figcaption>Four ways to lose track of who you are.</figcaption>
</figure>

## Trading Pieces
In **Monopoly**, you can offer to trade some of your pieces to get a captured one back instead of moving. Your opponent has to accept the deal, and yes, the bot can make you offers too.

**Ca-chess** is short for Catan Chess. You can spend a turn building a house that protects the piece inside, or destroying one of your opponent's. Houses don't protect kings from check, because a king who never has to leave home can never lose. With house arrest on, you can also build a house around an opponent's piece and jail it. I mostly thought this was really funny.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/games.png" alt="Monopoly: a rook and a knight are replaced by a queen on the rook’s square. Ca-chess: a white knight sits inside a house, and a black knight sits inside another house behind bars.">
  <figcaption>A house can be a home or a jail, depending on who built it.</figcaption>
</figure>

## Bishop, Please
In **Vatican**, bishops are popes and can jump over their own side's pieces.

In **Vatican't**, bishops can't capture. They can't give check either, so they mostly wander around and get in the way.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/bishops.png" alt="The same position in two variants. In Vatican, a bishop marked with a cross can jump over its own pawn to capture a knight, or capture a pawn in the other direction. In Vatican’t, the bishop is marked with a peace sign, is blocked by its own pawn, and can’t capture either piece.">
  <figcaption>The same bishop in the same position, with very different career prospects.</figcaption>
</figure>

## Back to Square One
In **Frontier**, the pawns start behind the other pieces, so everyone important is on the front line.

**Behind enemy lines** goes further: each side's back row starts behind the other side's pawns. I had to protect the pawns in their home rows to prevent trivial checkmates, so a pawn can't be captured until it moves.

In **Scatter start**, every piece starts on its usual square, but its color is random. Each side gets one king and 15 other pieces, and there is no guarantee that they are fair.

**Smuggle** changes the ending instead. The first king to reach the far side wins, so the piece you normally hide in a corner has to make a run for it. Checkmate still counts too.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/starts.png" alt="Four full boards. Frontier: pawns fill the back rows with the other pieces in front. Behind enemy lines: White’s pieces start behind Black’s pawns and vice versa. Scatter start: black and white pieces are mixed on both sides. Smuggle: White’s king is two rows from the far side.">
  <figcaption>Three strange ways to start and one strange way to finish.</figcaption>
</figure>

## Not Your Move
In **Drill sergeant**, you're told which type of piece to move before each move. You have to obey, even if you had a much better plan.

In **Pikachu mode**, the pieces are the ones who don't obey. Sometimes they refuse to move, and sometimes they go somewhere else entirely. It is particularly funny because a cartoon speech bubble saying "no." appears.

<figure>
  <img src="/assets/files/project_articles/chaos_chess/control.png" alt="Drill sergeant: both white knights glow under the order to move a knight. Pikachu mode: a white knight says no in a speech bubble.">
  <figcaption>Sometimes you take orders, and sometimes nobody takes yours.</figcaption>
</figure>

# The Endgame
I went into this thinking it would purely be for fun, but I ended up with a newfound appreciation for rules. Sometimes they seem arbitrary (why does a knight move like that?), but they literally define the game. Good rules make games playable, both literally and emotionally. I hope you try <span class="chaos-chess-name">CHAOS <span>CHESS</span></span> and have as much fun playing as I had making it. In the meantime, maybe I'll add that river to Ca-chess...
