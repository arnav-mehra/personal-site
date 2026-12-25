+++
title = "L-System Visualizer"
caption = "Grow 3D fractals from simple rules."
cover = "l-system-visualizer"
summary = "Write rules for replacing strings and watch the results grow into fractals in 3D."
weight = 7
period = "May – Jun 2024"
stack = "Three.js, React.js"
demo = "https://l-sys-viz.netlify.app/"
source = "https://github.com/arnav-mehra/l-system-visualizer"
media = "assets/l-sys-viz.PNG"
+++
Similar to Conway's Game of Life, L-systems are about producing complexity from a simple ruleset. In the case of L-systems, complexity emerges from the recursive expansion of string mappings. Most interestingly, when converted into basic turtle instructions produces fractals. For this visualizer, I created my own eDSL to specify the system and drawing rules, and used Three.js to display the result of the turtle drawing. Play around with it yourself below!
