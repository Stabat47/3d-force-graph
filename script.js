// Fetch country graph data
fetch("https://raw.githubusercontent.com/DealPete/forceDirected/master/countries.json")
  .then(res => res.json())
  .then(rawData => {

    // Convert indices to node objects
    const data = {
      nodes: rawData.nodes,
      links: rawData.links.map(l => ({
        source: rawData.nodes[l.source],
        target: rawData.nodes[l.target]
      }))
    };

    // Tooltip
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    document.body.appendChild(tooltip);

    // Initialize 3D Force Graph
    const Graph = ForceGraph3D()(document.getElementById('graph'))
      .graphData(data)
      .nodeLabel(d => d.country)
      .nodeThreeObject(d => {
        const texture = new THREE.TextureLoader().load(
          `https://flagcdn.com/w20/${d.code.toLowerCase()}.png`
        );
        const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(material);
        sprite.scale.set(16, 12, 1);
        return sprite;
      })
      .linkColor(() => 'rgba(200,200,200,0.6)')
      .linkOpacity(0.5)
      .linkWidth(1);

    // Auto-rotate graph
    Graph.controls().autoRotate = true;
    Graph.controls().autoRotateSpeed = 0.6;

    // Hover effect
    Graph.onNodeHover(node => {
      if (node) {
        const neighbors = data.links
          .filter(l => l.source === node || l.target === node)
          .map(l => l.source === node ? l.target.country : l.source.country);

        tooltip.innerHTML = `<strong>${node.country}</strong><br>Neighbors: ${neighbors.join(", ") || "None"}`;
        tooltip.style.opacity = 0.9;
      } else {
        tooltip.style.opacity = 0;
      }

      Graph.linkColor(l =>
        node && (l.source === node || l.target === node) ? 'gold' : 'rgba(200,200,200,0.3)'
      );
    });

    // Tooltip follow
    window.addEventListener("mousemove", e => {
      tooltip.style.left = (e.pageX + 10) + "px";
      tooltip.style.top = (e.pageY - 20) + "px";
    });

    // --- Shape positioning functions ---
    const shapes = {
      sphere: () => {
        const radius = 300;
        const N = data.nodes.length;
        data.nodes.forEach((node, i) => {
          const phi = Math.acos(-1 + (2*i)/N);
          const theta = Math.sqrt(N*Math.PI)*phi;
          node.x = radius * Math.cos(theta) * Math.sin(phi);
          node.y = radius * Math.sin(theta) * Math.sin(phi);
          node.z = radius * Math.cos(phi);
        });
      },
      cube: () => {
        const size = 400;
        const n = Math.ceil(Math.cbrt(data.nodes.length));
        data.nodes.forEach((node, i) => {
          const x = (i % n)*(size/n) - size/2;
          const y = (Math.floor(i/n)%n)*(size/n) - size/2;
          const z = Math.floor(i/(n*n))*(size/n) - size/2;
          node.x = x;
          node.y = y;
          node.z = z;
        });
      },
      torus: () => {
        const R = 300, r = 80;
        data.nodes.forEach((node,i)=>{
          const theta = (i/data.nodes.length)*2*Math.PI;
          const phi = theta*2;
          node.x = (R + r*Math.cos(phi)) * Math.cos(theta);
          node.y = r*Math.sin(phi);
          node.z = (R + r*Math.cos(phi)) * Math.sin(theta);
        });
      }
    };

    // Apply initial shape
    shapes.sphere();

    // Save original positions for floating motion
    const originalPositions = data.nodes.map(d => ({ x: d.x, y: d.y, z: d.z }));

    // Floating motion
    const floatAmplitude = 15;
    const floatSpeed = 0.0009;
    Graph.onEngineTick(() => {
      const time = Date.now();
      data.nodes.forEach((node,i) => {
        node.x = originalPositions[i].x + Math.sin(time * floatSpeed + i) * floatAmplitude;
        node.y = originalPositions[i].y + Math.cos(time * floatSpeed + i*1.3) * floatAmplitude;
        node.z = originalPositions[i].z + Math.sin(time * floatSpeed + i*0.7) * floatAmplitude;
      });
    });

    // Shape selector
    document.getElementById('shape-select').addEventListener('change', e => {
      const shape = e.target.value;
      if(shapes[shape]){
        shapes[shape]();
        data.nodes.forEach((node,i)=>{
          originalPositions[i].x = node.x;
          originalPositions[i].y = node.y;
          originalPositions[i].z = node.z;
        });
        Graph.refresh();
      }
    });
});
