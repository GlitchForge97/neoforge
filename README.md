# neoforge - Cinematic Digital Universe

A stunning, single-page web experience that showcases the intersection of luxury design, creative expression, and cutting-edge technology. NeoForge is more than just a landing page—it's an immersive journey through four distinct digital worlds.

## What Makes It Special

NeoForge isn't your typical website. It's designed to feel alive, with smooth page transitions, animated particles floating across your screen, and a custom cursor that leaves trails as you explore. Each section tells its own story through carefully crafted visuals and interactions.

### The Four Worlds

1. **Hero** - Your entry point into the universe. Bold, dramatic, and inviting.
2. **Luxury** - A premium experience wrapped in gold gradients and sophisticated animations.
3. **Creative** - Where imagination meets technology in a vibrant, playful space.
4. **Tech** - Eight interactive cards showcasing futuristic technologies with real stats and hover effects.

## Features That'll Make You Smile

- **Custom Cursor Magic**: A glowing cursor with animated trails that follow your every move
- **Particle Systems**: Floating particles that give each page its own atmosphere
- **Smooth Transitions**: Page slides that feel cinematic and intentional
- **Responsive Design**: Looks great whether you're on a phone or a massive monitor
- **Keyboard Navigation**: Arrow keys and spacebar work just like you'd expect
- **Touch Gestures**: Swipe left and right on mobile devices
- **Interactive Cards**: Hover effects, gradient borders, and animations that respond to you

## Getting Started

It's refreshingly simple to get NeoForge running:

1. **Clone this repository**
   ```bash
   git clone https://github.com/yourusername/neoforge.git
   ```

2. **Open the HTML file**
   ```bash
   cd neoforge
   open index.html
   ```

That's it! No build process, no dependencies to install, no configuration files to wrestle with. Just pure HTML, CSS, and vanilla JavaScript doing their thing.

## How to Navigate

- **Mouse**: Click navigation links or the dots on the right side
- **Keyboard**: Use arrow keys (← →) or spacebar to move between pages
- **Touch**: Swipe left or right on mobile devices
- **Direct**: Click "Enter the Universe" button on the home page

## Customization

Want to make it yours? The code is organized and easy to modify:

### Change the Content

All text content is defined in the `defaultConfig` object:

```javascript
const defaultConfig = {
    site_title: "NeoForge",
    tagline: "Forging Digital Realities",
    luxury_title: "Premium Experiences",
    creative_title: "Infinite Imagination",
    tech_title: "Future Technology"
};
```

### Adjust Colors & Styles

Each page has its own section in the CSS:
- `.hero-page` - Dark blue gradients
- `.luxury-page` - Purple with gold accents
- `.creative-page` - Vibrant pink and purple gradients
- `.tech-page` - Cyan and purple tech vibes

### Tech Stack Cards

The tech section uses a grid system. Each `.tech-item` is self-contained, so you can easily add, remove, or modify cards.

## Technical Highlights

- **Pure Vanilla JS**: No frameworks, no bloat, just efficient code
- **CSS Animations**: Keyframe animations and transitions for smooth experiences
- **Element SDK Ready**: Integrated with Element SDK for potential CMS features
- **Modern CSS**: Uses CSS Grid, Flexbox, and modern properties
- **Performance First**: Optimized animations using `requestAnimationFrame`

## Browser Support

Works beautifully on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Responsive Breakpoints

The design adapts at 768px width, converting the desktop navigation to a mobile-friendly layout and stacking grid items vertically.

## Contributing

Found a bug? Have an idea? Feel free to open an issue or submit a pull request. This project is all about creating beautiful web experiences, and I'd love to see what you come up with!

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Credits

Designed and developed with care by **GlitchForge**

Font: [Outfit](https://fonts.google.com/specimen/Outfit) from Google Fonts

## Final Thoughts

NeoForge was built with the philosophy that websites should be *experiences*, not just information dumps. Every animation, every transition, every little detail was crafted to make you pause and think, "Oh, that's nice."

If you use this in your project, I'd love to see what you build with it. Tag me, send a link, or just drop a star on the repo. Happy coding!

---

*"Forging the Future of Digital Experiences"*
