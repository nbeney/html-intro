// Shared guide snippet: "Russian dolls" diagram built with inline styles (no external image needed)
const NEST_DIAGRAM = `
<div style="max-width:340px;margin:12px auto;font:13px monospace;color:#222;">
  <div style="background:#fde2c8;border:2px solid #444;padding:8px;border-radius:6px;">&lt;html&gt;
    <div style="background:#fff3b0;border:2px solid #444;padding:8px;margin-top:6px;border-radius:6px;">&lt;body&gt;
      <div style="background:#c8e6c9;border:2px solid #444;padding:8px;margin-top:6px;border-radius:6px;">&lt;p&gt;
        <div style="background:#bbdefb;border:2px solid #444;padding:8px;margin-top:6px;border-radius:6px;">&lt;strong&gt; Hello! &lt;/strong&gt;</div>
      &lt;/p&gt;</div>
    &lt;/body&gt;</div>
  &lt;/html&gt;</div>
</div>`;

window.HTMLB_LESSONS = {

  /* ======================================================================
     1. GETTING STARTED
     ====================================================================== */
  '🚀 Getting started': [
    {
      title: 'Welcome to HTML Intro',
      guide: `
<h3>Welcome! 👋</h3>
<p><b>HTML</b> (HyperText Markup Language) is the language that gives every web page its <b>structure and meaning</b>: this is a heading, this is a paragraph, this is a link, this is an image. Every website you've ever visited is built on it.</p>
<p>HTML is <i>not</i> a programming language. It doesn't calculate or make decisions. It <b>describes content</b>, and the browser turns that description into a page.</p>
<h4>How this playground works</h4>
<ul>
<li><b>GUIDE:</b> the lesson you're reading.</li>
<li><b>BLOCKS:</b> your page drawn as visual blocks. You can drag, drop and edit them.</li>
<li><b>HTML:</b> the same page as text. Blocks and HTML are always in sync: change one and the other follows. ✨</li>
<li><b>RESULT:</b> what a browser actually shows.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>In the HTML pane, change "Hello, world!" to your own words. Watch the Result and the Blocks change.</li>
<li>Look at the Blocks pane and find the block for the paragraph.</li>
</ol>
<h4>🎨 About the looks</h4>
<p>Pages here look plain, and that's on purpose: HTML is about <i>structure</i>. Colors, fonts and layout are the job of <b>CSS</b>. When you're ready, visit our sister site <b>CSS Intro</b> at <a href="https://css.icantech.org" target="_blank" rel="noopener">css.icantech.org</a>.</p>
<h4>🏆 Challenges</h4>
<ol>
<li>Replace the heading text with your name.</li>
<li>Add a second paragraph below the first.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>My first page</title>
</head>
<body>
    <h1>Hello, world!</h1>
    <p>This is my very first web page.</p>
</body>
</html>
`
    },
    {
      title: 'Elements and tags',
      guide: `
<h3>Elements: the building bricks 🧱</h3>
<p>An HTML page is made of <b>elements</b>. Most elements have an <b>opening tag</b>, some <b>content</b>, and a <b>closing tag</b>:</p>
<pre><code>&lt;p&gt;Hello there!&lt;/p&gt;</code></pre>
<ul>
<li><code>&lt;p&gt;</code> is the <b>opening tag</b>. The name says what kind of element it is (<code>p</code> = paragraph).</li>
<li><code>Hello there!</code> is the <b>content</b>.</li>
<li><code>&lt;/p&gt;</code> is the <b>closing tag</b>, the same name with a slash.</li>
</ul>
<p>The browser reads the tags and decides how to show the content. It never shows the tags themselves.</p>
<h4>Some elements you'll use all the time</h4>
<ul>
<li><code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>: headings (<code>h1</code> is the most important)</li>
<li><code>&lt;p&gt;</code>: paragraph</li>
<li><code>&lt;strong&gt;</code>: important text (usually bold)</li>
<li><code>&lt;em&gt;</code>: emphasized text (usually italic)</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Change <code>h1</code> to <code>h2</code> in <b>both</b> the opening and closing tags. The heading gets smaller.</li>
<li>Delete a closing tag. What happens in the Result? (Put it back!)</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a new paragraph about your favourite food.</li>
<li>Wrap a word of it in <code>&lt;strong&gt;</code> tags.</li>
<li>Try all six heading levels, <code>h1</code> to <code>h6</code>. What do you notice?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Elements and tags</title>
</head>
<body>
    <h1>Meet the elements</h1>
    <p>A paragraph is the most common element on the web.</p>
    <p>You can make a word <strong>important</strong> or <em>emphasized</em>.</p>
</body>
</html>
`
    },
    {
      title: 'Russian dolls: nesting',
      guide: `
<h3>Elements live inside elements 🪆</h3>
<p>Elements can contain <b>other elements</b>, like Russian nesting dolls. The inner element must be completely closed before the outer one closes:</p>
${NEST_DIAGRAM}
<pre><code>&lt;p&gt;Hello, &lt;strong&gt;friend&lt;/strong&gt;!&lt;/p&gt;</code></pre>
<p>Here the <code>&lt;strong&gt;</code> is a <b>child</b> of the <code>&lt;p&gt;</code>, and the <code>&lt;p&gt;</code> is its <b>parent</b>. Elements with the same parent are <b>siblings</b>. The whole structure is a <b>tree</b>.</p>
<h4>⚠️ The golden rule</h4>
<p>Close things in the reverse order you opened them. This is wrong:</p>
<pre><code>&lt;p&gt;&lt;strong&gt;Oops&lt;/p&gt;&lt;/strong&gt;</code></pre>
<p>The Blocks pane is perfect for seeing this: each element is a block, and children sit <i>inside</i> their parent block.</p>
<h4>Try it</h4>
<ol>
<li>In the Blocks pane, drag a block into another block and see how the HTML changes.</li>
<li>In the HTML pane, wrap the word "dolls" in an <code>&lt;em&gt;</code> and find it in the Blocks.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Put an <code>&lt;em&gt;</code> inside a <code>&lt;strong&gt;</code> inside a <code>&lt;p&gt;</code>: a three-level doll!</li>
<li>Can you spot the parent, the children and the siblings of the <code>&lt;h1&gt;</code>? (Hint: its parent is <code>&lt;body&gt;</code>.)</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Nesting</title>
</head>
<body>
    <h1>Russian dolls</h1>
    <p>HTML elements are like <strong>nesting dolls</strong>.</p>
    <p>Each one can hold <em>other elements</em> inside.</p>
</body>
</html>
`
    },
    {
      title: 'The page skeleton',
      guide: `
<h3>Every page has the same bones 🦴</h3>
<p>Look at the HTML. Every proper page follows this skeleton:</p>
<ul>
<li><code>&lt;!DOCTYPE html&gt;</code>: tells the browser "this is modern HTML". It isn't an element.</li>
<li><code>&lt;html lang="en"&gt;</code>: the root element that contains everything. <code>lang</code> declares the page language, which helps screen readers and translators.</li>
<li><code>&lt;head&gt;</code>: information <i>about</i> the page. Nothing in it appears in the page itself.
  <ul>
  <li><code>&lt;meta charset="utf-8"&gt;</code>: lets the page show accents, emojis and other alphabets correctly.</li>
  <li><code>&lt;title&gt;</code>: the text on the browser tab, and in search results.</li>
  </ul></li>
<li><code>&lt;body&gt;</code>: everything the visitor sees.</li>
</ul>
<p>Notice <code>&lt;meta&gt;</code> has no closing tag and no content. It's a <b>void element</b>. Others you'll meet: <code>&lt;br&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;input&gt;</code>.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>&lt;title&gt;</code>. Where would you see it in a real browser? (The tab!)</li>
<li>Move the <code>&lt;h1&gt;</code> out of <code>&lt;body&gt;</code> using the Blocks pane. What does the Blocks pane tell you?</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Change <code>lang="en"</code> to another language code like <code>fr</code> or <code>pt</code>.</li>
<li>Add a <code>&lt;meta name="description" content="..."&gt;</code> in the head: search engines may show it under the page title.</li>
<li>Add an emoji to the title: <code>&lt;title&gt;🐱 Cat Club&lt;/title&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Cat Club</title>
</head>
<body>
    <h1>Welcome to Cat Club 🐱</h1>
    <p>Only cat lovers allowed.</p>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     2. TEXT
     ====================================================================== */
  '📝 Working with text': [
    {
      title: 'Headings and paragraphs',
      guide: `
<h3>Headings and paragraphs</h3>
<p>Good pages are like good books: they have a title, chapters, and sub-chapters.</p>
<ul>
<li><code>&lt;h1&gt;</code>: the main title. Use <b>one per page</b>.</li>
<li><code>&lt;h2&gt;</code>: major sections. <code>&lt;h3&gt;</code>: sub-sections, and so on down to <code>&lt;h6&gt;</code>.</li>
<li><code>&lt;p&gt;</code>: a paragraph of text.</li>
</ul>
<p>⚠️ Choose headings for their <b>meaning</b>, not their size. Don't use <code>&lt;h3&gt;</code> just because it looks right: size is CSS's job. Screen readers and search engines use headings as a table of contents, so don't skip levels (<code>h2</code> to <code>h4</code>).</p>
<h4>Whitespace trick</h4>
<p>HTML squashes extra spaces and line breaks into one space. Pressing Enter 10 times in a paragraph does nothing! To start a new paragraph, you need a new <code>&lt;p&gt;</code>.</p>
<h4>Try it</h4>
<ol>
<li>Add many spaces and blank lines inside a paragraph in the HTML pane. The result ignores them.</li>
<li>Add an <code>&lt;h3&gt;</code> under "Habitat" called "Where they live".</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write a short page about your favourite animal with one <code>h1</code>, three <code>h2</code> sections and a paragraph under each.</li>
<li>Check the outline in Blocks: does it look like a table of contents?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Penguins</title>
</head>
<body>
    <h1>All about penguins</h1>
    <p>Penguins are birds that cannot fly, but they are superb swimmers.</p>

    <h2>Habitat</h2>
    <p>Most penguins live in the Southern Hemisphere.</p>

    <h2>Diet</h2>
    <p>They eat fish, squid and krill.</p>
</body>
</html>
`
    },
    {
      title: 'Emphasis and line breaks',
      guide: `
<h3>Giving words a role 🎭</h3>
<p>Some elements work inside a paragraph, on just a few words. They're called <b>inline</b> elements:</p>
<ul>
<li><code>&lt;strong&gt;</code>: <b>strong importance</b> (shown bold)</li>
<li><code>&lt;em&gt;</code>: <i>stress emphasis</i>, like the word you'd lean on when speaking (shown italic)</li>
<li><code>&lt;mark&gt;</code>: <mark>highlighted</mark> text, like a marker pen</li>
<li><code>&lt;sub&gt;</code> and <code>&lt;sup&gt;</code>: H<sub>2</sub>O and E = mc<sup>2</sup></li>
<li><code>&lt;del&gt;</code> and <code>&lt;ins&gt;</code>: <del>removed</del> and <ins>inserted</ins> text</li>
</ul>
<p>They look like bold or italic, but the point is <i>meaning</i>. Screen readers can change their voice for <code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code>.</p>
<h4>Breaks and lines</h4>
<ul>
<li><code>&lt;br&gt;</code>: a line break within a paragraph (good for poems and addresses).</li>
<li><code>&lt;hr&gt;</code>: a horizontal line, a "theme break" between topics.</li>
</ul>
<p>Both are <b>void elements</b>: no closing tag.</p>
<h4>Try it</h4>
<ol>
<li>Add a <code>&lt;mark&gt;</code> around "Friday".</li>
<li>Add another line to the poem using <code>&lt;br&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write the chemical formula for carbon dioxide (CO<sub>2</sub>).</li>
<li>Write a sale: <code>&lt;del&gt;$20&lt;/del&gt; $12</code>.</li>
<li>Write a sentence where <code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code> are both used, and explain to a friend why.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Emphasis</title>
</head>
<body>
    <h1>Party plan</h1>
    <p>The party is on <strong>Friday</strong> at <em>exactly</em> 6pm. Please do not be late!</p>

    <hr>

    <p>
        Roses are red,<br>
        Violets are blue,<br>
        HTML is fun,<br>
        And so are you.
    </p>
</body>
</html>
`
    },
    {
      title: 'Lists',
      guide: `
<h3>Lists 📋</h3>
<p>HTML has three kinds of lists. The first two use <code>&lt;li&gt;</code> (list item) elements inside a container:</p>
<ul>
<li><code>&lt;ul&gt;</code>: <b>unordered</b> list (bullets). Order doesn't matter, like a shopping list.</li>
<li><code>&lt;ol&gt;</code>: <b>ordered</b> list (numbers). Order matters, like a recipe.</li>
<li><code>&lt;dl&gt;</code>: <b>description</b> list, with <code>&lt;dt&gt;</code> (term) and <code>&lt;dd&gt;</code> (description) pairs. Perfect for glossaries.</li>
</ul>
<p>Russian dolls again: only <code>&lt;li&gt;</code> elements go directly inside a <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code>. To <b>nest</b> a list, put the inner list <i>inside an <code>&lt;li&gt;</code></i>, not next to it.</p>
<p>Handy <code>&lt;ol&gt;</code> attributes: <code>start="5"</code> (begin at 5), <code>reversed</code> (count down), <code>type="A"</code> (letters).</p>
<h4>Try it</h4>
<ol>
<li>Change the shopping <code>&lt;ul&gt;</code> to <code>&lt;ol&gt;</code> (both tags!).</li>
<li>Add <code>reversed</code> to the pancake list: <code>&lt;ol reversed&gt;</code>.</li>
<li>In Blocks, find the nested list inside "Fruit". Where does it sit?</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make a "Top 5 movies" list that counts down from 5 to 1.</li>
<li>Add a sub-list of toppings inside one of the pancake steps.</li>
<li>Build a small glossary with <code>&lt;dl&gt;</code> for three words you know well.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Lists</title>
</head>
<body>
    <h2>Shopping list</h2>
    <ul>
        <li>Bread</li>
        <li>Fruit
            <ul>
                <li>Apples</li>
                <li>Bananas</li>
            </ul>
        </li>
        <li>Milk</li>
    </ul>

    <h2>Pancakes</h2>
    <ol>
        <li>Mix flour, eggs and milk.</li>
        <li>Heat the pan.</li>
        <li>Pour and flip.</li>
    </ol>

    <h2>Glossary</h2>
    <dl>
        <dt>HTML</dt>
        <dd>The language that structures web pages.</dd>
        <dt>Element</dt>
        <dd>A building brick of a page.</dd>
    </dl>
</body>
</html>
`
    },
    {
      title: 'Quotes, code and abbreviations',
      guide: `
<h3>Elements with meaning 💬</h3>
<p>HTML has elements for many special kinds of text:</p>
<ul>
<li><code>&lt;blockquote&gt;</code>: a longer quotation, as its own block. Add <code>cite="url"</code> for the source.</li>
<li><code>&lt;q&gt;</code>: a short inline quote. The browser adds quotation marks for you.</li>
<li><code>&lt;cite&gt;</code>: the title of a work (a book, a film).</li>
<li><code>&lt;code&gt;</code>: a bit of computer code.</li>
<li><code>&lt;pre&gt;</code>: <b>pre</b>formatted text: spaces and line breaks are kept exactly. Great for code with <code>&lt;code&gt;</code> inside.</li>
<li><code>&lt;abbr title="..."&gt;</code>: an abbreviation. Hover to see the full meaning.</li>
<li><code>&lt;time datetime="2026-12-25"&gt;</code>: a date/time that machines can read.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Hover over "HTML" in the Result. A tooltip appears thanks to <code>title</code>.</li>
<li>Add extra spaces inside the <code>&lt;pre&gt;</code> block and see them preserved. Compare with a normal paragraph.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Quote your favourite movie line with <code>&lt;blockquote&gt;</code> and name it using <code>&lt;cite&gt;</code>.</li>
<li>Add an abbreviation like <code>NASA</code> or <code>LOL</code> with its meaning.</li>
<li>Use <code>&lt;time&gt;</code> for your birthday.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Quotes and code</title>
</head>
<body>
    <h1>Words, words, words</h1>

    <blockquote>
        <p>The only way to do great work is to love what you do.</p>
    </blockquote>

    <p>As the saying goes, <q>practice makes progress</q>.</p>

    <p>I am learning <abbr title="HyperText Markup Language">HTML</abbr>.</p>

    <p>To make a heading, use the <code>h1</code> element:</p>
    <pre><code>&lt;h1&gt;
    My heading
&lt;/h1&gt;</code></pre>

    <p>See you on <time datetime="2026-12-25">Christmas Day</time>!</p>
</body>
</html>
`
    },
    {
      title: 'Comments and special characters',
      guide: `
<h3>Two tricks every coder needs</h3>
<h4>💭 Comments</h4>
<p>A comment is a note for humans that the browser ignores:</p>
<pre><code>&lt;!-- TODO: add more cat photos --&gt;</code></pre>
<p>Use comments to explain your code, or to temporarily switch off a piece without deleting it.</p>
<h4>🔣 Special characters (entities)</h4>
<p>The characters <code>&lt;</code> and <code>&gt;</code> mean "tag" to the browser. To show them as text, use <b>entities</b>, short codes that begin with <code>&amp;</code> and end with <code>;</code>:</p>
<ul>
<li><code>&amp;lt;</code> gives &lt;</li>
<li><code>&amp;gt;</code> gives &gt;</li>
<li><code>&amp;amp;</code> gives &amp;</li>
<li><code>&amp;quot;</code> gives "</li>
<li><code>&amp;copy;</code> gives &copy; and <code>&amp;nbsp;</code> gives a non-breaking space</li>
</ul>
<p>With <code>&lt;meta charset="utf-8"&gt;</code> you can usually type emojis and letters like é, ñ, 日本 directly. 🎉</p>
<h4>Try it</h4>
<ol>
<li>Remove the comment markers around the "secret" paragraph to reveal it.</li>
<li>Replace <code>&amp;lt;</code> with a real <code>&lt;</code> in the code sample, and see how the browser gets confused.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write a paragraph that shows the text: <code>Use &lt;p&gt; for paragraphs</code>.</li>
<li>Add a copyright line: © 2026 Your Name.</li>
<li>Hide a paragraph with a comment, and add a comment note to yourself.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Comments and entities</title>
</head>
<body>
    <!-- This comment is invisible in the result. -->
    <h1>Secrets</h1>

    <p>Visible paragraph.</p>

    <!--
    <p>This paragraph is hidden. Remove the comment markers to reveal it!</p>
    -->

    <p>To make a paragraph, write &lt;p&gt;Hello&lt;/p&gt;.</p>
    <p>Salt &amp; pepper</p>
    <p>&copy; 2026 My Website</p>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     3. LINKS AND IMAGES
     ====================================================================== */
  '🔗 Links and images': [
    {
      title: 'Attributes',
      guide: `
<h3>Attributes: extra settings ⚙️</h3>
<p>Elements can carry extra information called <b>attributes</b>. They live in the <b>opening tag</b>, written as <code>name="value"</code>:</p>
<pre><code>&lt;p lang="fr" title="A French greeting"&gt;Bonjour!&lt;/p&gt;</code></pre>
<ul>
<li>Separate attributes with a space.</li>
<li>Put values in quotes.</li>
<li>Some attributes have no value; their presence is enough (like <code>reversed</code> or <code>disabled</code>).</li>
</ul>
<h4>Global attributes: work on any element</h4>
<ul>
<li><code>id</code>: a unique name for one element on the page.</li>
<li><code>class</code>: a label shared by many elements (mostly used by CSS).</li>
<li><code>title</code>: a tooltip shown on hover.</li>
<li><code>lang</code>: the language of this element's text.</li>
<li><code>hidden</code>: hides the element.</li>
</ul>
<p>In the Blocks pane, attributes are displayed on each block. Try editing them there!</p>
<h4>Try it</h4>
<ol>
<li>Hover over the heading in the Result to see its <code>title</code> tooltip.</li>
<li>Add the <code>hidden</code> attribute to one paragraph.</li>
<li>Change an <code>id</code> value in the Blocks pane. Does the Result change?</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a <code>title</code> to every paragraph.</li>
<li>Write a Spanish greeting with <code>lang="es"</code>.</li>
<li>Give two elements the same <code>class</code> and one a unique <code>id</code>. Why can't two elements share an id?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Attributes</title>
</head>
<body>
    <h1 id="main-title" title="Hover over me!">Attributes</h1>
    <p class="greeting" lang="fr">Bonjour tout le monde!</p>
    <p class="greeting" lang="es">Hola a todos!</p>
    <p class="secret" hidden>You found me!</p>
</body>
</html>
`
    },
    {
      title: 'Links',
      guide: `
<h3>The "H" in HTML: hyperlinks 🌐</h3>
<p>Links are what make the web a <i>web</i>. The <code>&lt;a&gt;</code> (anchor) element creates them, using the <code>href</code> attribute for the destination:</p>
<pre><code>&lt;a href="https://example.com"&gt;Visit Example&lt;/a&gt;</code></pre>
<ul>
<li>The <b>content</b> (the text between the tags) is what visitors click. Make it descriptive: "Read our menu" beats "click here".</li>
<li><code>href</code> = "hypertext reference": the address.</li>
<li><code>target="_blank"</code> opens in a new tab. If you use it, also add <code>rel="noopener"</code> for safety.</li>
<li><code>title</code> adds a tooltip.</li>
</ul>
<h4>Absolute vs relative</h4>
<ul>
<li><b>Absolute:</b> the full address, <code>https://en.wikipedia.org/wiki/Cat</code>. Used for other websites.</li>
<li><b>Relative:</b> a path from the current page, like <code>about.html</code> or <code>images/cat.jpg</code>. Used for your own site's pages.</li>
</ul>
<p>Links can also wrap other elements, such as an image!</p>
<h4>Try it</h4>
<ol>
<li>Click the links in the Result. (Some may be blocked from inside this playground. That's normal.)</li>
<li>Remove <code>target="_blank"</code>. How does the behavior change?</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Create a list of three links to your favourite sites.</li>
<li>Rewrite a "click here" link so the text explains where it goes.</li>
<li>Turn a whole heading into a link, by nesting an <code>&lt;a&gt;</code> inside an <code>&lt;h2&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Links</title>
</head>
<body>
    <h1>Links</h1>

    <p>Learn about cats on <a href="https://en.wikipedia.org/wiki/Cat" target="_blank" rel="noopener">Wikipedia</a>.</p>

    <p>Or visit <a href="https://example.com" title="An example website">Example.com</a>.</p>

    <p>Click here to see my <a href="about.html">About page</a>. (It doesn't exist yet!)</p>
</body>
</html>
`
    },
    {
      title: 'Jumping around: anchors and more links',
      guide: `
<h3>Links that jump around 🦘</h3>
<p>Links aren't just for other websites:</p>
<h4>📍 Same-page links</h4>
<p>Give an element an <code>id</code>, then link to it with <code>#</code> plus that id:</p>
<pre><code>&lt;h2 id="chapter2"&gt;Chapter 2&lt;/h2&gt;
&lt;a href="#chapter2"&gt;Jump to chapter 2&lt;/a&gt;</code></pre>
<p>This is how tables of contents and "back to top" links work.</p>
<h4>📧 Other kinds of links</h4>
<ul>
<li><code>href="mailto:hi@example.com"</code>: opens an email.</li>
<li><code>href="tel:+441234567890"</code>: starts a phone call on phones.</li>
<li><code>href="notes.pdf" download</code>: downloads a file.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Click the links in the table of contents. The page jumps.</li>
<li>Click "Back to top".</li>
<li>Change an <code>id</code> without changing the link. The link stops working. Why?</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a fourth chapter, with an id, and a link to it in the table of contents.</li>
<li>Add a <code>mailto:</code> link at the bottom.</li>
<li>Make "Back to top" link to the <code>id</code> of the <code>&lt;h1&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Anchors</title>
</head>
<body>
    <h1 id="top">The Great Book</h1>

    <h2>Contents</h2>
    <ul>
        <li><a href="#ch1">Chapter 1</a></li>
        <li><a href="#ch2">Chapter 2</a></li>
        <li><a href="#ch3">Chapter 3</a></li>
    </ul>

    <h2 id="ch1">Chapter 1: The Beginning</h2>
    <p>Once upon a time, there was a web page with a very long story. It needed lots of text to make the page scroll.</p>
    <p>The hero kept walking. And walking. And walking some more. The road was long and the paragraphs were many.</p>
    <p>Still walking. Nothing but road ahead and the occasional tree.</p>
    <p><a href="#top">Back to top</a></p>

    <h2 id="ch2">Chapter 2: The Middle</h2>
    <p>The hero met a friendly dragon. They became friends, which was unexpected.</p>
    <p>The dragon loved reading HTML. It had very strong opinions about closing tags.</p>
    <p>Together, they climbed a mountain made of nested lists.</p>
    <p><a href="#top">Back to top</a></p>

    <h2 id="ch3">Chapter 3: The End</h2>
    <p>And they all validated happily ever after.</p>
    <p><a href="#top">Back to top</a></p>
</body>
</html>
`
    },
    {
      title: 'Images',
      guide: `
<h3>Pictures! 🖼️</h3>
<p>The <code>&lt;img&gt;</code> element shows an image. It's a <b>void element</b> (no closing tag) whose work is done by attributes:</p>
<pre><code>&lt;img src="cat.jpg" alt="A grey cat asleep on a sofa" width="300"&gt;</code></pre>
<ul>
<li><code>src</code>: where the picture file is (a path or full URL).</li>
<li><code>alt</code>: <b>alternative text</b>, a short description. It's read aloud by screen readers, shown if the image fails to load, and used by search engines. <b>Never skip it!</b></li>
<li><code>width</code> / <code>height</code>: size in pixels. Giving at least width helps the page load smoothly.</li>
</ul>
<h4>Writing good alt text</h4>
<ul>
<li>Describe what matters in context, briefly: "Golden retriever catching a frisbee".</li>
<li>Don't start with "Image of...": the screen reader already says it's an image.</li>
<li>For purely decorative images, use an empty alt: <code>alt=""</code>.</li>
</ul>
<h4>Figures and captions</h4>
<p>To pair an image with a caption, wrap them in <code>&lt;figure&gt;</code> and use <code>&lt;figcaption&gt;</code>.</p>
<p>📸 The pictures here come from picsum.photos, a free service for sample photos. They need an internet connection.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>width</code> from <code>300</code> to <code>150</code>.</li>
<li>Break the image on purpose by changing the <code>src</code> to a bad address. See the <code>alt</code> text appear instead.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Wrap the second image in a link (<code>&lt;a&gt;</code>) to make it clickable.</li>
<li>Write great alt text for each picture.</li>
<li>Add a <code>&lt;figcaption&gt;</code> to the second image.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Images</title>
</head>
<body>
    <h1>My photo album</h1>

    <img src="https://picsum.photos/id/237/300/200" alt="A black puppy looking up at the camera" width="300">

    <figure>
        <img src="https://picsum.photos/id/1015/300/200" alt="A river winding through a valley" width="300">
        <figcaption>A river in the mountains.</figcaption>
    </figure>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     4. PAGE STRUCTURE
     ====================================================================== */
  '🏗️ Page structure': [
    {
      title: 'div and span',
      guide: `
<h3>Generic containers 📦</h3>
<p>Sometimes you need to group things, but no existing element fits. HTML has two "blank" elements with no special meaning:</p>
<ul>
<li><code>&lt;div&gt;</code>: a generic <b>block</b> container. It starts on a new line, like a paragraph.</li>
<li><code>&lt;span&gt;</code>: a generic <b>inline</b> container. It sits inside text, like <code>&lt;strong&gt;</code>.</li>
</ul>
<p>On their own they change nothing visible, but they're perfect for grouping things so you can style them later with CSS (using <code>class</code> and <code>id</code>) 🎨, or find them with JavaScript.</p>
<h4>Block vs inline</h4>
<p><b>Block</b> elements (<code>div</code>, <code>p</code>, <code>h1</code>, <code>ul</code>...) stack vertically, each on its own line. <b>Inline</b> elements (<code>span</code>, <code>a</code>, <code>strong</code>, <code>img</code>...) flow along inside a line of text.</p>
<p>💡 Rule of thumb: reach for <code>div</code> and <code>span</code> only if no meaningful element fits. The next lesson shows the better options.</p>
<h4>Try it</h4>
<ol>
<li>In Blocks, see how each <code>&lt;div class="card"&gt;</code> groups a heading and a paragraph.</li>
<li>Add a <code>&lt;span class="price"&gt;</code> around a word in a paragraph. Nothing changes visually. That's expected!</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a third card for a drink. Use the same structure.</li>
<li>Put a <code>&lt;div&gt;</code> around the two cards to group them as a "menu".</li>
<li>Look at the page in CSS Intro later: this grouping is what makes styling possible!</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>div and span</title>
</head>
<body>
    <h1>Cafe menu</h1>

    <div class="card">
        <h2>Pancakes</h2>
        <p>Fluffy and warm. Only <span class="price">$5</span>.</p>
    </div>

    <div class="card">
        <h2>Hot chocolate</h2>
        <p>Thick and sweet. Only <span class="price">$3</span>.</p>
    </div>
</body>
</html>
`
    },
    {
      title: 'Semantic page layout',
      guide: `
<h3>Giving structure meaning 🏛️</h3>
<p>A <code>&lt;div&gt;</code> says nothing about its contents. HTML5 gave us <b>semantic elements</b> that describe the <i>role</i> of each part of a page:</p>
<ul>
<li><code>&lt;header&gt;</code>: introductory content: logo, site title, tagline.</li>
<li><code>&lt;nav&gt;</code>: a group of main navigation links.</li>
<li><code>&lt;main&gt;</code>: the main content of the page. <b>Use only one</b> per page.</li>
<li><code>&lt;section&gt;</code>: a themed group of content, usually with a heading.</li>
<li><code>&lt;article&gt;</code>: a self-contained piece that would make sense alone: a blog post, a news story, a comment.</li>
<li><code>&lt;aside&gt;</code>: side content, loosely related: a sidebar, a fun fact.</li>
<li><code>&lt;footer&gt;</code>: closing info: copyright, contact, links.</li>
</ul>
<h4>Why bother?</h4>
<ul>
<li>♿ Screen reader users can jump straight to "main" or "navigation".</li>
<li>🔍 Search engines understand your page better.</li>
<li>🧹 Your code is easier to read than a pile of <code>&lt;div&gt;</code>s.</li>
</ul>
<p>Visually, they look like plain blocks: just like divs! The difference is in the meaning. Look at the Blocks pane to see the structure as a layered page.</p>
<h4>Try it</h4>
<ol>
<li>Find each semantic element in the Blocks pane.</li>
<li>Add another <code>&lt;article&gt;</code> inside <code>&lt;main&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Build the page skeleton for your own blog: header, nav, main with two articles, aside and footer.</li>
<li>Decide: is a "contact" link list inside the footer a <code>&lt;nav&gt;</code>? (Both answers can be okay: discuss why!)</li>
<li>Replace one semantic element with a <code>&lt;div&gt;</code> and think about what's lost.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Semantic layout</title>
</head>
<body>
    <header>
        <h1>The Cat Blog 🐱</h1>
        <p>Stories from the sofa</p>
    </header>

    <nav>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Posts</a></li>
            <li><a href="#">About</a></li>
        </ul>
    </nav>

    <main>
        <article>
            <h2>Why cats love boxes</h2>
            <p>A box is a fort, a bed and a mystery all at once.</p>
        </article>

        <article>
            <h2>The 3am zoomies</h2>
            <p>Nobody knows why. Everybody suffers.</p>
        </article>
    </main>

    <aside>
        <h2>Did you know?</h2>
        <p>A group of cats is called a clowder.</p>
    </aside>

    <footer>
        <p>&copy; 2026 The Cat Blog</p>
    </footer>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     5. TABLES
     ====================================================================== */
  '📊 Tables': [
    {
      title: 'Your first table',
      guide: `
<h3>Tables: data in rows and columns 🧮</h3>
<p>Use tables for <b>tabular data</b>: things that make sense in a grid, like schedules, scores and prices. (Not for page layout. That's CSS's job.)</p>
<p>Think of Russian dolls again, three levels deep:</p>
<ul>
<li><code>&lt;table&gt;</code>: the whole table</li>
<li><code>&lt;tr&gt;</code>: a <b>t</b>able <b>r</b>ow</li>
<li><code>&lt;th&gt;</code>: a <b>t</b>able <b>h</b>eader cell (bold and centered by default)</li>
<li><code>&lt;td&gt;</code>: a <b>t</b>able <b>d</b>ata cell</li>
</ul>
<p>A table is built <b>row by row</b>. Each row lists its cells from left to right. Every row should have the same number of cells.</p>
<p>🖍️ Tables have no borders by default. We've added a <code>border="1"</code> attribute to help you see the grid while learning. It's an old trick: the proper way is CSS, which you can learn at <a href="https://css.icantech.org" target="_blank" rel="noopener">css.icantech.org</a>.</p>
<h4>Try it</h4>
<ol>
<li>Add a new row for Wednesday.</li>
<li>Look at the Blocks pane: how many cells does each row have?</li>
<li>Change a <code>&lt;th&gt;</code> to <code>&lt;td&gt;</code> to see how header cells differ.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a "Break" column to the schedule.</li>
<li>Build a table of your 3 favourite games with columns Name, Platform, Rating.</li>
<li>What happens if one row has one cell fewer than the others?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Tables</title>
</head>
<body>
    <h1>School timetable</h1>

    <table border="1">
        <tr>
            <th>Day</th>
            <th>First lesson</th>
            <th>Second lesson</th>
        </tr>
        <tr>
            <td>Monday</td>
            <td>Maths</td>
            <td>Art</td>
        </tr>
        <tr>
            <td>Tuesday</td>
            <td>Science</td>
            <td>Music</td>
        </tr>
    </table>
</body>
</html>
`
    },
    {
      title: 'Better tables',
      guide: `
<h3>Tables with structure 🏢</h3>
<p>Larger tables benefit from labelled parts:</p>
<ul>
<li><code>&lt;caption&gt;</code>: the table's title (first child of <code>&lt;table&gt;</code>).</li>
<li><code>&lt;thead&gt;</code>: the header rows.</li>
<li><code>&lt;tbody&gt;</code>: the main rows.</li>
<li><code>&lt;tfoot&gt;</code>: summary rows, like totals.</li>
</ul>
<h4>Merging cells</h4>
<ul>
<li><code>colspan="2"</code>: a cell stretches across 2 columns.</li>
<li><code>rowspan="2"</code>: a cell stretches down 2 rows.</li>
</ul>
<p>When a cell spans, remember to <b>leave out</b> the cells it replaces, or the row gets too long.</p>
<h4>♿ Accessibility</h4>
<p>On header cells, <code>scope="col"</code> or <code>scope="row"</code> tells screen readers whether the header labels a column or a row.</p>
<h4>Try it</h4>
<ol>
<li>Look at the "Total" row. It uses <code>colspan="2"</code>. Change it to <code>1</code>. What breaks?</li>
<li>Add a new item to the <code>&lt;tbody&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a "Cost" cell for a new item and update the total.</li>
<li>Make the "Fruit" cell span two rows with <code>rowspan</code>: remember to remove a cell elsewhere!</li>
<li>Add a <code>&lt;caption&gt;</code> to a table of your own.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Better tables</title>
</head>
<body>
    <table border="1">
        <caption>Party shopping</caption>
        <thead>
            <tr>
                <th scope="col">Item</th>
                <th scope="col">Quantity</th>
                <th scope="col">Cost</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <th scope="row">Balloons</th>
                <td>20</td>
                <td>$10</td>
            </tr>
            <tr>
                <th scope="row">Cake</th>
                <td>1</td>
                <td>$25</td>
            </tr>
        </tbody>
        <tfoot>
            <tr>
                <td colspan="2">Total</td>
                <td>$35</td>
            </tr>
        </tfoot>
    </table>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     6. FORMS
     ====================================================================== */
  '📋 Forms': [
    {
      title: 'Form basics',
      guide: `
<h3>Talking back to the website 💬</h3>
<p>Forms let visitors <b>type, choose and send</b> information: search boxes, sign-ups, comments. The building blocks:</p>
<ul>
<li><code>&lt;form&gt;</code>: the container. Its <code>action</code> says where to send the data, and <code>method</code> how.</li>
<li><code>&lt;label&gt;</code>: the text that describes a field.</li>
<li><code>&lt;input&gt;</code>: a field. Its <code>type</code> attribute changes what it is: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>date</code>, <code>color</code>, <code>range</code>...</li>
<li><code>&lt;button&gt;</code>: usually <code>type="submit"</code> to send the form.</li>
</ul>
<h4>Labels matter ♿</h4>
<p>Connect a label to its input with matching <code>for</code> and <code>id</code>:</p>
<pre><code>&lt;label for="name"&gt;Name&lt;/label&gt;
&lt;input type="text" id="name" name="name"&gt;</code></pre>
<p>Now clicking the label focuses the field, and screen readers announce it properly. The <code>name</code> attribute is the label used when the data is sent.</p>
<p>⚠️ In this playground a form has nowhere to send its data, so pressing Submit may just reload the preview. That's normal.</p>
<h4>Try it</h4>
<ol>
<li>Click on the word "Email" in the Result. The email field gets focus.</li>
<li>Change the email input's <code>type</code> to <code>text</code> and notice the difference on a phone keyboard.</li>
<li>Try the different types: <code>date</code>, <code>color</code>, <code>range</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a "Favourite colour" field using <code>type="color"</code>.</li>
<li>Add a "Birthday" field using <code>type="date"</code>.</li>
<li>Put each label + input pair inside its own <code>&lt;p&gt;</code> so they stack neatly.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Form basics</title>
</head>
<body>
    <h1>Join the club</h1>

    <form action="#" method="post">
        <p>
            <label for="name">Name</label>
            <input type="text" id="name" name="name">
        </p>
        <p>
            <label for="email">Email</label>
            <input type="email" id="email" name="email">
        </p>
        <p>
            <label for="pw">Password</label>
            <input type="password" id="pw" name="pw">
        </p>
        <button type="submit">Sign up</button>
    </form>
</body>
</html>
`
    },
    {
      title: 'Choices and long text',
      guide: `
<h3>More ways to answer ✅</h3>
<ul>
<li><b>Checkboxes</b> (<code>type="checkbox"</code>): pick <i>any number</i>.</li>
<li><b>Radio buttons</b> (<code>type="radio"</code>): pick <i>exactly one</i>. Radios in the same group share the same <code>name</code>.</li>
<li><code>&lt;select&gt;</code> with <code>&lt;option&gt;</code> children: a drop-down menu. Another Russian doll!</li>
<li><code>&lt;textarea&gt;</code>: a multi-line text box (<code>rows</code> and <code>cols</code> control its size). It has a closing tag.</li>
</ul>
<p>Each option has a <code>value</code>: that's what gets sent, and it can differ from the text people see.</p>
<h4>Grouping</h4>
<p>Wrap related fields in a <code>&lt;fieldset&gt;</code> and name the group with <code>&lt;legend&gt;</code>. It's great for radio-button questions.</p>
<h4>Starting values</h4>
<ul>
<li><code>checked</code>: pre-select a checkbox or radio.</li>
<li><code>selected</code>: pre-select an option.</li>
<li><code>value="..."</code>: a starting value for text fields.</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Click several checkboxes, then several radio buttons. What's the difference?</li>
<li>Change one radio's <code>name</code> so it's no longer in the group.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a new pizza topping and a new size.</li>
<li>Pre-select "Medium" with the <code>checked</code> attribute.</li>
<li>Add a "Special instructions" <code>&lt;textarea&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Choices</title>
</head>
<body>
    <h1>Build your pizza 🍕</h1>

    <form action="#">
        <fieldset>
            <legend>Size</legend>
            <label><input type="radio" name="size" value="s"> Small</label>
            <label><input type="radio" name="size" value="m"> Medium</label>
            <label><input type="radio" name="size" value="l"> Large</label>
        </fieldset>

        <fieldset>
            <legend>Toppings</legend>
            <label><input type="checkbox" name="top" value="cheese" checked> Cheese</label>
            <label><input type="checkbox" name="top" value="olives"> Olives</label>
            <label><input type="checkbox" name="top" value="pepper"> Pepper</label>
        </fieldset>

        <p>
            <label for="crust">Crust</label>
            <select id="crust" name="crust">
                <option value="thin">Thin</option>
                <option value="thick" selected>Thick</option>
                <option value="stuffed">Cheese-stuffed</option>
            </select>
        </p>

        <button type="submit">Order</button>
    </form>
</body>
</html>
`
    },
    {
      title: 'Helpful forms',
      guide: `
<h3>Forms that help people ✋</h3>
<p>HTML can check input for you, with no code. Add these attributes to inputs:</p>
<ul>
<li><code>required</code>: the field can't be empty.</li>
<li><code>placeholder="..."</code>: gray hint text shown until the user types. (Not a replacement for a label!)</li>
<li><code>minlength</code> / <code>maxlength</code>: text length limits.</li>
<li><code>min</code> / <code>max</code> / <code>step</code>: limits for numbers and dates.</li>
<li><code>pattern="[0-9]{4}"</code>: text must match a pattern (a "regular expression").</li>
<li><code>type="email"</code> and <code>type="url"</code> check for the right shape automatically.</li>
<li><code>disabled</code>: cannot be used. <code>readonly</code>: can be seen but not changed.</li>
<li><code>autocomplete</code>: helps browsers fill in things like names and addresses.</li>
</ul>
<p>Try submitting the form below with empty or wrong data. The browser stops you and shows a message. ✨</p>
<p>💡 Browser checks are for convenience only: a real website must <i>also</i> check the data on its server.</p>
<h4>Try it</h4>
<ol>
<li>Click "Register" with nothing filled in.</li>
<li>Type an age of 5, or of 150.</li>
<li>Remove <code>required</code> from the name field and submit again.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Require a username of between 3 and 12 characters.</li>
<li>Add a "Website" field with <code>type="url"</code>.</li>
<li>Add a checkbox "I agree to the rules" that must be ticked (<code>required</code>).</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Helpful forms</title>
</head>
<body>
    <h1>Register</h1>

    <form action="#">
        <p>
            <label for="name">Name</label>
            <input type="text" id="name" name="name" required placeholder="Your full name">
        </p>
        <p>
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required>
        </p>
        <p>
            <label for="age">Age (8 to 120)</label>
            <input type="number" id="age" name="age" min="8" max="120">
        </p>
        <button type="submit">Register</button>
    </form>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     7. MEDIA AND MORE
     ====================================================================== */
  '🎬 Media and more': [
    {
      title: 'Audio and video',
      guide: `
<h3>Sound and motion 🎵🎥</h3>
<p>No plugins needed: browsers play media natively.</p>
<ul>
<li><code>&lt;audio src="sound.mp3" controls&gt;&lt;/audio&gt;</code></li>
<li><code>&lt;video src="movie.mp4" controls width="320"&gt;&lt;/video&gt;</code></li>
</ul>
<p>Useful attributes:</p>
<ul>
<li><code>controls</code>: show the play/pause/volume bar. Without it, nothing visible appears!</li>
<li><code>autoplay</code>: start automatically (browsers often block this unless <code>muted</code>).</li>
<li><code>loop</code>, <code>muted</code>, <code>poster="image.jpg"</code> (a preview picture for videos).</li>
</ul>
<h4>Fallbacks and formats</h4>
<p>Different browsers support different formats. Use <code>&lt;source&gt;</code> children to offer several, and the first that works is used. Any text inside the element shows only to old browsers.</p>
<p>♿ Videos with speech should have captions, offered with <code>&lt;track kind="captions" src="..."&gt;</code>.</p>
<p>🎞️ The sample media in this lesson is hosted by MDN and needs an internet connection.</p>
<h4>Try it</h4>
<ol>
<li>Press play on the audio and on the video.</li>
<li>Remove <code>controls</code> from the video. What's left?</li>
<li>Add <code>loop</code> to the audio.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Resize the video with <code>width</code>.</li>
<li>Make the video start muted and looping: <code>autoplay muted loop</code>.</li>
<li>Think: why do browsers block autoplay with sound?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Audio and video</title>
</head>
<body>
    <h1>Media</h1>

    <h2>A dinosaur roar 🦖</h2>
    <audio controls>
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3" type="audio/mpeg">
        Your browser does not support audio.
    </audio>

    <h2>A flower 🌸</h2>
    <video controls width="320">
        <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm" type="video/webm">
        Your browser does not support video.
    </video>
</body>
</html>
`
    },
    {
      title: 'Embedding other pages',
      guide: `
<h3>A page inside a page 🪟</h3>
<p>The <code>&lt;iframe&gt;</code> ("inline frame") shows <i>another web page</i> inside yours. It's how maps, videos and widgets from other sites are embedded.</p>
<pre><code>&lt;iframe src="https://example.com" title="Example" width="400" height="200"&gt;&lt;/iframe&gt;</code></pre>
<ul>
<li><code>src</code>: the page to show.</li>
<li><code>width</code> / <code>height</code>: the frame size.</li>
<li><code>title</code>: <b>required for accessibility</b>, describing what's inside.</li>
<li><code>loading="lazy"</code>: only load it when the user scrolls near it.</li>
</ul>
<p>Sites like YouTube and Google Maps have a "Share → Embed" button that gives you the iframe code to paste.</p>
<p>🔒 Some sites refuse to be shown in frames, for security. And only embed sites you trust: an iframe runs someone else's page on yours.</p>
<h4>Try it</h4>
<ol>
<li>See the embedded page in the Result. Is it really "inside" your page?</li>
<li>Change the <code>width</code> and <code>height</code>.</li>
<li>In Blocks, find the iframe. Notice it has no HTML children: its content is a different page.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Try embedding a different site, such as <code>https://en.wikipedia.org</code>. Does it work?</li>
<li>Look up the embed code on a video site, and add it to your page.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Iframes</title>
</head>
<body>
    <h1>A window to another page</h1>
    <p>The box below is a different web page:</p>

    <iframe src="https://example.com" title="The Example.com website" width="400" height="200"></iframe>

    <p>Back in my own page again.</p>
</body>
</html>
`
    },
    {
      title: 'Fun interactive elements',
      guide: `
<h3>HTML can do more than you think 🪄</h3>
<p>Several elements add interactivity <b>with no JavaScript at all</b>:</p>
<ul>
<li><code>&lt;details&gt;</code> + <code>&lt;summary&gt;</code>: a click-to-open box, perfect for FAQs. Add the <code>open</code> attribute to start opened.</li>
<li><code>&lt;progress value="70" max="100"&gt;</code>: a progress bar.</li>
<li><code>&lt;meter value="0.6"&gt;</code>: a gauge within a known range (like a battery level).</li>
<li><code>&lt;datalist&gt;</code>: gives a text input a list of suggestions.</li>
<li><code>&lt;dialog&gt;</code>: a pop-up window (opened with JavaScript, or visible with the <code>open</code> attribute).</li>
</ul>
<p>Use <code>&lt;progress&gt;</code> for a task that's moving toward completion, and <code>&lt;meter&gt;</code> for a measurement (like disk space used).</p>
<h4>Try it</h4>
<ol>
<li>Click the questions in the FAQ to open and close them.</li>
<li>Change the progress <code>value</code>.</li>
<li>Start typing a fruit in the input to see suggestions.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a third FAQ question and answer.</li>
<li>Make the first question open by default.</li>
<li>Add a <code>&lt;meter&gt;</code> for "battery level" with <code>low</code>, <code>high</code> and <code>optimum</code> attributes. Look them up!</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Interactive elements</title>
</head>
<body>
    <h1>FAQ</h1>

    <details>
        <summary>What is HTML?</summary>
        <p>The language that gives web pages their structure.</p>
    </details>

    <details>
        <summary>Is HTML a programming language?</summary>
        <p>No. It describes content. It doesn't calculate or decide things.</p>
    </details>

    <h2>Download</h2>
    <label for="dl">Progress:</label>
    <progress id="dl" value="70" max="100">70%</progress>

    <h2>Battery</h2>
    <meter value="0.6">60%</meter>

    <h2>Favourite fruit</h2>
    <input list="fruits" name="fruit" placeholder="Start typing...">
    <datalist id="fruits">
        <option value="Apple">
        <option value="Apricot">
        <option value="Banana">
        <option value="Blueberry">
    </datalist>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     8. DOING IT RIGHT
     ====================================================================== */
  '✅ Doing it right': [
    {
      title: 'Accessible HTML',
      guide: `
<h3>A web for everyone ♿</h3>
<p>Millions of people use the web with screen readers, keyboards only, voice control, or magnification. Good HTML makes your pages work for them, and it's mostly free if you use the right elements!</p>
<h4>The checklist</h4>
<ol>
<li><b>Set the language:</b> <code>&lt;html lang="en"&gt;</code>.</li>
<li><b>Use real headings</b> in order: one <code>h1</code>, then <code>h2</code>, <code>h3</code>... never skipping levels for looks.</li>
<li><b>Use semantic elements:</b> <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>...</li>
<li><b>Write alt text</b> for meaningful images. Use <code>alt=""</code> for decorative ones.</li>
<li><b>Label every form field</b> with <code>&lt;label for&gt;</code>.</li>
<li><b>Make link text meaningful:</b> "Read the rules", not "click here".</li>
<li><b>Use a real <code>&lt;button&gt;</code></b> for actions and <code>&lt;a&gt;</code> for navigation. They work with the keyboard for free.</li>
<li><b>Don't rely on color alone</b> to show meaning, and keep good contrast (a CSS topic!).</li>
</ol>
<h4>Test yourself 🎹</h4>
<p>Try using a page with only your keyboard: <b>Tab</b> moves between links and fields, <b>Enter</b> activates them. If you can't reach something, there's a problem.</p>
<p>The page below has several mistakes. Can you find and fix them?</p>
<h4>Bugs to fix</h4>
<ol>
<li>The image has no <code>alt</code>.</li>
<li>The heading levels jump from <code>h1</code> to <code>h4</code>.</li>
<li>The link text says "click here".</li>
<li>The input has no label.</li>
<li>The <code>&lt;html&gt;</code> tag has no <code>lang</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Fix all five bugs.</li>
<li>Replace the "fake" button (a <code>div</code>) with a real <code>&lt;button&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Fix me!</title>
</head>
<body>
    <h1>My bakery</h1>
    <img src="https://picsum.photos/id/1080/300/200" width="300">

    <h4>Opening hours</h4>
    <p>Every day from 8 to 5.</p>

    <p>To see the menu, <a href="menu.html">click here</a>.</p>

    <input type="text" placeholder="Your email">
    <div>Subscribe</div>
</body>
</html>
`
    },
    {
      title: 'Debugging your HTML',
      guide: `
<h3>When things go wrong 🐛</h3>
<p>Browsers are very forgiving: they try to guess what you meant. That's helpful, but it hides mistakes. The Blocks pane shows how the browser really understood your code. Here are the classic bugs:</p>
<h4>Common mistakes</h4>
<ul>
<li><b>Missing closing tag:</b> the element swallows everything after it.</li>
<li><b>Wrong nesting order:</b> <code>&lt;b&gt;&lt;i&gt;text&lt;/b&gt;&lt;/i&gt;</code>.</li>
<li><b>Missing quotes:</b> <code>&lt;a href="page.html&gt;</code> breaks the rest of the tag.</li>
<li><b>Misspelled names:</b> <code>&lt;secton&gt;</code> or <code>scr="..."</code> do nothing.</li>
<li><b>Wrong places:</b> a <code>&lt;li&gt;</code> outside a list, or a <code>&lt;div&gt;</code> inside a <code>&lt;p&gt;</code>.</li>
<li><b>Duplicate ids:</b> every <code>id</code> must be unique.</li>
</ul>
<h4>Detective tools 🔎</h4>
<ol>
<li><b>Indent your code</b> to show the nesting: it makes mistakes jump out.</li>
<li><b>Look at the Blocks pane:</b> if the structure isn't what you expected, find where it went off.</li>
<li><b>Use a validator:</b> the <a href="https://validator.w3.org" target="_blank" rel="noopener">W3C Markup Validator</a> checks your HTML and explains errors.</li>
<li><b>Use browser DevTools:</b> right-click a page, choose <b>Inspect</b>, and explore the real structure.</li>
<li><b>Change one thing at a time</b> and test.</li>
</ol>
<h4>The code below has bugs</h4>
<p>Find them using the Blocks pane. Hints: one tag is not closed, one is misspelled, and one attribute is missing its quote.</p>
<h4>🏆 Challenges</h4>
<ol>
<li>Fix all the bugs in the code.</li>
<li>Paste your fixed code into the W3C validator.</li>
<li>Deliberately break your own page in a new way, and ask a friend to find it. 😈</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Buggy page</title>
</head>
<body>
    <h1>Pet shop</h1>

    <p>Welcome to the <strong>best pet shop in town!</p>

    <secton>
        <h2>Our animals</h2>
        <ul>
            <li>Cats</li>
            <li>Dogs
            <li>Parrots</li>
        </ul>
    </secton>

    <p>Visit our <a href="https://example.com>website</a>.</p>
</body>
</html>
`
    }
  ],

  /* ======================================================================
     9. PROJECT AND NEXT STEPS
     ====================================================================== */
  '🧭 Project and next steps': [
    {
      title: 'Mini project: all about me',
      guide: `
<h3>🎉 Your own web page!</h3>
<p>Time to combine everything. Build a personal page about <b>you</b> (or a hobby, a pet, or a favourite game). The starting skeleton is here: now make it yours.</p>
<h4>Mission checklist</h4>
<ol>
<li><b>Skeleton:</b> keep <code>doctype</code>, <code>html lang</code>, <code>meta charset</code>, and write a good <code>&lt;title&gt;</code>.</li>
<li><b>Structure:</b> use <code>header</code>, <code>nav</code>, <code>main</code> (with at least two <code>section</code>s) and <code>footer</code>.</li>
<li><b>Text:</b> one <code>h1</code>, <code>h2</code> headings for sections, paragraphs, and some <code>strong</code> / <code>em</code>.</li>
<li><b>Lists:</b> at least one list: favourite foods, hobbies, goals...</li>
<li><b>Images:</b> at least one image with good <code>alt</code> text.</li>
<li><b>Links:</b> a nav that jumps to sections with <code>#ids</code>, and at least one external link.</li>
<li><b>Table:</b> maybe your weekly schedule or top-5 list.</li>
<li><b>Form:</b> a small "contact me" form with labels.</li>
</ol>
<h4>🌟 Stretch goals</h4>
<ul>
<li>Add a <code>&lt;details&gt;</code> FAQ section.</li>
<li>Embed a video or an audio clip.</li>
<li>Check your page with the W3C validator.</li>
<li>Use only the keyboard to move around your page.</li>
</ul>
<p>When you're happy with the structure, it's time to make it pretty. Visit <a href="https://css.icantech.org" target="_blank" rel="noopener">css.icantech.org</a> to learn how to add colors, fonts and layouts. 🎨</p>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>All about me</title>
</head>
<body>
    <header>
        <h1>All about me</h1>
        <nav>
            <!-- TODO: links to the sections below -->
        </nav>
    </header>

    <main>
        <section id="about">
            <h2>About</h2>
            <p>Write something about yourself here.</p>
        </section>

        <!-- TODO: more sections: hobbies, favourites, contact... -->
    </main>

    <footer>
        <p>&copy; 2026</p>
    </footer>
</body>
</html>
`
    },
    {
      title: 'Resources and next steps',
      guide: `
<h3>You did it! 🎓</h3>
<p>You now know the core of HTML: elements and attributes, nesting, text, links, images, page structure, tables, forms, media, and accessibility. That's a solid foundation for every web page on the internet.</p>

<h4>🎨 Next stop: CSS</h4>
<p>Your pages work and have good structure. Now make them beautiful! Continue with our sister site <b>CSS Intro</b>: <a href="https://css.icantech.org" target="_blank" rel="noopener">css.icantech.org</a>. It has lessons on colors, fonts, layout, animation and more.</p>

<h4>📚 Documentation and learning</h4>
<ul>
<li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development" target="_blank" rel="noopener">MDN Web Docs</a>: the best reference for every element and attribute, with free tutorials.</li>
<li><a href="https://web.dev/learn/html" target="_blank" rel="noopener">web.dev: Learn HTML</a>: a free course from the Chrome team.</li>
<li><a href="https://www.freecodecamp.org" target="_blank" rel="noopener">freeCodeCamp</a>: free, project-based courses.</li>
<li><a href="https://www.theodinproject.com" target="_blank" rel="noopener">The Odin Project</a>: a full free web development path.</li>
</ul>

<h4>🔧 Tools</h4>
<ul>
<li><a href="https://validator.w3.org" target="_blank" rel="noopener">W3C Markup Validator</a>: find mistakes in your HTML.</li>
<li><b>Browser DevTools:</b> right-click, then Inspect, on any page.</li>
<li><a href="https://code.visualstudio.com" target="_blank" rel="noopener">VS Code</a>: a free, popular code editor.</li>
<li><a href="https://www.w3.org/WAI/tips/designing/" target="_blank" rel="noopener">W3C accessibility tips</a>: short and practical.</li>
</ul>

<h4>🧪 Topics to explore next</h4>
<ul>
<li>CSS: styling and layout (start at css.icantech.org!)</li>
<li>JavaScript: make pages react to clicks, type and time</li>
<li>Responsive images: <code>&lt;picture&gt;</code> and <code>srcset</code></li>
<li>Metadata for sharing: Open Graph tags, favicons, the <code>viewport</code> meta tag</li>
<li>Publishing: GitHub Pages, Netlify, or any web host. Put your page online for the world to see!</li>
<li>Accessibility (ARIA attributes) and SEO basics</li>
</ul>

<h4>💡 Advice for the road</h4>
<ol>
<li><b>Build real things:</b> a page for a club, a family recipe site, a fan page.</li>
<li><b>View source:</b> right-click on pages you like and choose "View page source". HTML is open for everyone to learn from.</li>
<li><b>Choose meaning over looks:</b> pick the element that <i>means</i> the right thing. CSS handles the appearance.</li>
<li><b>Break things on purpose.</b> That's how you learn what each piece does.</li>
</ol>

<h4>🏆 Final challenge</h4>
<p>Put your "All about me" page online, and share it with someone. You're officially a web developer! 🌟</p>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>HTML Certificate</title>
</head>
<body>
    <main>
        <p><em>This certifies that</em></p>
        <h1>YOU</h1>
        <p><em>have nested elements like Russian dolls, closed every tag, and written alt text for every image.</em></p>

        <h2>🏅 HTML Explorer 🏅</h2>

        <p>Next adventure: <a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro</a></p>
    </main>
</body>
</html>
`
    }
  ]
};
