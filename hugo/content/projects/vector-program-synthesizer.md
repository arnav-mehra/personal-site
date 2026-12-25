+++
title = "Vector Program Synthesizer"
caption = "Draw vectors in VR to generate a program."
summary = "Draw input and output vectors in VR. The synthesizer searches for a program that produces the transformation."
weight = 8
period = "Mar – May 2024"
stack = "C#, Unity, VR"
source = "https://github.com/arnav-mehra/vsynth"
media = "assets/vsynth.mp4"
+++
Given sets of example input and output vectors drawn in a VR interface, it finds the closest matching program. To make it possible, we utilize bottom-up program generation, type pruning, duplicate program detection via random environment evaluation and locality-sensitive hashing, a novel metric for program error involving AST differentiation and gradient descent, and program complexity-based error scaling to account for Occam's razor.
