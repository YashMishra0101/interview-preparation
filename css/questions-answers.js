/*
# CSS Interview Questions and Answers

--Total: 23 Questions

# 1) What are the three ways to apply CSS to an HTML document?

There are three main ways to add CSS to HTML:

1. Inline CSS
   - CSS styles are applied directly to HTML elements using the `style` attribute.
   - Useful for applying quick, one-time styles to specific elements but not ideal for large-scale styling.

   ```html
   <h1 style="color: blue; font-size: 24px;">Hello World</h1>
   ```

2. Internal CSS
   - CSS rules are placed inside a `<style>` tag within the `<head>` section of the HTML document.
   - Useful for styling a single page without needing an external stylesheet.
   ```html
   <head>
       <style>
           h1 {
               color: blue;
               font-size: 24px;
           }
       </style>
   </head>
   ```


3. External CSS
   - CSS rules are stored in a separate `.css` file, which is linked to the HTML document using the `<link>` tag inside the `<head>`.
   - Best for larger projects, as it separates design and content, making the CSS reusable across multiple pages.
   ```html
   <head>
       <link rel="stylesheet" href="styles.css">
   </head>
   ```

--Using External CSS is the preferred choice for most cases due to better maintainability and reusability.

# 2) How does the CSS cascade resolve conflicting declarations, and where does specificity come in?

The cascade decides which declaration supplies a property value when multiple declarations apply to the same element. It considers factors such as the declaration's origin, importance, and cascade layer before comparing selector specificity.

For example, an author stylesheet's `!important` declaration can beat a normal inline declaration. `!important` changes cascade priority, while specificity measures the selector itself.

Within the same cascade priority, specificity compares selector counts in this order:

1. ID selectors.
2. Class selectors, attribute selectors, and pseudo-classes.
3. Type selectors and pseudo-elements.

The universal selector and combinators add no specificity. If otherwise equal declarations have the same specificity, the later one wins. For example, `#header` is more specific than `.header`, while two rules with the same selector and priority are resolved by source order.

# 3) What is the CSS box model, and how does `box-sizing` affect an element's dimensions?

The CSS box model describes four areas, from the inside out:

1. Content holds the text or other content.
2. Padding is the space between the content and the border.
3. Border surrounds the padding and content.
4. Margin is the space outside the border.

With `box-sizing: content-box`, the declared width and height size the content box. Padding and border increase the outer dimensions. With `box-sizing: border-box`, the declared width and height include padding and border. Margin is outside the declared dimensions in both cases.

For example, a box with `width: 200px`, `padding: 10px`, and `border: 2px solid` has a 224px border box with `content-box` and a 200px border box with `border-box`.

# 4) How do `static`, `relative`, `absolute`, `fixed`, and `sticky` positioning differ?

- `static` places the element in normal flow. Inset properties such as `top` have no effect.
- `relative` keeps the element's original space in the flow and lets you offset it from that position.
- `absolute` removes the element from normal flow and positions it relative to its containing block. A common way to set that reference is to give an ancestor `position: relative`.
- `fixed` removes the element from normal flow and usually positions it relative to the viewport. An ancestor with a transform can establish its containing block instead.
- `sticky` keeps the element in normal flow, then offsets it when scrolling reaches a specified inset, such as `top: 0`, within the bounds of its containing block.

# 5) How does Flexbox lay out its items, and what are the main and cross axes?

Flexbox arranges items along a main axis set by `flex-direction`. In a typical horizontal writing mode, `row` runs horizontally and `column` runs vertically. The cross axis is perpendicular to the main axis.

- `justify-content` distributes items along the main axis.
- `align-items` aligns items along the cross axis. `align-self` can override this for one item.
- `flex-wrap` lets items move onto another line. `align-content` distributes flex lines when wrapping is enabled and there is extra cross-axis space.
- `flex-basis` sets the starting size on the main axis. `flex-grow` and `flex-shrink` control how items share extra space or shrink to fit.

```css
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}
```

# 6) How does CSS Grid lay out rows and columns, and when would you use it instead of Flexbox?

Grid defines rows and columns together. Use it when items need to line up across both dimensions, such as cards with aligned columns. Flexbox is useful when you mainly arrange items along one axis, such as a toolbar.

`grid-template-columns` and `grid-template-rows` define tracks, and `gap` adds space between them. `fr` divides available space into fractions.

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.featured-card {
  grid-column: span 2;
}
```

The grid has three equal-width columns, and an item with `featured-card` spans two.

# 7) Which `background-color` is applied to Box Two, and why?

HTML

<div class="boxTwo" id="boxTwo"></div>

CSS

#boxTwo {
  background-color: red;
}

.boxTwo {
  background-color: skyblue;
}

#boxTwo {
  background-color: white;
}

Answer: White. Both ID selectors outrank the class selector. The two ID rules have equal specificity, so the later rule wins.

# 8) How do one, two, three, and four values work in the `margin` and `padding` shorthands?

- One value applies to all four sides. `margin: 8px` sets every side to 8px.
- Two values set top and bottom first, then left and right. `margin: 8px 16px` sets vertical margins to 8px and horizontal margins to 16px.
- Three values set top, left and right, then bottom. `margin: 8px 16px 24px` sets top to 8px, left and right to 16px, and bottom to 24px.
- Four values go clockwise from the top. `margin: 8px 16px 24px 32px` sets top, right, bottom, and left in that order.

The same order applies to `padding`.

# 9) What is margin collapse in CSS, and when does it happen?

In normal block layout, adjoining vertical margins can collapse into one margin. Common cases are adjacent block siblings, a parent and its first or last in-flow child when nothing separates their margins, and the top and bottom of an empty block.

When both adjoining margins are positive, the larger one determines the gap. In the example below, place the two elements one after the other as block siblings. The gap is 30px.

```css
.first {
  margin-bottom: 20px;
}

.second {
  margin-top: 30px;
}
```

Horizontal margins do not collapse. Margins of flex and grid items do not collapse with each other. To prevent a child's margin from collapsing with its parent, you can use a separating border or padding, or create a new block formatting context with `display: flow-root`.

# 10) What is the difference between a CSS pseudo-class and a pseudo-element? Give an example of each.

A pseudo-class selects an element based on a state or condition. For example, `:focus-visible` can style a button's focus indicator, and `:first-child` matches an element when it is the first child of its parent.

A pseudo-element lets you style a part of an element or generate a box. For example, `::first-letter` styles the first letter of a block of text, and `::before` can add generated content.

```css
button:focus-visible {
  outline: 2px solid royalblue;
}

p::first-letter {
  font-weight: bold;
}
```

# 11) How can you specify a color in CSS, and how do you make a background color partly transparent?

Use a named color such as `red`, a hex value such as `#ff0000`, or a function such as `rgb(255 0 0)` or `hsl(0 100% 50%)`.

An alpha value controls how transparent the color is. For example, `background-color: rgb(255 0 0 / 50%)` gives the element a half-transparent red background. The element's text can stay fully opaque.

# 12) What are CSS combinators, and what relationships do they match?

Given this markup, decide which paragraphs each selector matches.

```html
<section class="content">
  <h2>Updates</h2>
  <p>First</p>
  <p>Second</p>
  <div><p>Nested</p></div>
</section>
```

- `.content p` uses the descendant combinator, a space. It matches First, Second, and Nested.
- `.content > p` uses the direct-child combinator. It matches First and Second.
- `h2 + p` matches an adjacent sibling. It matches First.
- `h2 ~ p` matches subsequent siblings that share the same parent. It matches First and Second.

# 13) What are CSS custom properties, and how do you define and use them?

 CSS variables (also called custom properties) are a way to store reusable values in CSS, making your code more efficient and 
 easier to maintain. They are particularly useful when you want to define values like colors, fonts, or spacing that you might
 use in multiple places.

 CSS variables allow you to declare a value once and use it throughout your CSS. They are defined 
 using -- followed by a name (e.g., --main-color).

--Syntax

Defining a variable: Use the --variable-name syntax inside a :root or a selector.

:root {
    --main-color: #3498db;
    --font-size: 16px;
}

:root is a pseudo-class that represents the document's root element. Custom properties declared here inherit through the document by default and can be overridden locally.

--useCases 

h1 {
   color: var(--main-color);
   font-size: var(--font-size);
}
   
Why Use CSS Variables?

Reusability: Change a value in one place, and it updates everywhere.
Maintainability: Your CSS is easier to read and modify.
Theming: Easily implement themes by switching variable values.

# 14) How do block, inline, and inline-block boxes differ? Why can you set the width and height of an inline image?

- A block box like a default `<div>` starts on a new line in normal flow. You can set its width and height.
- A non-replaced inline box like a default `<span>` stays in the text flow. CSS width and height do not apply to that box.
- An inline-block box sits in the text flow and accepts width and height.

An inline `<img>` is a replaced element. Its image resource can provide intrinsic dimensions and an aspect ratio, and you can also set width and height with CSS.

# 15) How do the `float` and `clear` properties work?

--Before flexbox and grid, we used to use Float and Clear.

Float:
The float property is used to position elements to the left or right within their container, allowing text or 
other elements to wrap around them.

Clear:
The clear property is used to stop elements from wrapping around floated elements. It ensures the element starts
below the floated elements.

In simple language:
When you use float on an element (like an image), other elements (like text) can move around it and The clear 
property tells the browser:"Stop wrapping content around the floated element and start below it."

# 16) How do `px`, `em`, `rem`, `%`, `vw`, `vh`, and `ch` differ in CSS?

- `px` is a CSS pixel, an absolute CSS length unit.
- `em` is relative to the element's font size. When used in `font-size`, it is relative to the parent's computed font size.
- `rem` is relative to the root element's font size.
- `%` is relative to a reference determined by the property. For example, a percentage width usually refers to the containing block's width.
- `vw` and `vh` measure 1% of the viewport's width and height, respectively.
- `ch` is based on the advance width of the `0` glyph in the current font.

# 17) What is the computed font size of the `<li>` element in the example below?

Assume the root font size is 16px and the structure is `body > .container > ul > li`.

body {
  font-size: 1.5em;
}
.container {
  font-size: 2em;
}
ul {
  font-size: 1em;
}
li {
  font-size: 2em;
}

Answer: 96px. Each `em` on `font-size` uses its parent's computed font size. The sizes are 24px for `body`, 48px for `.container`, 48px for `ul`, and 96px for `li`.

# 18) What is a media query, and how can you use one for a responsive layout?

A media query applies a set of styles only when its condition matches. For example, a mobile-first layout can start with one grid column and add a second column when the viewport is wide enough.

.cards {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 48rem) {
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

Choose breakpoints where the content needs a different layout.

# 19) What is the difference between a CSS transition and a CSS animation?

A transition interpolates when a property's value changes. For example, a button can smoothly change color when hovered.

```css
.button {
  background-color: royalblue;
  transition: background-color 200ms ease;
}

.button:hover {
  background-color: navy;
}
```

An animation uses `@keyframes` to describe how styles change over time. It can start as soon as you apply it and can repeat.

```css
.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}
```

# 20) How can you center a `<div>` horizontally and vertically?

1. Using Flexbox (Recommended for modern browsers)
<div style="display: flex; justify-content: center; align-items: center; height: 100vh;">
    <div>Centered Content</div>
</div>

2. Using Grid (Alternative method)
<div style="display: grid; place-items: center; height: 100vh;">
    <div>Centered Content</div>
</div>

3. Using Absolute Positioning
<div style="position: relative; height: 100vh;">
    <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);">
        Centered Content
    </div>
</div>

The percentage offsets move the child's starting corner to the parent's center. `translate(-50%, -50%)` shifts the child back by half its own width and height.

>>In a real-world scenario, Flexbox or Grid is generally preferred because of their simplicity and flexibility.

# 21) What is CSS inheritance, and which properties inherit by default?

Inheritance in CSS means that some CSS properties applied to a parent element are automatically passed (inherited) to its child elements.

In simple words —
if you style a parent element with certain properties, the children “inherit” those styles unless you override them.

<body>
  <p>This is a <span>paragraph</span>.</p>
</body>

body {
  color: blue;
  font-family: Arial;
}

p {
  font-size: 16px;
}

✅ The <span> inside the <p> will also be blue and use the Arial font,
even though we didn’t write any CSS for <span>.

That’s because color and font-family are inheritable properties.

⚙️ Properties That Are Inheritable

Not all CSS properties are inherited automatically.Here are some common ones that are:

-color
-font-family, font-size, font-style, font-weight
-line-height
-visibility
-cursor

🚫 Properties That Are Not Inherited Automatically

Layout and box-related properties such as padding, margin, border, and background are not inherited because they directly affect the box model and could break the layout if passed to child elements.

# 22) How do `display: none`, `visibility: hidden`, and `opacity: 0` differ?

- `display: none` removes the element's boxes from layout, so it takes up no space.
- `visibility: hidden` hides the element while preserving its space. A hidden element cannot receive focus.
- `opacity: 0` makes the element fully transparent while preserving its space. A button can still receive pointer clicks and keyboard focus unless you change its interaction behavior separately.

For example, use `display: none` when a closed menu should leave no gap. Use `visibility: hidden` when you need to keep its space. Animate `opacity` for a fade and consider how the element should behave once it is hidden.

# 23) Why can a tooltip with `z-index: 999` still appear behind another element?

```html
<div class="card">
  <div class="tooltip">Application details</div>
</div>
<header class="header">Dashboard</header>
```

```css
.card {
  position: relative;
  z-index: 1;
}

.tooltip {
  position: absolute;
  z-index: 999;
}

.header {
  position: relative;
  z-index: 2;
}
```

Assume the tooltip and header overlap. The header appears on top. The positioned card with `z-index: 1` creates its own stacking context, so the tooltip's `999` is only compared within the card. In the parent context, the header's `2` is above the card's `1`.

If the tooltip needs to overlap the header, put its overlay in a suitable ancestor outside the card's stacking context, or raise the entire card if that is the intended layering.

*/
