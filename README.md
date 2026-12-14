# MI-349-Portfolio

A content full portfolio site structure for beguining of MI 349 final project. 

## Features

- Semantic HTML5 layout
- Navigation to each section
- Project showcase with Title shots or embedded YouTube trailer, team size, role, and responsibilities
- "Read more" button on every project card that expands the card to show the full project
- Click any project image to zoom in with a PhotoSwipe lightbox
- Light and dark mode support
- Responsive design that works on pc and mobile 
- Sticky header for navigation 


## Sections

- **Intro**: Short greeting and brief summary 
- **About**: Background, leadership experience, and personal interests
- **Projects**: Summary for each game: TreeKeeper, The Last Halloween, Dragon's Hoard with expanded info cards
- **Contact**: fake email link


## Files
 
- **index.html**: Page content for every section  
- **style.css**: All styling, layout, and responsive breakpoints  
- **script.js**: All JavaScript
- **Images**: Logo, title shots, and project screenshots  
- **Fonts**: Open Sans font files  
- **photoswipe**: Local copy of the PhotoSwipe library  
- **ACCESSIBILITY.md**: Accessibility audit notes  


## Styling

- **Font**: Open Sans (local files in the `Fonts` folder)
- **Colors**: #0B294D, #FFFFFF, #4CA3E5, #11335A
- **Custom properties**: `--color-dark`, `--color-white`, `--color-accent`, `--color-navy`, `--font-main`
- **Layout**: Inline-block navigation and a centered content column
- **Layout**: CSS Grid for the page and project; Flexbox for the navigation and inside project cards


## Responsive Design

- **General Grid**: The header, main content, and footer are in a Grid
- **Navigation**: Logo stacked above the links on phones, then a single row with logo the links on the two corners
- **Project Cards**: One column on phones, two columns at 800px, and three columns at 1200px. Used flexbox so the buttons stay on the bottom of cards
- **Read more**: Cards expand in place and scroll back into view when collapsed so the sticky header does not cover them  
- **Text**: Headings use clamp to scalse with screen size


## JavaScript
 
**Lightbox**: Sets up PhotoSwipe for every image inside a project card
**Read more**: Each button shows or hides its card's extra content


## AI Usage

    Claude code helped me with the responsive design changes to my Project Cards section.
    The prompt was, "Write the CSS for the Project Cards section so that 
    it uses CSS Grid for the layout of the section and Flexbox inside each 
    project card. Make sure it would work well on mobile."
    I already have Claude the whole HTML and CSS files just so it could tell 
    what the layout and content should be / what the intent was.
    The output was the #projects, #project h2, and the display/flex/width adjustments

    Claude code helped me setting up the Read More buttons / expanding content
    The prompt was, "I would like there to be a "Read more" at the bottom of each project card 
    right above the link to game button that expands the project card and reveals the rest 
    of the project info."
    It generated the "Project card Read more toggle" section of the Javascript file 