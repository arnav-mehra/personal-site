+++
title = "How a glider moves"
summary = "Five cells, four steps, one square diagonally."
+++
Watch the little mark next to my name. It’s a glider, a pattern of five live cells in Conway’s Game of Life. Here’s what happens to it over four steps.

```text
·■··  ····  ····  ····  ····
··■·  ■·■·  ··■·  ·■··  ··■·
■■■·  ·■■·  ■·■·  ··■■  ···■
····  ·■··  ·■■·  ·■■·  ·■■■
```

Every cell looks at its eight neighbors. A live cell survives with two or three live neighbors. An empty cell comes to life with exactly three. All the cells update together.

Look at the first and last frames. The shape is identical, one square lower and one square to the right. There’s no instruction to move. The cells at the back die and new ones appear at the front.

That’s my favorite part of the animation on the [homepage](/). I can describe the rules for a single square in two sentences and still have trouble guessing what a whole grid will do.
