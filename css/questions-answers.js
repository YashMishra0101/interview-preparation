/*
# CSS Interview Questions and Answers

--Total: 22 Questions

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

---Flex Box Youtube Video Link (Lang : English)(cltr + click 👆) : https://youtu.be/phWxA89Dy94?si=Q79vSketdYYc4TKy  [🤚 Watch this video first  ]

--Quick Revision About flex box

In simple language, flexbox helps you design layouts and arrange items within a container according to our
needs, and it also helps us create responsive designs.

> justify-content: Aligns flex items along the main axis, which is set by flex-direction.
> align-items: Aligns flex items along the cross axis, which is perpendicular to the main axis.
> space-between: The space is only between the items no space on the edges (left and right).
> space-around: Equal space around items, but on edges (left and right) spaces are smaller.  
> space-evenly: Equal space everywhere —between items and at the edges.  
> baseline: When you use align-items: baseline, it aligns the text of all items so that their baseline (the line where text sits) is aligned horizontally.
> align-self: The align-self property specifies the alignment for the selected item inside the flexible container.
> align-content: Distributes flex lines along the cross axis when wrapping is enabled and there is extra space.

1. `flex-direction:`  
   - `row`, `row-reverse`, `column`, `column-reverse`.

2. `justify-content:`  
   - `flex-start`, `flex-end`, `center`, `space-around`, `space-between`, `space-evenly`.

3. `align-items:`  
   - `flex-start`, `flex-end`, `center`, `stretch`(this is default), `baseline`.

4. `align-content:`  
   - `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `stretch (this is default)`.

5. `gap` / `row-gap` / `column-gap:`  
   - examples: `10px`, `1rem`, `5%`.

6. `align-self (for child) (It doesn’t affect the main-axis/x-axis ):`  
   - `auto`(Default), `flex-start`, `flex-end`, `center`, `baseline`, `stretch`.

7. `order (for child):`  
   - Numeric values to define item order. Default: `0`.  
   - We can change the order of the items.

8. `flex-grow (for child):`  
   - Specifies how much space an item should take relative to others. Default is `0`.

9. `flex-shrink (for child):`  
   - Specifies how much an item should shrink when space is limited. Default is `1`. 

10. flex-basis (for a flex item)
   - Sets the item's initial main-axis size before free space is distributed.

11.flex-wrap
  -wrap , wrap-reverse   

 >Note (V.V IMP)

 =>
- In a row layout, width can supply the initial main size when flex-basis is auto. The item can still grow or shrink.

- If you use `flex-basis`: It will set the initial size for the item, and `flex-grow` and 
`flex-shrink` will work based on that starting size. The item can grow or shrink depending on
 available space in the container.

# 6) How does CSS Grid lay out rows and columns, and when would you use it instead of Flexbox?

---Grid YouTube Video Link (Lang : English) (Ctrl + click 👆) : https://youtu.be/EiNiSFIPIQE?si=64u3vOQwbkieHFux  [🤚 Watch this video first]

>> Parent (Grid Container) Properties :

--1. For Creating Grid

- grid-template-rows:  1rem 1rem 1rem  or  1fr 1fr 1fr  or  repeat(3, 1fr)  or repeat(3, minmax(2rem, 1fr))  or  repeat(auto-fit, minmax(2rem, 1fr))
- grid-template-columns:  1rem 1rem 1rem  or  1fr 1fr 1fr  or  repeat(3, 1fr)  or repeat(3, minmax(2rem, 1fr))  or  repeat(auto-fit, minmax(2rem, 1fr))


---2. For Creating Gaps

- gap:1rem; (Applies to both rows and columns)  
- row-gap: 1rem;
- column-gap:  1rem;
- gap: 1rem 2rem;  (rows,columns)


---3. For Handling Whole Grid Positioning (Aligning the entire grid within its container)  

- `justify-content`:  - `start`, `end`, `center`, `stretch`, `space-between`, `space-around`, `space-evenly`  
- `align-content`:  - `start`, `end`, `center`, `stretch`, `space-between`, `space-around`, `space-evenly`


---4. For Handling Items from the Parent (Aligning grid items as a group)

- `justify-items`:  - `start`, `end`, `center`, `stretch`  

- `align-items`:  - `start`, `end`, `center`, `stretch`


--5. For Defining Named Areas (Optional)

- `grid-template-areas`:  
  'header header'  
  'main main'  
  'footer footer';
 
  - This property is used to assign names to specific sections of the grid, which can be referred to by grid items.


>>Child (Grid Item) Properties

---1. For Row and Column Spanning

- grid-row: 1 / 2 or span 2 (Defines the start and end of the row or how many rows to span)  

- grid-column: 1 / 2 or span 2 (Defines the start and end of the column or how many columns to span)

- grid-area: row-start / col-start / row-end / col-end  ( Shorthand for Grid Positioning  )

---3. For Aligning Individual Grid Items

- justify-self: `start`, `end`, `center`, `stretch` (Aligns the grid item horizontally within its cell)  

- align-self: `start`, `end`, `center`, `stretch` (Aligns the grid item vertically within its cell)

--Key Notes

# Difference Between Grid and Flexbox:  

- Flexbox is for 1-dimensional layouts (either row or column).  
- Grid is for 2-dimensional layouts (rows and columns).  
- Parent Properties like `justify-content` and `align-content` handle the entire grid.  
- Child Properties like `justify-self` and `align-self` handle individual items.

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

Margin/Padding : 1rem 1rem 1rem 1rem ( Top , Right , Bottom , Left )
Margin/Padding : 1rem 1rem 1rem      ( Top , Left & Right , Bottom )
Margin/Padding : 1rem 1rem           ( Top & Bottom , Left & Right )
Margin/Padding : 1rem                ( Apply on All Direction      )

# 9) What is a CSS preprocessor, and why would you use one?

In simple language, we can say that CSS preprocessors help us write CSS in a better and more flexible way. 
CSS preprocessors offer features such as mixins and functions. A build step compiles the preprocessor syntax into standard CSS.

Top CSS Preprocessor :

1. Sass (SCSS and the indented syntax)
2.LESS
3.Stylus

Features of CSS Preprocessor :

- Variables: Store reusable values like colors and fonts, we can use variable in normal css but However, 
  CSS preprocessors (like Sass) allow you to define variables with more advanced feature manner.
- Nesting: Write CSS in a way that visually mirrors the HTML structure.
- Mathematical Operations: Perform calculations, useful in responsive design.
- Mixins : A mixin is a reusable block of CSS code 
- Functions : Functions allow you to perform operations, transformations, or calculations on CSS values and return the result.

# 10) What is margin collapse in CSS, and when does it happen?

In simple words, margin collapsing is a behavior in CSS where the vertical margins of two elements "combine" or 
"merge" into one margin instead of adding up. This happens with block-level elements (like div, p, etc.) and 
only for vertical margins (top and bottom), not horizontal margins.

--When Does Margin Collapsing Happen? 🕵️‍♀️

1. Adjacent Elements (Sibling Elements) 
   Margins of two sibling elements that touch each other vertically will collapse.  
   - Example:  
     
     <div class="box1"></div>
     <div class="box2"></div>

     If `.box1` has `margin-bottom: 20px` and `.box2` has `margin-top: 30px`, only 30px margin will be applied 
     between them.

2. Parent and First/Last Child 
   Margins of a parent element and its first or last child can collapse if there's no padding, border, 
   or content between them.

   - Example:  

     <div class="parent">
         <div class="child"></div>
     </div>
    
     If `.child` has `margin-top: 20px`, it push the `.parent` , as the margins collapse.

3. Empty Elements*
   If a block-level element has no content, no padding, and no border, its top and bottom margins may 
   collapse into one.

-- Why Does CSS Do This? 😅  

Margin collapsing is a CSS feature designed to avoid unnecessary extra space between elements. 
It simplifies layout rendering by not stacking up margins.


-- Key Points to Remember:

1. Margin collapsing only happens for vertical margins (top and bottom) and for block level element.  
2. When all collapsing margins are positive, the largest one determines the resulting margin.
3. Horizontal margins never collapse.


-- Example to Visualize:

<style>
  .box1 {
    background: lightblue;
    height: 50px;
    margin-bottom: 20px;
  }
  .box2 {
    background: lightgreen;
    height: 50px;
    margin-top: 30px;
  }
</style>

<div class="box1"></div>
<div class="box2"></div>

What happens ?
- Instead of 50px (20px + 30px) spacing between the boxes, you’ll only see 30px.


>Solutions to Margin Collapsing

1. Add Padding  
   - Add padding to the parent element nearest element.  
   - Padding creates a "buffer" that prevents margins from collapsing.  
   ```css
   .parent {
       padding-top: 10px;
      }
   ```

   
   2. Add Borders  
      - Even a transparent border will stop the collapse.  
      ```css
      .parent {
          border: 1px solid transparent;
      }
   ```

   
   3. Use Overflow Property  
      - Set `overflow` to `hidden`, `auto`, or `scroll` on the parent element to contain the child margins.  
      ```css
      .parent {
          overflow: hidden;
      }
   ```

   
   4. Use Display Properties  
      - Change the display type of the parent to `inline-block`, `flex`, or `grid`.  
      - These properties naturally prevent margin collapsing.  
      ```css
      .parent {
          display: flex;
      }
   ```
  
   Summary:  
   The most common and practical methods are padding and overflow: hidden. These are widely used in the 
   industry to handle collapsing margins effectively. Keep it clean and efficient.

# 11) What are CSS pseudo-elements, and how do you use them?

With the help of pseudo-elements, we can use CSS to style specific parts of an element or add extra 
content without modifying the HTML or using JavaScript.

--syntax : 

selector::pseudo-element {
  property: value;
}

Some Examples of Pseudo-elements 

1. `::first-letter`: Styles the first letter of a block of text.
2. `::selection`: Styles the part of text selected by the user.
3. `::before`: Adds content before an element's content.
4. `::after`: Adds content after an element's content.
5. `::marker`: Used to style the markers of list items in ordered (`<ol>`) or unordered (`<ul>`) lists, such as bullets or numbers.

# 12) How can you specify colors in CSS?

>1. Named Colors :

Normal colors names , CSS supports 140 predefined color names, such as:  
- `red`  
- `blue`  
- `green`  
- `black`  
- `white` 

--Example:  

color: red;


>2)RGB (red,blue,green)

In CSS colors are primarily defined using the RGB color model, which stands for Red, Green, and Blue. These three 
primary colors combine in various intensities (from 0 to 255) to create a wide range of colors for use in digital 
designs.

CSS uses RGB because it's suited for screens, which display colors by emitting light. By adjusting the intensity 
of each color channel (R, G, B), you can form millions of colors, making RGB perfect for digital environments.

-- Syntax:

rgb(red, green, blue)

--Examples :

rgb(255, 0, 0): Pure red (maximum red, no green or blue).
rgb(0, 255, 0): Pure green.
rgb(0, 0, 255): Pure blue.
rgb(255, 255, 255): White (all colors at full intensity).
rgb(0, 0, 0): Black (no light emitted from any channel).


>3)RGBA (red,blue,green,alpha)

RGBA in CSS is an extension of the RGB color model. It adds an alpha channel to specify the color's 
opacity (transparency). While RGB focuses solely on the intensity of red, green, and blue, RGBA 
lets you control how transparent  color is.

-- Syntax:

rgba(red, green, blue, alpha)

--Examples :

background-color: rgba(255, 0, 0, 0.5);  A semi-transparent red 


- `red`, `green`, and `blue`: These define the intensity of the primary colors, ranging from 0 to 255.
- `alpha`: Defines the transparency level, ranging from 0 (completely transparent) to 1 (completely opaque).



> 4). Hexadecimal (Hex) Codes

Hex codes are 6-character values representing the intensities of red, green, and blue (RGB) in a color
and they start with a hashtag (#).

Hexadecimal codes are a way to define colors in CSS. These codes use a combination of numbers (0–9) and letters (A–F) to 
represent the intensity of the red, green, and blue (RGB) components of a color. A hexadecimal code consists of 6 characters 
grouped into three pairs: the first two represent red, the next two represent green, and the last two represent blue. 
You can use only numbers, only letters, or a mix of both in these pairs.

-- Examples:  

  - `#FF0000` → Red  
  - `#00FF00` → Green  
  - `#0000FF` → Blue  
  - `#000` → Black (short form)  
  - #05abcd
  - #cdabcd
  - #FF5733
  - #000000

>5. HSL Colors (Hue, Saturation, Lightness)

HSL specifies colors based on hue (0-360°), saturation (0-100%), and lightness (0-100%).  
 
--Syntax

hsl(hue/colors, saturation, lightness);

-- Example:  

color: hsl(2, 100%, 50%);  A shade of orange 
color: hsl(240, 100%, 50%);  Bright blue 
color: hsl(0, 100%, 50%);    Bright red 
color: hsl(90, 100%, 50%);

>6. HSLA Colors (with Transparency)

HSLA adds an alpha channel for transparency, just like `rgba()`.  
- Format: `hsla(hue, saturation, lightness, alpha)`

-- Example:  

color: hsla(30, 100%, 50%, 0.5);  50% transparent orange 


# 13) What are CSS combinators, and what relationships do they match?

With the help of CSS combinators, we can style elements in a more precise and efficient way.


There are four main types:

-- Note 🤚 : 

- A space matches any descendant. The > combinator matches a direct child.
- ~ and + → Sibling combinators (relationships between elements on the same level).

---1. Descendant Combinator (Space)

- What it does: Styles all elements inside another element, no matter how deeply nested.  
- Example: `div p`  
  - This means: Style all `<p>` tags that are inside a `<div>`.  

 
```html

<div class="container">

  <p>Styled paragraph</p> <!-- This will be styled -->

  <div>
    <p>Nested styled paragraph</p> <!-- This will also be styled -->
  </div>

<p>Styled paragraph</p> <!-- This will be styled -->

</div>

```  
  
```css
div p {
  color: blue;
}
```  
- Result: All `<p>` tags inside `<div>` will have blue text.  


--2. Child Combinator (`>`)

- What it does: Styles only the direct children of an element.  
- Example: `div > p`  
  - This means: Style only `<p>` tags that are directly inside a `<div>`.  


```html

<div class="container">

  <p>Direct child paragraph</p> <!-- This will be styled -->

  <div>
    <p>Nested paragraph</p> <!-- This will NOT be styled -->
  </div>

    <p>Direct child paragraph</p> <!-- This will be styled -->

</div>

```  

```css
div > p {
  color: green;
}
```  
- Result: Both direct-child paragraphs will have green text. The nested paragraph will not.


-- 3. General Sibling Combinator (`~`)

- What it does: Styles all siblings (on the same level) after a specific element.  
- Example: `h1 ~ p`  
  - This means: Style all `<p>` tags that come after an `<h1>` in the same parent.  


```html

<h1>Main Heading</h1>
<p>First paragraph</p> <!-- This will be styled -->
<p>Second paragraph</p> <!-- This will also be styled -->
<h1>Another Heading</h1>
 <div>
    <p>Third paragraph</p> <!-- NOT styled because it is not a sibling of the first <h1> -->  
  </div>

```  

```css

h1 ~ p {
  color: red;
}

```  
- Result: All `<p>` tags that are siblings after an `<h1>` will have red text.  


---4. Adjacent Sibling Combinator (`+`)

- What it does: Styles only the next immediate sibling after a specific element.  
- Example: `h1 + p`  
  - This means: Style only the first `<p>` tag that comes right after an `<h1>`.  

```html

<h1>Main Heading</h1>
<p>First paragraph</p> <!-- This will be styled -->
<p>Second paragraph</p> <!-- This will NOT be styled -->

```  

```css
h1 + p {
  font-weight: bold;
}
```  
- Result: Only the first `<p>` tag after `<h1>` will be bold.  


--  Key Difference Between `~` and `+`:  

- `~` (General Sibling): Styles all siblings after a specific element.  
- `+` (Adjacent Sibling): Styles only the first sibling immediately following an element.  

# 14) What are CSS custom properties, and how do you define and use them?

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

# 15) Why can you set the width and height of an inline `<img>` element?

An `<img>` is a replaced element. Its image resource supplies the content and can provide intrinsic dimensions and an aspect ratio. CSS width and height apply to inline replaced elements such as `<img>`. They do not apply to non-replaced inline elements such as a plain `<span>` with its default display.

# 16) How do the `float` and `clear` properties work?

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

# 17) How do `px`, `em`, `rem`, `%`, `vw`, `vh`, and `ch` differ in CSS?

- `px` is a CSS pixel, an absolute CSS length unit.
- `em` is relative to the element's font size. When used in `font-size`, it is relative to the parent's computed font size.
- `rem` is relative to the root element's font size.
- `%` is relative to a reference determined by the property. For example, a percentage width usually refers to the containing block's width.
- `vw` and `vh` measure 1% of the viewport's width and height, respectively.
- `ch` is based on the advance width of the `0` glyph in the current font.

# 18) What is the computed font size of the `<li>` element in the example below?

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

# 19) What is a media query, and how can you use one for a responsive layout?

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

# 20) What is the difference between a CSS transition and a CSS animation?

--Transition

A transition interpolates between old and new values when a CSS property changes, for example on hover or when a class changes.

--Rules/Syntax 

-transition-property : Specifies the name of the CSS property the transition effect is for.

-transition-delay : Specifies a delay (in seconds) for the transition effect.

-transition-duration : Specifies how many seconds or milliseconds a transition effect takes to complete. (e.g., 2s or 500ms).

-transition-timing-function : Specifies the speed curve of the transition effect.
  -ease : slow start, then fast, then end slowly (this is default)
  -linear : same speed from start to end
  -ease-in : effect with a slow start
  -ease-in-out :  effect with a slow start and end
  -cubic-bezier(n,n,n,n) - lets you define your own values in a cubic-bezier function

-transition : A shorthand property for setting the four transition properties into a single property.
  -(e.g., transition: all 0.3s ease).

>Syntax 🤚: transition: property duration timing-function delay;

--About "all"

Use `all` to transition every animatable property whose value changes. Naming the properties gives you more control over what transitions.

---Example 1:

div {
  transition-property: width;
  transition-delay: 1s;
  transition-duration: 2s;
  transition-timing-function: linear;

  transition: width 2s linear 1s;
}

--Example 2 :

 - Second Example (individual properties with shorthand): You get the same result but with more control 
 over which properties transition, while still using shorthand for efficiency. 
 
 .button {
   display: inline-block;
   padding: 10px 20px;
   font-size: 16px;
   color: white;
   background-color: #3498db;
   border: none;
   border-radius: 5px;
   cursor: pointer;
   transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
 }
 
 .button:hover {
   background-color: #2980b9;  // Change background color 
   transform: translateY(-5px); // Move the button 
   box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2); // Add shadow 
 }

---Example 3:

- Third Example (`all`): Applies the transition to all properties that change, and it's much simpler.

.button {
   display: inline-block;
   padding: 10px 20px;
   font-size: 16px;
   color: white;
   background-color: #3498db;
   border: none;
   border-radius: 5px;
   cursor: pointer;
   transition: all 0.3s ease;  // Transition for all changing properties with shorthand 
 }
 
 .button:hover {
   background-color: #2980b9;  // Change background color 
   transform: translateY(-5px); // Move the button 
   box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2); // Add shadow 
 }


--Animation 

An animation uses keyframes to define multiple states. It starts when applied to the element and can run once, repeat a set number of times, or loop continuously.

>Animation Syntax : animation: animationName duration timing-function delay(optional) iteration-count;


--There are two main ways to define animations in CSS:

1. Using the `from` and `to` syntax: This is the simplest form of keyframes where you specify the start (`from`) and end (`to`) states.

 
   @keyframes animation-name {
     from {
        starting styles 
      }
      to {
        ending styles 
      }
    }
    
 
 2. Using percentage-based keyframes:This allows you to define more granular control over the animation's progression by specifying multiple points along the way.
 
    @keyframes animation-name {
      0% {
         start styles 
      }
      50% {
        middle styles 
      }
      100% {
         end styles 
      }
    }

-- Example 1: Grow from Small to Full Size

This animation will make the element smoothly grow from a small size to a full size, while also rounding 
its corners during the process.

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Grow from Small to Full Size</title>
  <style>
    .grow {
      width: 100px;
      height: 100px;
      background-color: #e74c3c;
      animation: growAnimation 2s ease-in-out forwards infinite;    }

     @keyframes growAnimation {
      from {
        transform: scale(0);
        border-radius: 0;
      }
      to {
        transform: scale(1); Grow to normal size 
        border-radius: 5rem;
      }
    }
  </style>
</head>
<body>
  <div class="grow"></div>
</body>
</html>


--Explanation:

1.animation: growAnimation 2s ease-in-out forwards infinite;: This applies the animation, makes it smooth with ease-in-out, and loops infinitely.
2.border-radius: 0 to 5rem: This makes the element gradually become more rounded as it grows.

 
--Example 2:Rotating an Element Using Percentage-based Keyframes
 
 In this example, we rotate an element in a full circle using percentage-based keyframes.

 <!DOCTYPE html>
 <html lang="en">
 <head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Rotation Animation</title>
   <style>
     .rotate {
       width: 100px;
       height: 100px;
       background-color: #3498db;
       animation: rotateAnimation 4s linear infinite;
     }
 
     @keyframes rotateAnimation {
       0% {
         transform: rotate(0deg);  Initial state 
       }
       50% {
         transform: rotate(180deg);  Half rotation 
       }
       100% {
         transform: rotate(360deg);  Full rotation 
       }
     }
   </style>
 </head>
 <body>
   <div class="rotate"></div>
 </body>
 </html>

 
 Explanation:
 - The `@keyframes` uses percentages to define the rotation at different stages.
   - `0%` starts the rotation at `0deg` (no rotation).
   - `50%` rotates it halfway (to `180deg`).
   - `100%` completes the full rotation (`360deg`).
 - The animation lasts for `4 seconds` and runs infinitely with a smooth continuous rotation.


 
> Key Points:
- `from` and `to`: Simplifies animation with just two states (start and end).
- Percentage-based: Allows more detailed control of the animation's progress by specifying intermediate points like `50%`, `75%`, etc.
 

# 21) How can you center a `<div>` horizontally and vertically?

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

# 22) What is CSS inheritance, and which properties inherit by default?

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

*/
