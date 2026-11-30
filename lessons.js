/* HTML Intro lessons: window.HTMLB_LESSONS = { 'Group': [ {title, guide, code}, ... ], ... }
   The Lessons menu builds itself from this object (one sub-menu per group).
   guide: HTML shown in the Guide pane.
   code:  a complete HTML document written in the playground's own format (4-space
          indent, one element per line, double-quoted attributes, no style attributes),
          so it round-trips through the Blocks pane without being rewritten. */

// Guide-only diagram: elements nest like Russian dolls (inline styles are fine here,
// this is the Guide pane, not lesson code).
const DOLLS = `
<div style="max-width:380px;margin:10px auto;font:12px ui-monospace,Menlo,Consolas,monospace;color:#222;">
  <div style="background:#fde2b3;border:2px solid #c98a1b;border-radius:12px;padding:8px;">&lt;html&gt;
    <div style="display:flex;gap:6px;margin-top:6px;">
      <div style="flex:1;background:#d7ecff;border:2px solid #4a90d9;border-radius:10px;padding:6px;">&lt;head&gt;
        <div style="background:#fff;border:1px solid #4a90d9;border-radius:6px;padding:4px;margin-top:4px;">&lt;title&gt;</div>
      </div>
      <div style="flex:2;background:#dff5d8;border:2px solid #4caf50;border-radius:10px;padding:6px;">&lt;body&gt;
        <div style="background:#fff;border:1px solid #4caf50;border-radius:6px;padding:4px;margin-top:4px;">&lt;h1&gt;</div>
        <div style="background:#fff;border:1px solid #4caf50;border-radius:6px;padding:4px;margin-top:4px;">&lt;ul&gt;
          <div style="display:flex;gap:4px;margin-top:4px;">
            <div style="flex:1;background:#fff3c4;border:1px solid #c9a400;border-radius:5px;padding:3px;">&lt;li&gt;</div>
            <div style="flex:1;background:#fff3c4;border:1px solid #c9a400;border-radius:5px;padding:3px;">&lt;li&gt;</div>
            <div style="flex:1;background:#fff3c4;border:1px solid #c9a400;border-radius:5px;padding:3px;">&lt;li&gt;</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;

// Free sample media (CC0, from MDN's examples) and photos (Lorem Picsum).
const MEDIA = 'https://interactive-examples.mdn.mozilla.net/media';

window.HTMLB_LESSONS = {

  /* ======================================================================
     1. GETTING STARTED
     ====================================================================== */
  '🚀 Getting started': [
    {
      title: 'Welcome to HTML Intro',
      guide: `
<h3>Welcome to HTML Intro! 👋</h3>
<p>Every web page you have ever visited is made of <b>HTML</b> (HyperText Markup Language). HTML describes <i>what</i> is on a page: headings, paragraphs, lists, links, pictures, videos, forms...</p>
<p>HTML Intro is all about <b>structure, content and information</b>: putting the right things in the right place, with the right meaning. Making a page <i>look</i> good (colors, fonts, spacing, layout, animations) is the job of <b>CSS</b>, and it has its own playground: <a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro 🎨</a>. Build the house here, decorate it there!</p>
<h4>Your playground 🛝</h4>
<ul>
<li>📖 <b>Guide</b>: this pane. Explanations, things to try, and challenges.</li>
<li>🧱 <b>Blocks</b>: a visual picture of your HTML. Each coloured block is an element. Drag new blocks in from the palette, move them around, or drop them on the bin to delete them.</li>
<li>⌨️ <b>HTML</b>: the real thing! This is the code that web pages are actually made of. Blocks and HTML always stay in sync: change one and the other follows.</li>
<li>👀 <b>Result</b>: a live view of your page, just like a browser shows it. It updates as you type ⚡</li>
</ul>
<p>Use the <b>Lessons</b> menu, or the ◀ ▶ buttons next to it, to move between lessons. Your work is saved automatically in this browser.</p>
<h4>Try it</h4>
<ol>
<li>In the HTML pane, change "Hello, web!" to your own greeting. Watch the Result change.</li>
<li>Find the same heading in the Blocks pane and change its text there. The HTML follows!</li>
<li>Click a block: its code lights up in the HTML pane.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a new paragraph by typing <code>&lt;p&gt;I am learning HTML!&lt;/p&gt;</code> in the HTML pane.</li>
<li>Add another paragraph by dragging a <code>p</code> block from the palette's Text group.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Hello, web!</title>
    </head>
    <body>
        <h1>Hello, web! 🌍</h1>
        <p>This page is made of HTML.</p>
        <p>Soon, pages like this will be made by you!</p>
    </body>
</html>
`
    },
    {
      title: 'Tags and elements',
      guide: `
<h3>Tags and elements 🏷️</h3>
<p>HTML is written with <b>tags</b>: words inside angle brackets. Most tags come in pairs:</p>
<ul>
<li>an <b>opening tag</b>: <code>&lt;p&gt;</code></li>
<li>some <b>content</b>: <code>Hello!</code></li>
<li>a <b>closing tag</b>, with a slash: <code>&lt;/p&gt;</code></li>
</ul>
<p>All three together make an <b>element</b>: <code>&lt;p&gt;Hello!&lt;/p&gt;</code> is a paragraph element.</p>
<p>Tags tell the browser what something <i>is</i>: a heading, a paragraph, a list. The browser then shows it sensibly: headings big and bold, paragraphs with a gap between them.</p>
<h4>Empty elements</h4>
<p>A few elements have no content, so they have no closing tag: <code>&lt;br&gt;</code> (line break), <code>&lt;hr&gt;</code> (dividing line) and <code>&lt;img&gt;</code> (picture). They are called <b>void</b> elements.</p>
<p>🐛 Forgetting a closing tag is the classic HTML bug. Don't worry: the Blocks pane warns you when something isn't closed.</p>
<h4>Try it</h4>
<ol>
<li>Delete the <code>&lt;/p&gt;</code> at the end of the first paragraph. Read the warning, then put it back.</li>
<li>Change the <code>&lt;h2&gt;</code> into an <code>&lt;h3&gt;</code>. Remember to change <i>both</i> tags!</li>
<li>Add another <code>&lt;hr&gt;</code> between two paragraphs.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write a new heading and paragraph about your favourite food.</li>
<li>How many void elements can you spot in the code?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Tags and elements</title>
    </head>
    <body>
        <h1>Tags and elements</h1>
        <p>This sentence is wrapped in a paragraph element.</p>
        <h2>A smaller heading</h2>
        <p>Here comes a dividing line:</p>
        <hr>
        <p>
            Roses are red,
            <br>
            violets are blue.
        </p>
    </body>
</html>
`
    },
    {
      title: 'Russian dolls: nesting',
      guide: `
<h3>Elements inside elements 🪆</h3>
<p>Elements can hold other elements, like <b>Russian dolls</b> that open to reveal a smaller doll inside. HTML dolls are even better: one doll can hold <b>several</b> dolls side by side!</p>
${DOLLS}
<ul>
<li>The <b>parent</b> is the doll that holds others. Here, <code>&lt;ul&gt;</code> is the parent of the <code>&lt;li&gt;</code> items.</li>
<li>The <b>children</b> are the dolls directly inside it.</li>
<li><b>Siblings</b> share the same parent, like the three <code>&lt;li&gt;</code> items.</li>
</ul>
<p>Every page is one big family tree, with <code>&lt;html&gt;</code> as the biggest doll of all.</p>
<h4>The golden rule ✨</h4>
<p>Close the dolls in reverse order: the last one opened is the first one closed.</p>
<ul>
<li>✅ <code>&lt;p&gt;&lt;strong&gt;Hi&lt;/strong&gt;&lt;/p&gt;</code></li>
<li>❌ <code>&lt;p&gt;&lt;strong&gt;Hi&lt;/p&gt;&lt;/strong&gt;</code></li>
</ul>
<p>You can see the nesting twice: in the Blocks pane children sit <i>inside</i> their parent's block, and in the HTML pane each level is indented by 4 more spaces.</p>
<h4>Try it</h4>
<ol>
<li>In the Blocks pane, find the <code>ul</code> block and its three <code>li</code> children.</li>
<li>Drag one <code>li</code> to the top of the list. The HTML changes too.</li>
<li>Add a fourth toy to the list.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>How many children does <code>&lt;body&gt;</code> have?</li>
<li>Which elements are siblings of the <code>&lt;h1&gt;</code>?</li>
<li>Drag an <code>li</code> out of the list and drop it straight into the body. What happens in the Result?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>My toy box</title>
    </head>
    <body>
        <h1>My toy box 🧸</h1>
        <p>Inside my toy box there are:</p>
        <ul>
            <li>Russian dolls 🪆</li>
            <li>A yo-yo</li>
            <li>A bag of marbles</li>
        </ul>
        <p>
            The dolls are my
            <strong>favourite</strong>
            toy of all.
        </p>
    </body>
</html>
`
    },
    {
      title: 'The page skeleton',
      guide: `
<h3>The skeleton of every page 🦴</h3>
<p>Every HTML page is built on the same skeleton:</p>
<ul>
<li><code>&lt;!DOCTYPE html&gt;</code>: "this is a modern HTML page". Always the very first line.</li>
<li><code>&lt;html lang="en"&gt;</code>: the biggest doll, holding everything. <code>lang</code> says which language the page is in, which helps screen readers and translation tools.</li>
<li><code>&lt;head&gt;</code>: information <i>about</i> the page. It isn't shown on the page itself.</li>
<li><code>&lt;meta charset="utf-8"&gt;</code>: makes accents and emojis display correctly 😀</li>
<li><code>&lt;title&gt;</code>: the name shown in the browser tab. Look at the top of the Result pane!</li>
<li><code>&lt;body&gt;</code>: everything you can see.</li>
</ul>
<p>Think of a theatre 🎭: the <b>body</b> is the stage the audience watches, and the <b>head</b> is backstage, where the important settings live.</p>
<h4>Try it</h4>
<ol>
<li>Change the text of <code>&lt;title&gt;</code> and watch the top of the Result pane.</li>
<li>Change <code>lang="en"</code> to <code>lang="fr"</code>. Nothing changes on screen, but a screen reader would now speak French!</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Delete everything in the HTML pane and write the skeleton from memory.</li>
<li>Shortcut: in an empty HTML pane, type <code>!</code> and press Tab. Magic! ✨</li>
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
        <h1>The stage 🎭</h1>
        <p>Everything inside the body is shown on the page.</p>
        <p>The head is backstage: you can't see it, but it matters.</p>
    </body>
</html>
`
    },
    {
      title: 'Comments: secret notes',
      guide: `
<h3>Comments: notes to yourself 🤫</h3>
<p>Anything between <code>&lt;!--</code> and <code>--&gt;</code> is a <b>comment</b>. The browser ignores it completely.</p>
<p>Comments are handy to:</p>
<ul>
<li>explain what a part of the page is for,</li>
<li>leave a reminder ("TODO: add photos"),</li>
<li>switch some code off for a while, without deleting it.</li>
</ul>
<p>⌨️ Shortcut: in the HTML pane, press <b>Ctrl+/</b> (<b>Cmd+/</b> on a Mac) to turn the current line into a comment, and again to turn it back.</p>
<p>⚠️ Comments are not truly secret: anyone can look at a page's code in their browser. Never put passwords in them!</p>
<h4>Try it</h4>
<ol>
<li>Find the paragraph hiding in a comment. Delete the <code>&lt;!--</code> and <code>--&gt;</code> around it to bring it back.</li>
<li>Put the cursor on the <code>&lt;h2&gt;</code> line and press Ctrl+/ (or Cmd+/).</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a comment above each part of the page saying what it is.</li>
<li>Do the TODO: add the section about pets!</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Comments</title>
    </head>
    <body>
        <!-- The main title of the page -->
        <h1>Comments</h1>
        <p>Comments never show up in the Result pane.</p>
        <!-- <p>Surprise! I was hiding in a comment.</p> -->
        <!-- TODO: add a section about my pets -->
        <h2>My hobbies</h2>
        <p>Drawing, football and building web pages.</p>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     2. TEXT
     ====================================================================== */
  '✍️ Text': [
    {
      title: 'Headings',
      guide: `
<h3>Headings: the signposts of a page 🪧</h3>
<p>HTML has six levels of heading, from <code>&lt;h1&gt;</code> (most important) down to <code>&lt;h6&gt;</code> (least important).</p>
<p>Headings are not just "big bold text". They give a page its <b>outline</b>, like the chapters and sections of a book:</p>
<ul>
<li>One <code>&lt;h1&gt;</code> per page: the main title.</li>
<li><code>&lt;h2&gt;</code> for the big sections, <code>&lt;h3&gt;</code> for the parts inside them, and so on.</li>
<li>Don't skip levels (an <code>&lt;h4&gt;</code> straight after an <code>&lt;h2&gt;</code>).</li>
</ul>
<p>♿ People using screen readers often jump from heading to heading to find their way around. Search engines read the outline too.</p>
<p>💡 Pick a heading for its <b>importance</b>, never for its size. Size is a job for CSS!</p>
<h4>Try it</h4>
<ol>
<li>Add an <code>&lt;h3&gt;</code> called "Lunch" under the Tuesday heading.</li>
<li>Add a Wednesday section with its own <code>&lt;h2&gt;</code> and paragraph.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add one heading of each level, <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>, at the bottom. Compare their sizes.</li>
<li>Then remove them again: this page should only have one <code>&lt;h1&gt;</code>!</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>School week</title>
    </head>
    <body>
        <h1>My school week 🎒</h1>
        <h2>Monday</h2>
        <p>Maths, then a science experiment with volcanoes.</p>
        <h3>After school</h3>
        <p>Football practice.</p>
        <h2>Tuesday</h2>
        <p>Art and music. My favourite day!</p>
    </body>
</html>
`
    },
    {
      title: 'Paragraphs and line breaks',
      guide: `
<h3>Paragraphs and line breaks 📄</h3>
<p>A <code>&lt;p&gt;</code> holds a paragraph: a block of text with a little space above and below.</p>
<h4>Spaces get squashed!</h4>
<p>Here is a surprise: the browser ignores extra spaces and line breaks in your code. Ten spaces show as one, and pressing Enter in the HTML pane does <i>not</i> start a new line on the page.</p>
<p>So how do you control lines?</p>
<ul>
<li>New paragraph: a new <code>&lt;p&gt;</code>.</li>
<li>New line inside the same paragraph (poems, addresses): <code>&lt;br&gt;</code>.</li>
<li>A change of topic: <code>&lt;hr&gt;</code> draws a dividing line.</li>
</ul>
<p>💡 Don't use lots of <code>&lt;br&gt;</code> to make space between paragraphs. Spacing is for CSS.</p>
<h4>Try it</h4>
<ol>
<li>Look at the poem: each line ends with a <code>&lt;br&gt;</code>. Remove one and see what happens.</li>
<li>Add the postcode to the address with another <code>&lt;br&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write your own four-line poem using <code>&lt;br&gt;</code>.</li>
<li>Put an <code>&lt;hr&gt;</code> between the poem and the address.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Poems and addresses</title>
    </head>
    <body>
        <h1>The cat's poem 🐱</h1>
        <p>
            I sleep all day,
            <br>
            I play all night,
            <br>
            I knock things over,
            <br>
            out of spite.
        </p>
        <h2>Where to send fan mail</h2>
        <p>
            Pixel the Cat
            <br>
            12 Windowsill Road
            <br>
            Napton
        </p>
    </body>
</html>
`
    },
    {
      title: 'Important and highlighted words',
      guide: `
<h3>Making words stand out ✨</h3>
<p>These elements go <i>inside</i> a paragraph, around a few words:</p>
<ul>
<li><code>&lt;strong&gt;</code>: <strong>important</strong> (shown in bold).</li>
<li><code>&lt;em&gt;</code>: <em>emphasis</em>, the way you stress a word when speaking (shown in italic).</li>
<li><code>&lt;mark&gt;</code>: <mark>highlighted</mark>, like a highlighter pen.</li>
<li><code>&lt;small&gt;</code>: the small print.</li>
<li><code>&lt;sub&gt;</code> and <code>&lt;sup&gt;</code>: below or above the line, as in H<sub>2</sub>O and 10<sup>2</sup>.</li>
<li><code>&lt;code&gt;</code>: a bit of computer code.</li>
</ul>
<p>Notice how they describe <b>meaning</b>, not looks. A screen reader can say a <code>&lt;strong&gt;</code> word more firmly. If you only want bold because it looks nice, that's a job for CSS.</p>
<p>In the HTML pane each one sits on its own line, so you can see the dolls clearly. Spaces between them are squashed into one, so the sentence still reads normally in the Result.</p>
<h4>Try it</h4>
<ol>
<li>Wrap the word "never" in <code>&lt;strong&gt;</code>.</li>
<li>Highlight "Saturday" with <code>&lt;mark&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write the chemical formula for carbon dioxide: CO<sub>2</sub>.</li>
<li>Write "the 1st of May" with "st" raised using <code>&lt;sup&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Dragon care</title>
    </head>
    <body>
        <h1>How to look after your dragon 🐉</h1>
        <p>
            Dragons are
            <strong>very</strong>
            friendly, but you must never feed them after midnight.
        </p>
        <p>
            They
            <em>love</em>
            a warm bath on Saturday.
        </p>
        <p>
            Water is H
            <sub>2</sub>
            O. Dragons prefer it at 10
            <sup>3</sup>
            degrees.
        </p>
        <p>
            To call your dragon, type
            <code>whistle()</code>
            on your keyboard.
        </p>
        <p>
            <small>Not responsible for singed eyebrows.</small>
        </p>
    </body>
</html>
`
    },
    {
      title: 'Quotes',
      guide: `
<h3>Quoting someone 💬</h3>
<ul>
<li><code>&lt;blockquote&gt;</code>: a long quote that stands on its own, usually indented.</li>
<li><code>&lt;q&gt;</code>: a short quote inside a sentence. The browser adds the quote marks for you!</li>
<li><code>&lt;cite&gt;</code>: the title of a work: a book, a film, a song.</li>
</ul>
<p>Quoting properly gives credit to the person who said it, and tells the browser which words aren't yours.</p>
<h4>Try it</h4>
<ol>
<li>Change the words of the <code>&lt;blockquote&gt;</code>.</li>
<li>Notice that the <code>&lt;q&gt;</code> has no quote marks in the code, but has them in the Result.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a quote from your favourite book, with its title in <code>&lt;cite&gt;</code>.</li>
<li>Write a sentence with a short <code>&lt;q&gt;</code> quote from a friend.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Quotes</title>
    </head>
    <body>
        <h1>Words of wisdom 🦉</h1>
        <blockquote>
            <p>The best way to learn to code is to write lots of code, and to make lots of mistakes.</p>
        </blockquote>
        <p>
            My teacher always says
            <q>Mistakes are proof that you are trying.</q>
        </p>
        <p>
            My favourite book is
            <cite>The Hobbit</cite>
            by J.R.R. Tolkien.
        </p>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     3. LISTS
     ====================================================================== */
  '📋 Lists': [
    {
      title: 'Bullet and numbered lists',
      guide: `
<h3>Lists 📝</h3>
<p>Lists are everywhere on the web: menus, recipes, top tens, to-do lists.</p>
<ul>
<li><code>&lt;ul&gt;</code>: an <b>unordered</b> list, with bullets. Use it when the order doesn't matter.</li>
<li><code>&lt;ol&gt;</code>: an <b>ordered</b> list, with numbers. Use it when the order matters, like the steps of a recipe.</li>
<li><code>&lt;li&gt;</code>: a <b>list item</b>. It always lives directly inside a <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code>.</li>
</ul>
<p>The numbers update themselves: move an item and everything is renumbered for you. 🔢</p>
<h4>Try it</h4>
<ol>
<li>Add "Sprinkles" to the ingredients.</li>
<li>In the Blocks pane, drag the last step to the top. Watch the numbers.</li>
<li>Change the <code>&lt;ul&gt;</code> into an <code>&lt;ol&gt;</code> (both tags!).</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add <code>start="5"</code> to the <code>&lt;ol&gt;</code> tag: <code>&lt;ol start="5"&gt;</code>. What changes?</li>
<li>Try <code>&lt;ol reversed&gt;</code> for a countdown! 🚀</li>
<li>Make a top 3 list of your favourite films.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Pancakes</title>
    </head>
    <body>
        <h1>Perfect pancakes 🥞</h1>
        <h2>Ingredients</h2>
        <ul>
            <li>1 cup of flour</li>
            <li>1 egg</li>
            <li>1 cup of milk</li>
            <li>A pinch of salt</li>
        </ul>
        <h2>Steps</h2>
        <ol>
            <li>Mix everything in a big bowl.</li>
            <li>Heat a pan with a little butter.</li>
            <li>Pour in some batter and wait for bubbles.</li>
            <li>Flip! Then eat. 😋</li>
        </ol>
    </body>
</html>
`
    },
    {
      title: 'Lists inside lists',
      guide: `
<h3>Lists inside lists 🪆</h3>
<p>Remember the Russian dolls? A list item can hold a whole new list. To nest a list, put the new <code>&lt;ul&gt;</code> or <code>&lt;ol&gt;</code> <b>inside</b> an <code>&lt;li&gt;</code>, after its text.</p>
<p>The browser indents the inner list and often changes the bullet style, so you can see the levels.</p>
<p>⚠️ A list can only have <code>&lt;li&gt;</code> children. Putting the inner list directly inside the <code>&lt;ul&gt;</code> (instead of inside an <code>&lt;li&gt;</code>) is a common mistake.</p>
<h4>Try it</h4>
<ol>
<li>In the Blocks pane, find the inner list inside the "Fruit" item.</li>
<li>Add "Cherries" to the fruit list.</li>
<li>Add a "Snacks" item to the outer list, with its own inner list.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Go three levels deep: add types of apple inside "Apples".</li>
<li>Make a table of contents for a book, with chapters and sections.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Shopping list</title>
    </head>
    <body>
        <h1>Shopping list 🛒</h1>
        <ul>
            <li>
                Fruit
                <ul>
                    <li>Apples</li>
                    <li>Bananas</li>
                </ul>
            </li>
            <li>
                Vegetables
                <ul>
                    <li>Carrots</li>
                    <li>Peas</li>
                </ul>
            </li>
            <li>Bread</li>
        </ul>
    </body>
</html>
`
    },
    {
      title: 'Description lists',
      guide: `
<h3>Description lists 📖</h3>
<p>A <b>description list</b> pairs things with what they mean, like a glossary or a dictionary:</p>
<ul>
<li><code>&lt;dl&gt;</code>: the description list.</li>
<li><code>&lt;dt&gt;</code>: a <b>term</b>: the word being described.</li>
<li><code>&lt;dd&gt;</code>: its <b>description</b>.</li>
</ul>
<p>They're also great for facts about something: "Height: 2 metres", "Favourite food: honey".</p>
<h4>Try it</h4>
<ol>
<li>Add a new term "Tag" with its description.</li>
<li>Give one term two <code>&lt;dd&gt;</code> descriptions. That's allowed!</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make a fact file about your favourite animal: size, food, home.</li>
<li>Write a mini dictionary of words from another language.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Web words</title>
    </head>
    <body>
        <h1>Web words 🕸️</h1>
        <dl>
            <dt>HTML</dt>
            <dd>The language that describes the content of a web page.</dd>
            <dt>CSS</dt>
            <dd>The language that makes a web page look good.</dd>
            <dt>Browser</dt>
            <dd>The program you use to visit web pages.</dd>
        </dl>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     4. LINKS
     ====================================================================== */
  '🔗 Links': [
    {
      title: 'Links to other pages',
      guide: `
<h3>Links: the "web" in world wide web 🕸️</h3>
<p>Links join pages together. A link is an <code>&lt;a&gt;</code> element (<b>a</b> for <i>anchor</i>):</p>
<pre><code>&lt;a href="https://www.wikipedia.org"&gt;Wikipedia&lt;/a&gt;</code></pre>
<ul>
<li><code>href</code> is an <b>attribute</b>: extra information written inside the opening tag, as <code>name="value"</code>. Here it's the address the link goes to.</li>
<li>The content between the tags is what you click.</li>
<li><code>target="_blank"</code> opens the link in a new tab. Add <code>rel="noopener"</code> with it, for safety.</li>
</ul>
<p>♿ Write link text that makes sense on its own: "Read the dinosaur facts" is much better than "click here".</p>
<p>🔒 The Result pane is a safe sandbox, so links may not open there. Use the ↗ button at the top of the Result pane to open your page in a real tab and test them.</p>
<h4>Try it</h4>
<ol>
<li>Change the text of the Wikipedia link.</li>
<li>Change the address of the second link to your favourite website.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a third link that opens in a new tab.</li>
<li>Put a link in the middle of a sentence, inside a <code>&lt;p&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>My favourite websites</title>
    </head>
    <body>
        <h1>My favourite websites ⭐</h1>
        <ul>
            <li>
                <a href="https://www.wikipedia.org">Wikipedia, the free encyclopedia</a>
            </li>
            <li>
                <a href="https://www.nasa.gov" target="_blank" rel="noopener">NASA space news</a>
            </li>
        </ul>
        <p>
            I also love
            <a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro</a>
            for making pages pretty.
        </p>
    </body>
</html>
`
    },
    {
      title: 'Jumping around a page',
      guide: `
<h3>Jump links 🦘</h3>
<p>Links can also jump to a spot on the <i>same</i> page. It takes two steps:</p>
<ol>
<li>Give the destination an <code>id</code>: <code>&lt;h2 id="dessert"&gt;</code>. An id is a unique name; use each one only once per page.</li>
<li>Link to it with a <code>#</code> and the id: <code>&lt;a href="#dessert"&gt;</code>.</li>
</ol>
<p>Long pages often start with a mini table of contents made of jump links.</p>
<h4>Try it</h4>
<ol>
<li>Click the links at the top of the Result pane.</li>
<li>Add a "Back to the top" link at the end, pointing to <code>#top</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a "Drinks" section with an id, and a link to it in the menu.</li>
<li>What happens if two elements share the same id? (Spoiler: only the first one is used. Ids must be unique!)</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Café menu</title>
    </head>
    <body>
        <h1 id="top">Café menu ☕</h1>
        <ul>
            <li>
                <a href="#breakfast">Breakfast</a>
            </li>
            <li>
                <a href="#lunch">Lunch</a>
            </li>
            <li>
                <a href="#dessert">Dessert</a>
            </li>
        </ul>
        <h2 id="breakfast">Breakfast 🍳</h2>
        <p>Eggs, toast, pancakes, cereal, fruit salad, yoghurt and honey.</p>
        <p>Served every morning until eleven.</p>
        <h2 id="lunch">Lunch 🥪</h2>
        <p>Soup of the day, sandwiches, salads and jacket potatoes.</p>
        <p>Ask about our special of the day!</p>
        <h2 id="dessert">Dessert 🍰</h2>
        <p>Chocolate cake, apple pie, ice cream and cookies.</p>
        <p>Every dessert comes with a smile.</p>
    </body>
</html>
`
    },
    {
      title: 'Email and phone links',
      guide: `
<h3>Email and phone links 📞</h3>
<p>The <code>href</code> doesn't have to be a web address:</p>
<ul>
<li><code>href="mailto:hello@example.com"</code> opens a new email.</li>
<li><code>href="tel:+441234567890"</code> calls the number, on a phone.</li>
</ul>
<p>They're handy on "Contact us" pages. On a phone, tapping a <code>tel:</code> link starts a call straight away! 📱</p>
<h4>Try it</h4>
<ol>
<li>Change the email address in both the <code>href</code> and the text.</li>
<li>Open your page with the ↗ button and click the email link.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a subject to the email link: <code>mailto:hello@example.com?subject=Hello</code>.</li>
<li>Add a contact section to one of your own pages.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Contact us</title>
    </head>
    <body>
        <h1>Contact the pet shop 🐹</h1>
        <p>
            Email:
            <a href="mailto:hello@example.com">hello@example.com</a>
        </p>
        <p>
            Phone:
            <a href="tel:+441234567890">01234 567890</a>
        </p>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     5. IMAGES
     ====================================================================== */
  '🖼️ Images': [
    {
      title: 'Your first picture',
      guide: `
<h3>Pictures! 📸</h3>
<p>The <code>&lt;img&gt;</code> element shows a picture. It's a void element, so it has no closing tag. It needs two attributes:</p>
<ul>
<li><code>src</code> (<i>source</i>): the address of the picture file.</li>
<li><code>alt</code> (<i>alternative text</i>): a short description of the picture.</li>
</ul>
<h4>Why alt matters ♿</h4>
<p>The <code>alt</code> text is read aloud by screen readers for people who can't see the picture. It's also shown if the picture fails to load. Describe what matters: "A black puppy looking up at the camera" beats "image1".</p>
<p>You can also add <code>width</code> and <code>height</code> (in pixels), so the browser keeps the right space for the picture while it loads.</p>
<h4>Try it</h4>
<ol>
<li>Break the <code>src</code> on purpose (delete a letter). The alt text appears instead!</li>
<li>Change the <code>width</code> to <code>200</code>, then <code>500</code>.</li>
<li>Swap the puppy for the pug: change <code>237</code> to <code>1025</code> in the address. 🐶</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a second picture from the same site, and write a good alt text for it.</li>
<li>Try <code>https://picsum.photos/400/300</code> (no id). Reload the Result: a random photo every time! 🎲</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Puppy page</title>
    </head>
    <body>
        <h1>Meet Shadow 🐾</h1>
        <img src="https://picsum.photos/id/237/400/300" alt="A black puppy looking up at the camera" width="400" height="300">
        <p>Shadow loves long walks and short baths.</p>
    </body>
</html>
`
    },
    {
      title: 'Pictures with captions',
      guide: `
<h3>Captions: figure and figcaption 🏷️</h3>
<p>When a picture needs a caption, wrap them both in a <code>&lt;figure&gt;</code>:</p>
<ul>
<li><code>&lt;figure&gt;</code>: a self-contained piece, such as a picture, diagram or chart.</li>
<li><code>&lt;figcaption&gt;</code>: its caption.</li>
</ul>
<p>The caption is joined to the picture: the browser (and screen readers) know they belong together.</p>
<p>💡 alt text and captions do different jobs. The alt <i>replaces</i> the picture; the caption <i>adds</i> to it, and everyone sees it.</p>
<h4>Try it</h4>
<ol>
<li>Change a caption.</li>
<li>Add a third animal: the walrus lives at <code>https://picsum.photos/id/1084/300/200</code>. 🦭</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Turn this into a zoo guide: add a <code>&lt;p&gt;</code> about each animal under its figure.</li>
<li>Find out what happens to a figure without a <code>&lt;figcaption&gt;</code>. Is it still allowed? (Yes!)</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>The zoo</title>
    </head>
    <body>
        <h1>A day at the zoo 🦁</h1>
        <figure>
            <img src="https://picsum.photos/id/1074/300/200" alt="A lion resting on a rock" width="300" height="200">
            <figcaption>Leo the lion, having his afternoon nap.</figcaption>
        </figure>
        <figure>
            <img src="https://picsum.photos/id/433/300/200" alt="A brown bear standing in the grass" width="300" height="200">
            <figcaption>Bruno the bear, looking for honey.</figcaption>
        </figure>
    </body>
</html>
`
    },
    {
      title: 'Clickable pictures',
      guide: `
<h3>Pictures as links 👆</h3>
<p>Remember the Russian dolls? Put an <code>&lt;img&gt;</code> <b>inside</b> an <code>&lt;a&gt;</code> and the whole picture becomes a link.</p>
<p>♿ When a picture is the only thing inside a link, its alt text becomes the link's name. So describe where the link goes: "Open the full-size strawberries photo".</p>
<h4>Try it</h4>
<ol>
<li>Open your page with the ↗ button and click a picture.</li>
<li>Change one link to point to the full-size photo: <code>https://picsum.photos/id/1080/1200/800</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a third clickable picture to the gallery.</li>
<li>Make the links open in a new tab.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Fruit gallery</title>
    </head>
    <body>
        <h1>Fruit gallery 🍓</h1>
        <p>Click a picture to see it bigger.</p>
        <a href="https://picsum.photos/id/1080/1200/800">
            <img src="https://picsum.photos/id/1080/240/160" alt="Open the full-size strawberries photo" width="240" height="160">
        </a>
        <a href="${MEDIA}/cc0-images/grapefruit-slice-332-332.jpg">
            <img src="${MEDIA}/cc0-images/grapefruit-slice-332-332.jpg" alt="Open the full-size grapefruit slice photo" width="160" height="160">
        </a>
    </body>
</html>
`
    },
    {
      title: 'Emojis and symbols',
      guide: `
<h3>Emojis and special characters 😎</h3>
<p>Emojis are just text, so you can type them straight into HTML: 🎉 🐙 🚀. On most computers there's an emoji picker: <b>Windows key + .</b> on Windows, <b>Ctrl+Cmd+Space</b> on a Mac.</p>
<p>The <code>&lt;meta charset="utf-8"&gt;</code> line in the head is what makes them display properly.</p>
<h4>Characters with special jobs</h4>
<p>Some characters mean something in HTML. To show a real <code>&lt;</code> on the page without starting a tag, write an <b>entity</b>: a code between <code>&amp;</code> and <code>;</code>.</p>
<ul>
<li><code>&amp;lt;</code> gives &lt; and <code>&amp;gt;</code> gives &gt;</li>
<li><code>&amp;amp;</code> gives &amp;</li>
<li><code>&amp;copy;</code> gives &copy;, <code>&amp;hearts;</code> gives &hearts;</li>
</ul>
<h4>Try it</h4>
<ol>
<li>Add three emojis to the heading.</li>
<li>Look at how the <code>&lt;p&gt;</code> tag is written in the last paragraph of the code.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a footer line: © 2026 and your name, using <code>&amp;copy;</code>.</li>
<li>Write the sentence "3 &lt; 5 &amp; 5 &gt; 3" so it shows up correctly.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Emoji party</title>
    </head>
    <body>
        <h1>Emoji party 🎉</h1>
        <p>Animals: 🐙 🦄 🐢 🦖</p>
        <p>Food: 🍕 🍩 🍉 🌮</p>
        <p>I &hearts; HTML &amp; emojis!</p>
        <p>To make a paragraph, write &lt;p&gt; and &lt;/p&gt;.</p>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     6. SOUND AND VIDEO
     ====================================================================== */
  '🎬 Sound and video': [
    {
      title: 'Play a sound',
      guide: `
<h3>Sound! 🔊</h3>
<p>The <code>&lt;audio&gt;</code> element plays a sound file. Add the <code>controls</code> attribute to show play, pause and volume buttons:</p>
<pre><code>&lt;audio controls src="roar.mp3"&gt;&lt;/audio&gt;</code></pre>
<p><code>controls</code> is a <b>boolean attribute</b>: it has no value. Being there means "yes", leaving it out means "no".</p>
<p>Other boolean attributes you can try: <code>loop</code> (play again and again) and <code>muted</code>.</p>
<p>🙉 Please don't make sounds play by themselves when a page opens. It's annoying, and most browsers block it anyway.</p>
<h4>Try it</h4>
<ol>
<li>Press play. RAWR! 🦖</li>
<li>Remove <code>controls</code>. Where did the player go?</li>
<li>Add <code>loop</code> to the audio tag.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Write a fact file about the T-Rex under the player, using a description list.</li>
<li>Add a sentence explaining the sound, for people who can't hear it.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Dinosaur sounds</title>
    </head>
    <body>
        <h1>Dinosaur sounds 🦖</h1>
        <p>What did a T-Rex sound like? Nobody knows for sure, but here's a guess:</p>
        <audio controls src="${MEDIA}/cc0-audio/t-rex-roar.mp3"></audio>
        <p>Press play, and maybe turn the volume down first!</p>
    </body>
</html>
`
    },
    {
      title: 'Play a video',
      guide: `
<h3>Video! 🎥</h3>
<p>The <code>&lt;video&gt;</code> element works just like <code>&lt;audio&gt;</code>, but with pictures:</p>
<ul>
<li><code>controls</code>: show the play bar.</li>
<li><code>width</code>: how wide, in pixels.</li>
<li><code>poster</code>: a picture shown before the video starts.</li>
<li><code>loop</code>, <code>muted</code>: as for audio.</li>
</ul>
<h4>Choosing a file</h4>
<p>Not every browser plays every type of video file. So instead of a <code>src</code> attribute, you can put several <code>&lt;source&gt;</code> elements inside the video. The browser plays the first one it understands. 🪆</p>
<p>Any text inside the video element is shown only by very old browsers that can't play video at all.</p>
<h4>Try it</h4>
<ol>
<li>Press play and watch the flower bloom 🌸</li>
<li>Change the <code>width</code> to <code>250</code>.</li>
<li>Add <code>loop</code> and <code>muted</code> to the video tag.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a <code>poster</code>: <code>poster="https://picsum.photos/id/1080/400/300"</code>.</li>
<li>Wrap the video in a <code>&lt;figure&gt;</code> with a <code>&lt;figcaption&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Nature videos</title>
    </head>
    <body>
        <h1>Nature in fast forward 🌸</h1>
        <p>This video squeezes hours of a flower opening into a few seconds.</p>
        <video controls width="400">
            <source src="${MEDIA}/cc0-videos/flower.webm" type="video/webm">
            <source src="${MEDIA}/cc0-videos/flower.mp4" type="video/mp4">
            Sorry, your browser can't play this video.
        </video>
    </body>
</html>
`
    },
    {
      title: 'A multimedia page',
      guide: `
<h3>Putting it all together 🎪</h3>
<p>Here's a page that mixes everything so far: headings, text, pictures, captions, sound and video. Real websites are made exactly like this, one element at a time.</p>
<p>Look at the Blocks pane: can you see each part of the page as a set of dolls?</p>
<h4>Try it</h4>
<ol>
<li>Collapse and expand the blocks to see the structure.</li>
<li>Drag the video figure above the sound figure.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a section about the surfer: <code>${MEDIA}/cc0-images/surfer-240-200.jpg</code> 🏄</li>
<li>Add a list of your three favourite sounds of nature.</li>
<li>Make the T-Rex link to a page about dinosaurs.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Wild things</title>
    </head>
    <body>
        <h1>Wild things 🌍</h1>
        <p>Pictures, sounds and videos from the wild side of the web.</p>
        <h2>See 👀</h2>
        <figure>
            <img src="${MEDIA}/cc0-images/elephant-660-480.jpg" alt="An elephant walking across dry grass" width="330" height="240">
            <figcaption>An elephant on a long walk.</figcaption>
        </figure>
        <h2>Hear 👂</h2>
        <figure>
            <audio controls src="${MEDIA}/cc0-audio/t-rex-roar.mp3"></audio>
            <figcaption>A (pretend) T-Rex roar.</figcaption>
        </figure>
        <h2>Watch 🍿</h2>
        <figure>
            <video controls width="330" src="${MEDIA}/cc0-videos/flower.mp4"></video>
            <figcaption>A flower opening, sped up.</figcaption>
        </figure>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     7. TABLES
     ====================================================================== */
  '📊 Tables': [
    {
      title: 'Your first table',
      guide: `
<h3>Tables: rows and cells 📊</h3>
<p>Tables show data in rows and columns, like a spreadsheet or a timetable. They're built from dolls, of course:</p>
<ul>
<li><code>&lt;table&gt;</code>: the whole table.</li>
<li><code>&lt;tr&gt;</code>: a <b>table row</b>.</li>
<li><code>&lt;th&gt;</code>: a <b>heading</b> cell (bold and centered by default).</li>
<li><code>&lt;td&gt;</code>: a normal data cell.</li>
</ul>
<p>Every row should have the same number of cells, so the columns line up.</p>
<p>💡 Tables are for <b>data</b>, not for arranging a page into columns. Page layout is a job for CSS.</p>
<h4>Try it</h4>
<ol>
<li>Add a row for a new pet.</li>
<li>Add a "Favourite food" column: a <code>&lt;th&gt;</code> in the first row, then a <code>&lt;td&gt;</code> in every other row.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Make a table of your school timetable for one day.</li>
<li>What happens if one row has more cells than the others?</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Our pets</title>
    </head>
    <body>
        <h1>Our class pets 🐹</h1>
        <table>
            <tr>
                <th>Name</th>
                <th>Animal</th>
                <th>Age</th>
            </tr>
            <tr>
                <td>Nibbles</td>
                <td>Hamster</td>
                <td>2</td>
            </tr>
            <tr>
                <td>Bubbles</td>
                <td>Goldfish</td>
                <td>1</td>
            </tr>
            <tr>
                <td>Speedy</td>
                <td>Tortoise</td>
                <td>45</td>
            </tr>
        </table>
    </body>
</html>
`
    },
    {
      title: 'Better tables',
      guide: `
<h3>Captions, heads and bodies 🧾</h3>
<p>Bigger tables deserve more structure:</p>
<ul>
<li><code>&lt;caption&gt;</code>: the table's title. It goes first, right inside <code>&lt;table&gt;</code>.</li>
<li><code>&lt;thead&gt;</code>: the heading rows.</li>
<li><code>&lt;tbody&gt;</code>: the main data rows.</li>
<li><code>&lt;tfoot&gt;</code>: summary rows, such as totals.</li>
</ul>
<h4>Merging cells</h4>
<ul>
<li><code>colspan="2"</code>: a cell that stretches across two columns.</li>
<li><code>rowspan="2"</code>: a cell that stretches down two rows.</li>
</ul>
<p>♿ Screen readers use the <code>&lt;th&gt;</code> cells to tell listeners which column and row they're in, so always mark your headings.</p>
<h4>Try it</h4>
<ol>
<li>Find the cell with <code>colspan</code>. Change it to <code>1</code> and see what breaks.</li>
<li>Add a new planet row to the <code>&lt;tbody&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a "Rings?" column.</li>
<li>Make a league table for your favourite sport, with a caption.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Planets</title>
    </head>
    <body>
        <h1>Space facts 🪐</h1>
        <table>
            <caption>The rocky planets</caption>
            <thead>
                <tr>
                    <th>Planet</th>
                    <th>Moons</th>
                    <th>Day length</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th>Mercury</th>
                    <td>0</td>
                    <td>59 Earth days</td>
                </tr>
                <tr>
                    <th>Venus</th>
                    <td>0</td>
                    <td>243 Earth days</td>
                </tr>
                <tr>
                    <th>Earth</th>
                    <td>1</td>
                    <td>24 hours</td>
                </tr>
                <tr>
                    <th>Mars</th>
                    <td>2</td>
                    <td>24.6 hours</td>
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <th>Total moons</th>
                    <td colspan="2">3</td>
                </tr>
            </tfoot>
        </table>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     8. FORMS
     ====================================================================== */
  '📝 Forms': [
    {
      title: 'Text boxes and buttons',
      guide: `
<h3>Forms: let visitors talk back 🗣️</h3>
<p>Forms collect information: sign-ups, searches, quizzes, orders. The main dolls:</p>
<ul>
<li><code>&lt;form&gt;</code>: holds all the fields.</li>
<li><code>&lt;label&gt;</code>: the name of a field.</li>
<li><code>&lt;input&gt;</code>: a box to type in (a void element).</li>
<li><code>&lt;button&gt;</code>: a button to click.</li>
</ul>
<h4>Connecting labels ♿</h4>
<p>Give the input an <code>id</code>, and give the label a matching <code>for</code>: <code>&lt;label for="name"&gt;</code>. Now clicking the label puts the cursor in the box, and screen readers announce the label when the box is selected.</p>
<p>Other handy attributes: <code>placeholder</code> (a hint shown in an empty box), <code>required</code> (the form can't be sent empty) and <code>name</code> (the name the answer is sent under).</p>
<p>📮 Sending a form needs a server to receive it, which is beyond HTML. Here we focus on building the form itself.</p>
<h4>Try it</h4>
<ol>
<li>Click on the word "Name" in the Result. Where does the cursor go?</li>
<li>Change the placeholder text.</li>
<li>Leave the name empty and click the button: <code>required</code> stops you!</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a "Favourite colour" field with its own label.</li>
<li>Add a <code>&lt;textarea&gt;</code> for a longer message (it has a closing tag!).</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Join the club</title>
    </head>
    <body>
        <h1>Join the coding club 💻</h1>
        <form>
            <p>
                <label for="name">Name</label>
                <input id="name" name="name" placeholder="e.g. Ada" required>
            </p>
            <p>
                <label for="age">Age</label>
                <input id="age" name="age" type="number" min="5" max="18">
            </p>
            <p>
                <button type="submit">Sign me up!</button>
            </p>
        </form>
    </body>
</html>
`
    },
    {
      title: 'Choices: checkboxes, radios and menus',
      guide: `
<h3>Making choices ☑️</h3>
<p>The <code>type</code> attribute turns an <code>&lt;input&gt;</code> into many different things:</p>
<ul>
<li><code>type="checkbox"</code>: tick as many as you like.</li>
<li><code>type="radio"</code>: pick exactly one. Radios with the same <code>name</code> form a group.</li>
<li><code>type="email"</code>, <code>"date"</code>, <code>"color"</code>, <code>"range"</code>: special boxes with built-in helpers. 🎨</li>
</ul>
<p>For a long list of options, use a drop-down menu: <code>&lt;select&gt;</code> holding <code>&lt;option&gt;</code> elements.</p>
<p>Put the label <i>around</i> a checkbox or radio and it's connected automatically, no <code>id</code> needed.</p>
<h4>Try it</h4>
<ol>
<li>Pick a size: only one radio can be on at a time.</li>
<li>Add a "Mushrooms" checkbox.</li>
<li>Try the colour picker!</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a <code>type="date"</code> field for the delivery day.</li>
<li>Add the <code>checked</code> attribute to a checkbox. What does it do?</li>
<li>Add <code>selected</code> to an <code>&lt;option&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Pizza order</title>
    </head>
    <body>
        <h1>Build your pizza 🍕</h1>
        <form>
            <h2>Size</h2>
            <p>
                <label>
                    <input type="radio" name="size" value="small">
                    Small
                </label>
                <label>
                    <input type="radio" name="size" value="large">
                    Large
                </label>
            </p>
            <h2>Toppings</h2>
            <p>
                <label>
                    <input type="checkbox" name="topping" value="cheese">
                    Extra cheese
                </label>
                <label>
                    <input type="checkbox" name="topping" value="olives">
                    Olives
                </label>
            </p>
            <h2>Crust</h2>
            <p>
                <label for="crust">Crust</label>
                <select id="crust" name="crust">
                    <option>Thin</option>
                    <option>Thick</option>
                    <option>Stuffed</option>
                </select>
            </p>
            <p>
                <label for="box">Box colour</label>
                <input id="box" name="box" type="color" value="#ff6347">
            </p>
            <p>
                <button type="submit">Order now</button>
            </p>
        </form>
    </body>
</html>
`
    },
    {
      title: 'A quiz form',
      guide: `
<h3>Group your questions 🧩</h3>
<p>Long forms are easier to fill in when the questions are grouped:</p>
<ul>
<li><code>&lt;fieldset&gt;</code>: a group of related fields, drawn with a border.</li>
<li><code>&lt;legend&gt;</code>: the title of the group. It goes first in the fieldset.</li>
<li><code>&lt;textarea&gt;</code>: a big box for longer answers. Unlike <code>&lt;input&gt;</code>, it has a closing tag.</li>
</ul>
<p>♿ A screen reader reads the legend with each question in the group, so "Question 1: Paris" makes sense.</p>
<h4>Try it</h4>
<ol>
<li>Answer the quiz in the Result pane.</li>
<li>Add a third possible answer to question 1.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a third question in its own fieldset.</li>
<li>Make a feedback form for a film: star rating radios, and a textarea for comments.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Space quiz</title>
    </head>
    <body>
        <h1>Space quiz 🚀</h1>
        <form>
            <fieldset>
                <legend>Question 1: Which planet is the biggest?</legend>
                <label>
                    <input type="radio" name="q1" value="jupiter">
                    Jupiter
                </label>
                <label>
                    <input type="radio" name="q1" value="mars">
                    Mars
                </label>
            </fieldset>
            <fieldset>
                <legend>Question 2: What would you take to the Moon?</legend>
                <textarea name="q2" rows="3" cols="40" placeholder="A sandwich, obviously"></textarea>
            </fieldset>
            <p>
                <button type="submit">Check my answers</button>
            </p>
        </form>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     9. PAGE STRUCTURE
     ====================================================================== */
  '🏗️ Page structure': [
    {
      title: 'Header, main and footer',
      guide: `
<h3>The big parts of a page 🏗️</h3>
<p>Most websites share the same shape. HTML has an element for each big part:</p>
<ul>
<li><code>&lt;header&gt;</code>: the top: logo, site name, maybe a menu.</li>
<li><code>&lt;nav&gt;</code>: the main navigation links.</li>
<li><code>&lt;main&gt;</code>: the main content. Only one per page.</li>
<li><code>&lt;footer&gt;</code>: the bottom: copyright, contact, small links.</li>
</ul>
<p>These are called <b>semantic</b> elements: their names say what they are for. They don't look special in the Result, but browsers, search engines and screen readers understand them. A screen reader user can jump straight to the <code>&lt;main&gt;</code> content, skipping the menu! ♿</p>
<p>🎨 Want the header to be a colourful banner and the nav a row of buttons? That's exactly what <a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro</a> teaches. HTML gives the structure; CSS adds the looks.</p>
<h4>Try it</h4>
<ol>
<li>Find the header, nav, main and footer in the Blocks pane.</li>
<li>Add a "Contact" link to the nav.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a second paragraph to the main content.</li>
<li>Put the year and your name in the footer, with <code>&amp;copy;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Bean's Bakery</title>
    </head>
    <body>
        <header>
            <h1>Bean's Bakery 🥐</h1>
            <nav>
                <a href="#">Home</a>
                <a href="#">Menu</a>
                <a href="#">Visit us</a>
            </nav>
        </header>
        <main>
            <h2>Fresh every morning</h2>
            <p>We bake bread, buns and cakes before the sun comes up.</p>
        </main>
        <footer>
            <p>Bean's Bakery, 3 Crumb Street.</p>
        </footer>
    </body>
</html>
`
    },
    {
      title: 'Sections, articles and asides',
      guide: `
<h3>Organising the main content 🗂️</h3>
<ul>
<li><code>&lt;section&gt;</code>: a themed part of a page, usually with its own heading.</li>
<li><code>&lt;article&gt;</code>: a piece that makes sense on its own: a blog post, a news story, a review.</li>
<li><code>&lt;aside&gt;</code>: something related but extra: a fun fact, a "see also" box.</li>
<li><code>&lt;time&gt;</code>: a date or time, with a computer-readable version in <code>datetime</code>.</li>
</ul>
<p>🤔 Article or section? Ask: "Could I share this piece on its own?" If yes, it's an article.</p>
<h4>Try it</h4>
<ol>
<li>Add a second <code>&lt;article&gt;</code> with its own heading, date and text.</li>
<li>Add another fun fact to the aside.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Change the date of a post: update both the text and the <code>datetime</code>.</li>
<li>Turn this into a blog about your hobby, with three posts.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Space blog</title>
    </head>
    <body>
        <header>
            <h1>My space blog 🔭</h1>
        </header>
        <main>
            <section>
                <h2>Latest posts</h2>
                <article>
                    <h3>I saw Saturn's rings!</h3>
                    <p>
                        Posted on
                        <time datetime="2026-11-20">20 November 2026</time>
                    </p>
                    <p>With my new telescope, Saturn looked like a tiny hat. 🪐</p>
                </article>
            </section>
            <aside>
                <h2>Fun fact</h2>
                <p>A day on Venus is longer than a year on Venus!</p>
            </aside>
        </main>
        <footer>
            <p>Written by a future astronaut.</p>
        </footer>
    </body>
</html>
`
    },
    {
      title: 'div and span: the generic boxes',
      guide: `
<h3>When nothing else fits: div and span 📦</h3>
<p>Sometimes no element has the right meaning. Then use a generic box:</p>
<ul>
<li><code>&lt;div&gt;</code>: a generic <b>block</b> box. It starts on a new line and takes the full width.</li>
<li><code>&lt;span&gt;</code>: a generic <b>inline</b> box, for a few words inside a line of text.</li>
</ul>
<p>On their own, they don't change anything you can see! They become useful with two attributes:</p>
<ul>
<li><code>class="..."</code>: a label you can reuse on many elements, such as <code>class="card"</code>.</li>
<li><code>id="..."</code>: a unique name, used once per page.</li>
</ul>
<p>Classes are the hooks that CSS uses to style things. In <a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro</a> you'd write <code>.card { ... }</code> to turn every card into a coloured box with rounded corners.</p>
<p>💡 Reach for a meaningful element first (<code>&lt;article&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;figure&gt;</code>...). <code>&lt;div&gt;</code> is the last resort.</p>
<h4>Try it</h4>
<ol>
<li>Add a third trading card <code>&lt;div&gt;</code>, copying the others.</li>
<li>Wrap the word "legendary" in a <code>&lt;span class="rare"&gt;</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Which elements could replace the divs here and carry more meaning? (Hint: each card could be an <code>&lt;article&gt;</code>!)</li>
<li>Load this page's HTML into CSS Intro and style the <code>.card</code> class.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Trading cards</title>
    </head>
    <body>
        <h1>Monster trading cards 👾</h1>
        <div class="card">
            <h2>Blobby</h2>
            <p>
                Power:
                <span class="power">7</span>
            </p>
            <p>Bounces on enemies.</p>
        </div>
        <div class="card">
            <h2>Zappo</h2>
            <p>
                Power:
                <span class="power">9</span>
            </p>
            <p>A legendary electric monster.</p>
        </div>
    </body>
</html>
`
    }
  ],

  /* ======================================================================
     10. MORE FUN
     ====================================================================== */
  '🎁 More fun': [
    {
      title: 'Click to reveal',
      guide: `
<h3>Secrets and surprises 🎁</h3>
<p><code>&lt;details&gt;</code> makes a box that opens and closes when you click it, with no programming at all!</p>
<ul>
<li><code>&lt;summary&gt;</code>: the part you click. It goes first, inside <code>&lt;details&gt;</code>.</li>
<li>Everything else inside the details stays hidden until it's opened.</li>
<li>Add the <code>open</code> attribute to start it open.</li>
</ul>
<p>Perfect for quizzes, FAQs, spoilers and jokes. 🤭</p>
<h4>Try it</h4>
<ol>
<li>Click each joke to see the answer.</li>
<li>Add <code>open</code> to the first <code>&lt;details&gt;</code> tag.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add two jokes of your own.</li>
<li>Make a quiz where each answer is hidden in a <code>&lt;details&gt;</code>.</li>
<li>Put a picture inside a details, as a surprise reveal!</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Joke book</title>
    </head>
    <body>
        <h1>The joke book 😂</h1>
        <details>
            <summary>Why did the web developer leave the restaurant?</summary>
            <p>Because of the table layout. 🍽️</p>
        </details>
        <details>
            <summary>What does a baby computer call its father?</summary>
            <p>Data! 👶</p>
        </details>
        <details>
            <summary>Why was the HTML page so calm?</summary>
            <p>Because it had a good head on its body. 🧘</p>
        </details>
    </body>
</html>
`
    },
    {
      title: 'Progress bars and meters',
      guide: `
<h3>Bars and gauges 📈</h3>
<ul>
<li><code>&lt;progress value="70" max="100"&gt;</code>: how far a task has got, like a download.</li>
<li><code>&lt;meter value="0.3"&gt;</code>: a measurement in a range, like a fuel gauge or a battery level. With <code>low</code>, <code>high</code> and <code>optimum</code> the browser colours it to show whether the value is good or bad.</li>
</ul>
<p>The text between the tags is a fallback, used by screen readers and very old browsers.</p>
<h4>Try it</h4>
<ol>
<li>Change the progress <code>value</code> to <code>100</code>. Level complete! 🏁</li>
<li>Change the battery meter value to <code>0.1</code>, then <code>0.9</code>. Watch the colour change.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Add a meter for how full your pencil case is.</li>
<li>Make a "levels completed" list, each with its own progress bar.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Game status</title>
    </head>
    <body>
        <h1>Game status 🎮</h1>
        <p>
            <label for="level">Level 3 completed:</label>
            <progress id="level" value="70" max="100">70%</progress>
        </p>
        <p>
            <label for="battery">Controller battery:</label>
            <meter id="battery" value="0.3" low="0.25" high="0.75" optimum="1">30%</meter>
        </p>
    </body>
</html>
`
    },
    {
      title: 'Embed a map',
      guide: `
<h3>A page inside your page 🗺️</h3>
<p>An <code>&lt;iframe&gt;</code> (<i>inline frame</i>) shows another web page inside yours. It's how websites embed maps, videos and games.</p>
<ul>
<li><code>src</code>: the address of the page to show.</li>
<li><code>width</code> and <code>height</code>: the size of the window.</li>
<li><code>title</code>: a description for screen readers ♿</li>
</ul>
<p>Not every site agrees to be embedded. Many sites (and video platforms) offer a ready-made "Embed" snippet you can copy and paste.</p>
<h4>Try it</h4>
<ol>
<li>Drag the map around and zoom in.</li>
<li>Change the <code>height</code> to <code>400</code>.</li>
</ol>
<h4>🏆 Challenges</h4>
<ol>
<li>Go to openstreetmap.org, find your town, and use <b>Share → HTML</b> to get your own iframe.</li>
<li>Add a caption with <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Where in the world</title>
    </head>
    <body>
        <h1>Where in the world? 🌍</h1>
        <p>Here is the Eiffel Tower in Paris:</p>
        <iframe src="https://www.openstreetmap.org/export/embed.html?bbox=2.287%2C48.854%2C2.302%2C48.862&layer=mapnik&marker=48.8584%2C2.2945" width="450" height="300" title="Map of the area around the Eiffel Tower"></iframe>
    </body>
</html>
`
    },
    {
      title: 'Where next? 🧭',
      guide: `
<h3>You did it! 🎉</h3>
<p>You now know the building blocks of every web page: text, lists, links, pictures, sound, video, tables, forms and page structure. That's a lot of dolls! 🪆</p>
<p>Your pages have the right <b>structure</b> and <b>content</b>. The next step is making them look amazing.</p>
<h4>Next stop: CSS Intro 🎨</h4>
<p><a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro</a> teaches you how to add colours, fonts, spacing, layouts and even animations. The HTML you wrote here works there too: copy it across and start decorating!</p>
<h4>Keep practising</h4>
<ul>
<li>Use <b>Share</b> to send your page to a friend as a link.</li>
<li>Use <b>Export</b> to download your page and open it in any browser.</li>
<li>When you visit a website, right-click and choose "View page source". It's all HTML underneath!</li>
</ul>
<h4>🏆 Final challenge</h4>
<ol>
<li>Build a page all about you, using at least one element from every chapter.</li>
<li>Check it with the Blocks pane: no warnings allowed!</li>
</ol>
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
            <h1>All about me 🌟</h1>
        </header>
        <main>
            <section>
                <h2>Hello!</h2>
                <p>Write a little about yourself here.</p>
            </section>
            <section>
                <h2>Things I love</h2>
                <ul>
                    <li>Something</li>
                    <li>Something else</li>
                </ul>
            </section>
            <section>
                <h2>My next adventure</h2>
                <p>
                    Learning CSS at
                    <a href="https://css.icantech.org" target="_blank" rel="noopener">CSS Intro</a>
                    🎨
                </p>
            </section>
        </main>
        <footer>
            <p>Made with HTML by me.</p>
        </footer>
    </body>
</html>
`
    }
  ]
};
