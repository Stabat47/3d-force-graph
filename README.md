# 🌐 3D Force Graph of Countries

---
![Three.js](https://img.shields.io/badge/Three.js-0.152.0-blue) ![D3.js](https://img.shields.io/badge/D3.js-v7.0-orange) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow) ![HTML5](https://img.shields.io/badge/HTML5-blue) ![CSS3](https://img.shields.io/badge/CSS3-blueviolet)

---
## Overview
A **3D interactive force-directed graph** visualizing countries and their connections. Each node is represented by the country's flag, and links indicate connections between countries. The graph is **fully responsive, pannable, zoomable, and visually dynamic**, with floating motion for a lively effect.

---
## Features
- **Responsive Full-Screen Layout** – adapts to any device size.  
- **3D Visualization** – nodes represented as country flags using Three.js sprites.  
- **Floating Motion** – subtle, continuous movement of nodes for a dynamic experience.  
- **Shape Selector** – switch between **Sphere**, **Cube**, and **Torus** arrangements.  
- **Tooltip Info** – hover over a country to see its name and linked neighbors.  
- **Auto-Rotation** – smooth continuous rotation for aesthetic effect.  
- **Zoom & Pan** – navigate freely around the 3D graph.

---
## Technologies Used
- **Three.js** – rendering 3D flags as sprites.  
- **3D Force Graph (D3 + Three.js)** – interactive 3D force-directed graph.  
- **JavaScript (ES6)** – dynamic data loading and interactions.  
- **HTML5 & CSS3** – layout and styling.  

---
## Live Demo
Experience the interactive 3D graph here:  
[Live Demo](https://stabat47.github.io/3d-force-graph/)

--- 
## Screenshot
![image](./image.png)

---
## Usage
1. Clone the repository:  
```bash
git clone https://github.com/Stabat47/3d-force-graph.git
```
1. Open index.html in a modern browser.

2. Use mouse or touch to zoom, pan, and rotate the graph.

3. Hover over nodes to view country name and neighbors.

4. Use the Shape selector to rearrange the graph dynamically.

---
## Project Structure
```bash 
/project-root
│
├── index.html       # Main HTML file
├── styles.css       # Styling for graph, tooltip, and controls
└── script.js        # D3/Three.js logic for 3D force graph, floating motion, and interactions
```
---
## Acknowledgments

- [DealPete's Country Force Directed Graph Data](https://github.com/DealPete/forceDirected) - country nodes & links dataset.
- [Three.js](https://threejs.org/) – 3D rendering library.
- [3D Force Graph](https://github.com/vasturiano/3d-force-graph) – 3D force-directed graph library.
- [FlagCDN](https://flagcdn.com/) – country flag icons.
- [freeCodeCamp](freecodecamp.org) - take home challenge

---
## License

This project is **MIT licensed**.

---
## Author
**Landoh Clansy** 
