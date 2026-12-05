/*
# HTML Interview Questions and Answers

--Total: 15 Questions

# 1) How do HTML input types such as `email`, `tel`, and `date` help users fill out forms?

Ans:

Input types help browsers present suitable controls and provide built-in validation where applicable.

- `type="email"` checks whether a nonempty value has the shape of an email address.
- `type="tel"` can show a phone keypad on mobile devices. Use a `pattern` if you need to enforce a specific format.
- `type="date"` lets the browser present a date input, typically with a date picker.

<label for="phone">Phone number</label>
<input id="phone" name="phone" type="tel">

# 2) What does `<!DOCTYPE html>` do, and what happens if you omit it?

Ans:

Place `<!DOCTYPE html>` at the beginning of an HTML document to use standards mode. Omitting it in a typical page causes the browser to use quirks mode, which preserves legacy layout behavior and can render the same CSS differently.

# 3) What belongs in the `<head>` and `<body>`, and where can you load an external script?

Ans:

The `<head>` contains document metadata and resources such as the title, stylesheets, and scripts. The `<body>` contains the page content, such as headings, text, images, and links.

<head>
  <script src="your-script.js" defer></script>
</head>

For an external classic script, `defer` lets the browser download it while parsing HTML and run it after parsing, before `DOMContentLoaded`. Use `async` when the script can run independently as soon as it is ready. A regular script near the end of `<body>` runs after the preceding markup has been parsed.

# 4) What is the purpose of the `<title>` element?

Ans:

=>For adding title 
  SEO: Search engines use the title as the main heading for search results.
  Bookmarks/Favorites: When a user bookmarks or adds a webpage to favorites, the <title> tag is used as the default name.

# 5) What does the `<meta>` element do? Give a few common examples.

Ans:

A meta tag is an HTML element used to provide metadata (information about the webpage) to browsers and search engines. Meta tags 
are placed inside the <head> section of an HTML document and help control how the webpage is displayed.

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="A brief description of the webpage.">

1. `<meta charset="UTF-8">`
Purpose: Specifies the character encoding for the HTML document. UTF-8 is the most widely used character encoding that supports
almost all characters and symbols from different languages.

Use: Ensures that special characters like "é", "ü", "😊" are displayed correctly.

2. `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
Purpose: Controls the layout of the page on mobile browsers. It tells the browser how to scale the page, 
making it responsive.

3. `<meta name="description" content="A brief description of the webpage.">`
Purpose: Provides a short description of the webpage. Search engines like Google use this meta tag to display a summary in search results.
Use: Improves SEO by helping search engines understand what your page is about and can increase click-through rates.

# 6) What is the difference between an HTML tag, an element, and its content?

Ans:

                  Opening Tag        Closing Tag  
                     |                   | 
                     |                   | 
                     <p> Interview Happy </p>
                     |  |______________| |           
                     |      Content      |   
                     |                   |
                     |___________________|     
                          HTML Element 
  (A combination of an opening tag, closing tag and content is called an HTML element.)                       
         

# 7) How do block and inline elements behave by default, and when would you use `<div>` or `<span>`?

Ans:

Block tags : Block tags take up the full width of their container by default.
Inline tags only take up as much space as required by their content and do not start on a new line.

Div:
Div a block-level element,it is used for grouping elements. It often acts as a container for other HTML elements. 
Div takes up the full width of its container.

Span:
Span is an inline element, It only occupies as much space as its content requires, making it useful for styling or
manipulating small pieces of content within other elements.

--IMP
Width and height apply to block boxes. They do not apply to non-replaced inline boxes such as a default <span>. Inline replaced elements such as <img> can have width and height.

However, if you need to set width and height on an inline element, you can change its display property to
inline-block or block. This allows inline elements to behave like block elements in terms of layout properties.

> Examples of Block Elements

1. `<div>` - Generic container for block content.
2. `<p>` - Paragraph tag.
3. `<header>` - Header section of a page or section.
4. `<footer>` - Footer section of a page or section.
5. `<section>` - Defines a section in a document.
6. `<article>` - Defines self-contained content, like a blog post.
7. `<nav>` - Container for navigation links.
8. `<aside>` - Sidebar content, often for related or supplementary information.
9. `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>` - Headings, each with decreasing size.
10. `<ul>` - Unordered list, typically for bullet points.

> Examples of Inline Elements

1. `<span>` - Generic inline container for text.
2. `<a>` - Hyperlink to navigate to other pages or locations.
3. `<strong>` - Makes text bold for emphasis.
4. `<em>` - Italicizes text for emphasis.
5. `<img>` - Embeds an image within the text.
6. `<label>` - Associates labels with form inputs.
7. `<input>` - User input element (e.g., text box, radio button).
8. `<abbr>`(Abbreviation) - An abbreviation is a shortened form of a word or phrase.
--  eg:1.<abbr title="HyperText Markup Language">HTML</abbr>
--     2.<p>The official standards are maintained by the <abbr title="World Wide Web Consortium">W3C</abbr>.</p>
9. `<code>` - Displays code snippets inline.
10. `<i>` - Italicizes text (often used for stylistic purposes). 

# 8) What is an anchor element, and how do you use it to create a link?

Ans:

With the help of the **anchor (`<a>`) tag, we can create hyperlinks using the `href` attribute, which is placed 
inside the anchor tag to specify the link’s destination. If we want to open the link in a new tab, we can also use 
the `target attribute with the value `"_blank"`, which is also placed inside the anchor tag.

Example:

<a href="https://www.example.com" target="_blank">Visit Example in New Tab</a>

# 9) What are the `<em>`, `<hr>`, and `<img>` elements used for?

Ans:

- `<em>`(emphasis): Marks stress emphasis. Browsers typically display it in italics.

 -- <p>This is <em>very important</em> information.</p>
 
- `<hr>`: Marks a thematic break, often displayed as a horizontal line.
--
  <p>First Section</p>
  <hr>
  <p>Second Section</p>
--
- `<img>`: Embeds an image using src. The alt attribute supplies a text alternative, which assistive technology can read and browsers can show if the image fails to load.
 
 -- <img src="image.jpg" alt="A description of the image">

# 10) What are semantic HTML elements, and why are they useful?

Ans:

A semantic element clearly describes its meaning to both the Browser and the Developers.
- These tags help organize the structure of a webpage.
- Make code easier to read improve accessibility for screen readers. 
- Play an important role in SEO also.

 Semantic Tags Examples :

- `<header>`: Defines the top section of a webpage, typically where navigation links, logos, or the page title are placed.

- `<footer>`: Marks the bottom part of a webpage, usually containing copyright information, links, or contact details.

- `<article>`: Wraps around independent content that can stand alone, like blog posts, news stories, or articles. Each `<article>` is a complete piece of content.

- `<section>`: Groups related content into sections, like chapters or different topics on a page, helping to organize the layout.

- `<nav>`: Contains navigation links for the website, such as menus, so users can easily find and move to different pages.

- `<aside>`: Holds side content that’s related but not essential to the main content, like ads, links, or extra info that supports the main text.

- `<main>`: Represents the primary content of the page that is unique to that page.It doesn’t include repeated parts like headers, footers, or sidebars.

- `<address>`: Used for providing contact information, like an address, phone number, or email, often about the author or site owner.

- `<details>`: Creates a collapsible section where users can click to show or hide additional information, like FAQs or extra details.

# 11) How should you use the heading elements `<h1>` through `<h6>`?

Ans:

HTML has six heading levels, from `<h1>` to `<h6>`. Use them to represent the page hierarchy. For example, use `<h1>` for the main page heading, `<h2>` for sections, and `<h3>` for their subsections. Use CSS to style the heading size.

# 12) What are void elements in HTML, and how are they written?

Ans:

Void elements cannot contain child content and have no end tag in HTML. Examples include `<img>`, `<br>`, `<hr>`, `<meta>`, `<link>`, and `<input>`.

<img src="image.jpg" alt="A description of the image">
<br>
<link rel="stylesheet" href="styles.css">

HTML permits a trailing slash on a void element, such as `<br />`, but the slash has no effect. A regular element such as `<div>` still needs its closing tag. Writing `<div />` in HTML does not close it.

# 13) What is the difference between an absolute URL and a relative URL?

Ans:

An absolute URL includes a scheme and identifies the resource independently of the current page. For example, `https://example.com/images/logo.svg` includes the full address.

A relative URL is resolved against the document's base URL. On `https://example.com/products/index.html`, `images/logo.svg` resolves to `https://example.com/products/images/logo.svg`, and `/images/logo.svg` resolves to `https://example.com/images/logo.svg`.

# 14) What types of lists does HTML support, and when should you use each one?

Ans:

1.Ordered List (`<ol>`)*
   - Displays items in a numbered order.
   <ol>
       <li>Step 1</li>
       <li>Step 2</li>
       <li>Step 3</li>
   </ol>

2. Unordered List (`<ul>`)
   - Displays items with bullets, without specific order.

   <ul>
       <li>Item 1</li>
       <li>Item 2</li>
       <li>Item 3</li>
   </ul>

3. Description List (`<dl>`)
   - Pairs terms with their definitions.
   - `<dl>` stands for Description List
   - `<dt>` stands for Description Term
   - `<dd>` stands for Description Definition

   <dl>
       <dt>HTML</dt>
       <dd>Hypertext Markup Language</dd>
       <dt>CSS</dt>
       <dd>Cascading Style Sheets</dd>
   </dl>

# 15) How do you structure a table in HTML?

Ans:

>Crisp Notes on Table (How to create table)

1. `<table>`: - Defines a table structure.

2. `<thead>`, `<tbody>`, `<tfoot>`:  - Groups the header, body, and footer content in the table.

3. `<caption>`: - Adds a title to the table.

3. `<tr>`: - Defines a row in the table.

4. `<th>`: - Defines a header cell (bold and centered).

4. `<td>`: - Defines a regular data cell.

5. `rowspan`: - Allows a cell to span across multiple rows.

6. `colspan`: - Allows a cell to span across multiple columns.

Note 🤚: you cannot use rowspan and colspan in internal CSS (or any CSS). These attributes are part of HTML and are used directly
in the markup within table elements (<td> or <th>). CSS is used for styling elements, whereas rowspan and colspan are structural
attributes that define how table cells span across rows or columns.

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Grades Table</title>
  <style>
    table {
      width: 100%;
      border-collapse: collapse;
    }
    table, th, td {
      border: 1px solid black;
    }
    th, td {
      padding: 8px;
      text-align: center;
    }
    th {
      background-color: #f2f2f2;
    }
  </style>
</head>
<body>

  <h2>Student Grades Table (Class 10 - 2024)</h2>
  
  <table>
    <caption>Class 10 - 2024</caption>
    <thead>
      <tr>
        <th rowspan="2">Name</th>
        <th colspan="2">Subjects</th>
      </tr>
      <tr>
        <th>Math</th>
        <th>Science</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Prany</td>
        <td>90</td>
        <td>85</td>
      </tr>
      <tr>
        <td>Sujal</td>
        <td>78</td>
        <td>88</td>
      </tr>
      <tr>
        <td>Rahul</td> <!-- Indian student's name -->
        <td>85</td>
        <td>89</td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td colspan="3">Total Students: 3</td>
      </tr>
    </tfoot>
  </table>

</body>
</html>

*/
