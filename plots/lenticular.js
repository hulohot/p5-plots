// Lenticular Interference Pattern
// Overlapping sine waves creating moiré effects
// Optimized for pen plotters - clean lines, SVG export

let params = {
    waveCount: 12,
    frequency: 0.02,
    amplitude: 80,
    phaseShift: 0.3,
    lineSpacing: 8,
    rotation: 0
};

let time = 0;
let isAnimating = true;
let svgLines = [];

function setup() {
    const canvas = createCanvas(800, 800);
    canvas.parent('canvas-container');
    
    // Store reference for external controls
    window.currentSketch = {
        regenerate: () => {
            randomSeed(millis());
            time = 0;
            loop();
        },
        toggleAnimation: (anim) => {
            isAnimating = anim;
            if (anim) loop();
            else noLoop();
        },
        exportSVG: exportSVG,
        exportPNG: exportPNG
    };
    
    // Create parameter controls
    window.clearParams();
    window.createParam('Wave Count', 4, 30, params.waveCount, 1, (v) => {
        params.waveCount = v;
        redraw();
    });
    window.createParam('Frequency', 0.005, 0.05, params.frequency, 0.001, (v) => {
        params.frequency = v;
        redraw();
    });
    window.createParam('Amplitude', 20, 150, params.amplitude, 5, (v) => {
        params.amplitude = v;
        redraw();
    });
    window.createParam('Phase Shift', 0, 1, params.phaseShift, 0.05, (v) => {
        params.phaseShift = v;
        redraw();
    });
    window.createParam('Line Spacing', 4, 20, params.lineSpacing, 1, (v) => {
        params.lineSpacing = v;
        redraw();
    });
    
    stroke(255);
    strokeWeight(0.5);
    noFill();
    background(10);
}

function draw() {
    background(10);
    
    push();
    translate(width / 2, height / 2);
    rotate(params.rotation);
    translate(-width / 2, -height / 2);
    
    svgLines = []; // Clear for SVG export
    
    // Draw multiple wave layers
    for (let layer = 0; layer < params.waveCount; layer++) {
        let layerPhase = (layer / params.waveCount) * TWO_PI;
        let animPhase = isAnimating ? time * 0.01 : 0;
        
        // Alternate direction for lenticular effect
        let direction = layer % 2 === 0 ? 1 : -1;
        
        drawWaveLayer(layerPhase + animPhase, direction, layer);
    }
    
    pop();
    
    // Draw title
    push();
    fill(255, 100);
    noStroke();
    textAlign(LEFT, TOP);
    textSize(12);
    text('LENTICULAR INTERFERENCE', 20, 20);
    textSize(10);
    text(`${params.waveCount} waves × ${nf(params.frequency, 1, 3)} freq`, 20, 38);
    pop();
    
    if (isAnimating) {
        time += 1;
    }
}

function drawWaveLayer(phase, direction, layerIndex) {
    let spacing = params.lineSpacing;
    let freq = params.frequency;
    let amp = params.amplitude;
    
    // Vary parameters slightly per layer for depth
    let layerFreq = freq * (1 + layerIndex * 0.02);
    let layerAmp = amp * (1 - layerIndex * 0.03);
    
    for (let y = 0; y < height + spacing; y += spacing) {
        beginShape();
        let points = [];
        
        for (let x = 0; x <= width; x += 5) {
            // Base sine wave
            let wave1 = sin(x * layerFreq + phase) * layerAmp;
            
            // Secondary interference pattern
            let wave2 = sin(x * layerFreq * 1.5 + phase * params.phaseShift) * (layerAmp * 0.3);
            
            // Vertical modulation for lenticular effect
            let yMod = sin(y * 0.01 + phase * 0.5) * 20 * direction;
            
            let finalY = y + wave1 + wave2 + yMod;
            
            vertex(x, finalY);
            points.push({x: x, y: finalY});
        }
        
        endShape();
        
        // Store for SVG export
        svgLines.push(points);
    }
}

function exportSVG() {
    let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="${width}" height="${height}" fill="#0a0a0f"/>
    <g stroke="white" stroke-width="0.5" fill="none">`;
    
    for (let line of svgLines) {
        if (line.length < 2) continue;
        
        let d = `M ${line[0].x.toFixed(2)} ${line[0].y.toFixed(2)}`;
        for (let i = 1; i < line.length; i++) {
            d += ` L ${line[i].x.toFixed(2)} ${line[i].y.toFixed(2)}`;
        }
        
        svg += `
        <path d="${d}" />`;
    }
    
    svg += `
    </g>
</svg>`;
    
    // Download
    let blob = new Blob([svg], {type: 'image/svg+xml'});
    let url = URL.createObjectURL(blob);
    let link = document.createElement('a');
    link.href = url;
    link.download = `lenticular_${nf(year(), 4)}${nf(month(), 2)}${nf(day(), 2)}_${nf(hour(), 2)}${nf(minute(), 2)}.svg`;
    link.click();
    URL.revokeObjectURL(url);
}

function exportPNG() {
    saveCanvas(`lenticular_${nf(year(), 4)}${nf(month(), 2)}${nf(day(), 2)}_${nf(hour(), 2)}${nf(minute(), 2)}`, 'png');
}

// Interactive controls
function mousePressed() {
    if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
        // Click to regenerate with new random seed
        randomSeed(millis());
        time = 0;
    }
}

function keyPressed() {
    if (key === ' ') {
        // Space to toggle animation
        isAnimating = !isAnimating;
        if (isAnimating) loop();
        else noLoop();
    } else if (key === 's') {
        // S to save SVG
        exportSVG();
    } else if (key === 'p') {
        // P to save PNG
        exportPNG();
    }
}