# P5.js Plot Collection

A collection of generative plots designed for pen plotters. Each plot is optimized for clean, continuous lines suitable for physical drawing machines.

## Plots

### Lenticular Interference
Overlapping sine wave patterns creating moiré effects. Multiple wave layers with varying phase shifts produce complex interference patterns.

**Parameters:**
- Wave Count: Number of overlapping wave layers
- Frequency: Sine wave frequency
- Amplitude: Wave height
- Phase Shift: Offset between layers
- Line Spacing: Distance between lines

## Usage

### View Online
Open `index.html` in a browser to view and interact with plots.

### Keyboard Shortcuts
- `Space` - Toggle animation
- `S` - Export SVG
- `P` - Export PNG
- Click - Regenerate with new seed

### For Pen Plotters
1. Generate your plot using the web interface
2. Export as SVG
3. Import into your plotter software (e.g., Inkscape, LightBurn, VPype)
4. Optimize for your specific plotter (tool paths, speed, etc.)

### SVG Export
SVGs are exported with:
- Clean paths (no fills)
- 0.5pt stroke width
- White lines on dark background
- ViewBox set to canvas dimensions

## Requirements
- Modern web browser
- For local development: any static file server (e.g., `python -m http.server`)

## Plot Specifications

### Lenticular Interference
- **Recommended paper size:** A3 or larger
- **Pen type:** Fine liner (0.3-0.5mm)
- **Draw time:** ~30-60 minutes depending on complexity
- **Optimal settings:** Wave Count 8-15, Line Spacing 6-10

## Adding New Plots

1. Create a new file in `plots/` (e.g., `plots/myplot.js`)
2. Implement the standard sketch interface:
   ```javascript
   window.currentSketch = {
       regenerate: () => { /* regenerate plot */ },
       toggleAnimation: (anim) => { /* toggle animation */ },
       exportSVG: () => { /* export SVG */ },
       exportPNG: () => { /* export PNG */ }
   };
   ```
3. Add to `index.html` plot list
4. Include the script: `<script src="plots/myplot.js"></script>`

## License
MIT

## Credits
Created for pen plotting with love ❤️