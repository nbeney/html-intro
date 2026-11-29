/* HTML Blocks examples: window.HTMLB_EXAMPLES = { 'Group': [ {title, code}, ... ], ... }
   The Examples menu builds itself from this object (one sub-menu per group).
   Each `code` is a complete, well-indented HTML document (4-space indent,
   double-quoted attributes, no inline style attributes) that round-trips
   cleanly through the parse/serialise pipeline. */
window.HTMLB_EXAMPLES = {
  'Basics': [
    {
      title: 'Hello page',
      guide: `
<h3>Hello page</h3>
<p>Every web page is built from <b>tags</b> written in angle brackets, like <code>&lt;h1&gt;</code>. Most come in pairs: an opening tag and a closing tag with a slash, such as <code>&lt;p&gt;</code> and <code>&lt;/p&gt;</code>.</p>
<h4>Try it</h4>
<ol>
<li>In the HTML pane, change the words inside <code>&lt;h1&gt;</code> and watch the Result change.</li>
<li>Add another paragraph: copy a <code>&lt;p&gt;...&lt;/p&gt;</code> line and change its text.</li>
<li>Drag a brick from the Blocks pane into the page.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Basics - Hello page -->
<html>
    <head>
        <title>Basics - Hello page</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Hello, world!</h1>
        <p>This is my very first web page. 🎉</p>
    </body>
</html>
`
    },
    {
      title: 'All about me',
      guide: `
<h3>All about me</h3>
<p>Headings come in sizes from <code>&lt;h1&gt;</code> (biggest) to <code>&lt;h6&gt;</code>. Use <code>&lt;strong&gt;</code> for bold and <code>&lt;em&gt;</code> for italic words inside a paragraph.</p>
<h4>Try it</h4>
<ol>
<li>Change the name in the <code>&lt;h2&gt;</code> to your own.</li>
<li>Add a paragraph about your favourite food.</li>
<li>Make one word <b>bold</b> by wrapping it in <code>&lt;strong&gt;...&lt;/strong&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Basics - All about me -->
<html>
    <head>
        <title>Basics - All about me</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>All About Me</h1>
        <h2>My name is Sam</h2>
        <p>I am learning to build web pages.</p>
        <p>My favourite colour is blue.</p>
        <p>My favourite animal is a cat.</p>
        <p>
            I can write
            <strong>bold</strong>
            and
            <em>italic</em>
            words.
        </p>
    </body>
</html>
`
    }
  ],
  'Text': [
    {
      title: 'Headings and paragraphs',
      guide: `
<h3>Headings and paragraphs</h3>
<p>Headings label the parts of a page. <code>&lt;h1&gt;</code> is the title, and <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code> are smaller sub-headings. A <code>&lt;p&gt;</code> holds a block of ordinary text.</p>
<h4>Try it</h4>
<ol>
<li>Add an <code>&lt;h4&gt;</code> below the <code>&lt;h3&gt;</code> and see how small it gets.</li>
<li>Write a new paragraph of your own.</li>
<li>Put a <code>&lt;strong&gt;</code> and an <code>&lt;em&gt;</code> word in it.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Text - Headings and paragraphs -->
<html>
    <head>
        <title>Text - Headings and paragraphs</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Big Heading</h1>
        <h2>Smaller Heading</h2>
        <h3>Even Smaller</h3>
        <p>A paragraph is a block of text.</p>
        <p>
            You can have
            <strong>bold</strong>
            and
            <em>italic</em>
            words.
        </p>
    </body>
</html>
`
    },
    {
      title: 'A short poem',
      guide: `
<h3>A short poem</h3>
<p>Each line here is its own <code>&lt;p&gt;</code>. The <code>&lt;hr&gt;</code> tag draws a horizontal line to separate parts. It has no closing tag.</p>
<h4>Try it</h4>
<ol>
<li>Write your own two lines as two <code>&lt;p&gt;</code> paragraphs.</li>
<li>Move the <code>&lt;hr&gt;</code> to a different place.</li>
<li>Change the <code>&lt;h1&gt;</code> title of the poem.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Text - A short poem -->
<html>
    <head>
        <title>Text - A short poem</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Stars</h1>
        <p>Twinkle twinkle little star</p>
        <p>How I wonder what you are</p>
        <hr>
        <p>Up above the world so high</p>
        <p>Like a diamond in the sky</p>
    </body>
</html>
`
    }
  ],
  'Lists & Links': [
    {
      title: 'Shopping list',
      guide: `
<h3>Shopping list</h3>
<p>An unordered list <code>&lt;ul&gt;</code> shows bullet points. Each item goes in its own <code>&lt;li&gt;</code> (list item).</p>
<h4>Try it</h4>
<ol>
<li>Add two more <code>&lt;li&gt;</code> items to the list.</li>
<li>Change the words in one item.</li>
<li>Try dragging a new <code>&lt;li&gt;</code> brick into the list.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Lists & Links - Shopping list -->
<html>
    <head>
        <title>Lists & Links - Shopping list</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Shopping List</h1>
        <ul>
            <li>Apples</li>
            <li>Bread</li>
            <li>Milk</li>
            <li>Honey</li>
        </ul>
    </body>
</html>
`
    },
    {
      title: 'Top 3 games',
      guide: `
<h3>Top 3 games</h3>
<p>An ordered list <code>&lt;ol&gt;</code> numbers its items automatically. Change the order of the <code>&lt;li&gt;</code> items and the numbers update on their own.</p>
<h4>Try it</h4>
<ol>
<li>Swap the first and last item and watch the numbers.</li>
<li>Add a fourth game.</li>
<li>Change <code>&lt;ol&gt;</code> to <code>&lt;ul&gt;</code> to get bullets instead of numbers.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Lists & Links - Top 3 games -->
<html>
    <head>
        <title>Lists & Links - Top 3 games</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>My Top 3 Games</h1>
        <ol>
            <li>Hide and seek</li>
            <li>Tag</li>
            <li>Chess</li>
        </ol>
    </body>
</html>
`
    },
    {
      title: 'Links to websites',
      guide: `
<h3>Links to websites</h3>
<p>A link is an <code>&lt;a&gt;</code> tag. The <code>href</code> is the address it points to, and the text between the tags is what you click.</p>
<h4>Try it</h4>
<ol>
<li>Change the text of one link.</li>
<li>Change a link's <code>href</code> to another address.</li>
<li>Add one more link as a new <code>&lt;li&gt;</code> item.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Lists & Links - Links to websites -->
<html>
    <head>
        <title>Lists & Links - Links to websites</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Websites I Like</h1>
        <p>Click a link to visit a website.</p>
        <ul>
            <li>
                <a href="https://example.com">Example</a>
            </li>
            <li>
                <a href="https://example.org">Another Example</a>
            </li>
        </ul>
    </body>
</html>
`
    }
  ],
  'Images & Media': [
    {
      title: 'A picture',
      guide: `
<h3>A picture</h3>
<p>The <code>&lt;img&gt;</code> tag shows a picture. <code>src</code> is the picture's address and <code>alt</code> is a short description read aloud if the picture can't be shown. <code>&lt;img&gt;</code> has no closing tag.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>alt</code> text to describe the photo.</li>
<li>Change the size in the <code>src</code> address, e.g. <code>600/400</code>.</li>
<li>Add a paragraph below the picture.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Images & Media - A picture -->
<html>
    <head>
        <title>Images & Media - A picture</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Look at this!</h1>
        <img src="https://picsum.photos/400/300" alt="A random photo">
        <p>Pictures make a page fun.</p>
    </body>
</html>
`
    },
    {
      title: 'Play a video',
      guide: `
<h3>Play a video</h3>
<p>The <code>&lt;video&gt;</code> tag plays a video file named in its <code>src</code>. Here the file <code>movie.mp4</code> is just an example name, so nothing plays until a real file is provided.</p>
<h4>Try it</h4>
<ol>
<li>Change the <code>&lt;h1&gt;</code> title above the video.</li>
<li>Change the <code>src</code> to a different file name.</li>
<li>Add a paragraph describing the video.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Images & Media - Play a video -->
<html>
    <head>
        <title>Images & Media - Play a video</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Watch This</h1>
        <video src="movie.mp4"></video>
        <p>Press play to start the video.</p>
    </body>
</html>
`
    }
  ],
  'Forms': [
    {
      title: 'Ask a question',
      guide: `
<h3>Ask a question</h3>
<p>A <code>&lt;form&gt;</code> collects answers. A <code>&lt;label&gt;</code> names a field, an <code>&lt;input&gt;</code> is a box to type in, and a <code>&lt;button&gt;</code> sends it.</p>
<h4>Try it</h4>
<ol>
<li>Change the question in the <code>&lt;h1&gt;</code> and the <code>&lt;label&gt;</code>.</li>
<li>Change the button text from "Send" to "Go".</li>
<li>Add a second label and input for another question.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Forms - Ask a question -->
<html>
    <head>
        <title>Forms - Ask a question</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>What is your name?</h1>
        <form>
            <label>Your name</label>
            <input type="text" name="name">
            <button type="submit">Send</button>
        </form>
    </body>
</html>
`
    },
    {
      title: 'Pick a favourite',
      guide: `
<h3>Pick a favourite</h3>
<p>A <code>&lt;select&gt;</code> is a drop-down menu. Each choice is an <code>&lt;option&gt;</code>.</p>
<h4>Try it</h4>
<ol>
<li>Add two more fruits as new <code>&lt;option&gt;</code> lines.</li>
<li>Change one of the choices.</li>
<li>Change the <code>&lt;h1&gt;</code> to ask about something else, like colours.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Forms - Pick a favourite -->
<html>
    <head>
        <title>Forms - Pick a favourite</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Pick your favourite fruit</h1>
        <form>
            <label>Fruit</label>
            <select>
                <option>Apple</option>
                <option>Banana</option>
                <option>Cherry</option>
            </select>
            <button type="submit">Choose</button>
        </form>
    </body>
</html>
`
    }
  ],
  'Tables': [
    {
      title: 'A simple table',
      guide: `
<h3>A simple table</h3>
<p>A <code>&lt;table&gt;</code> is made of rows (<code>&lt;tr&gt;</code>). A heading cell is <code>&lt;th&gt;</code> and a normal cell is <code>&lt;td&gt;</code>.</p>
<h4>Try it</h4>
<ol>
<li>Add a new row with another pet.</li>
<li>Add a third column heading, then a cell for it in each row.</li>
<li>Change one of the pet names.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Tables - A simple table -->
<html>
    <head>
        <title>Tables - A simple table</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>Pets</h1>
        <table>
            <tr>
                <th>Name</th>
                <th>Animal</th>
            </tr>
            <tr>
                <td>Rex</td>
                <td>Dog</td>
            </tr>
            <tr>
                <td>Whiskers</td>
                <td>Cat</td>
            </tr>
        </table>
    </body>
</html>
`
    }
  ],
  'Layout': [
    {
      title: 'Page with sections',
      guide: `
<h3>Page with sections</h3>
<p>Layout tags give a page structure: <code>&lt;header&gt;</code> at the top, <code>&lt;section&gt;</code> and <code>&lt;article&gt;</code> for the main parts, and <code>&lt;footer&gt;</code> at the bottom. They group related content together.</p>
<h4>Try it</h4>
<ol>
<li>Add a second <code>&lt;section&gt;</code> with its own heading and paragraph.</li>
<li>Change the website name in the <code>&lt;header&gt;</code>.</li>
<li>Put your name in the <code>&lt;footer&gt;</code>.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Layout - Page with sections -->
<html>
    <head>
        <title>Layout - Page with sections</title>
        <meta charset="utf-8">
    </head>
    <body>
        <header>
            <h1>My Website</h1>
        </header>
        <section>
            <h2>Welcome</h2>
            <p>Thanks for visiting my page.</p>
        </section>
        <article>
            <h2>News</h2>
            <p>Today I learned about HTML sections.</p>
        </article>
        <footer>
            <p>Made by Sam</p>
        </footer>
    </body>
</html>
`
    },
    {
      title: 'Boxes with a divider',
      guide: `
<h3>Boxes with a divider</h3>
<p>A <code>&lt;div&gt;</code> is a plain box used to group things. The <code>&lt;hr&gt;</code> between the two boxes draws a dividing line.</p>
<h4>Try it</h4>
<ol>
<li>Add a third <code>&lt;div&gt;</code> box with a heading and paragraph.</li>
<li>Remove the <code>&lt;hr&gt;</code> and see the difference.</li>
<li>Change the text in each box.</li>
</ol>
`,
      code: `
<!DOCTYPE html>
<!-- Layout - Boxes with a divider -->
<html>
    <head>
        <title>Layout - Boxes with a divider</title>
        <meta charset="utf-8">
    </head>
    <body>
        <div>
            <h2>First Box</h2>
            <p>Some words go here.</p>
        </div>
        <hr>
        <div>
            <h2>Second Box</h2>
            <p>More words go here.</p>
        </div>
    </body>
</html>
`
    }
  ]
};
