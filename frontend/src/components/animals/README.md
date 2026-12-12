# `animals` — Standalone Animal Avatar Component

Drop this folder into your React project.

## Dependency
- `roughjs` (only needed if using `renderStyle="sketch"`, which is the default):
  ```bash
  npm install roughjs
  ```

## Usage
```jsx
import AnimalAvatar from "./animals";

// Deterministic bot avatar from a bot ID or name
<AnimalAvatar seed="bot-alpha" size={96} />

// Explicit customization
<AnimalAvatar
  renderStyle="sketch" // "sketch" | "clean"
  species="cat"        // "cat" | "dog" | "fox" | "bunny" | "panda"
  fur="charcoal"
  pattern="bicolor"
  expression="cool"
  glasses="round"
  headwear="headphones"
  collarType="bowtie"
  bgColor="sky"
  bgPattern="grid"
  size={120}
/>
```
