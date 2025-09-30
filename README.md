# Amazon Clone

This project is a simple Amazon homepage clone built using HTML, CSS, and JavaScript. It replicates the look and feel of the Amazon landing page, including the navigation bar, hero section, product boxes, and footer.

## Features
- Responsive design
- Product showcase sections
- Hero image banner
- Navigation bar with search
- Footer with links

## Folder Structure
```
├── amazon_logo.png
├── box1_image.jpg
├── box2_image.jpg
├── box3_image.jpg
├── box4_image.jpg
├── box5_image.jpg
├── box6_image.jpg
├── box7_image.jpg
├── box8_image.jpg
├── hero_image.jpg
├── index.html
├── script.js
├── style.css
```

## How to Run
1. Clone or download this repository.
2. Open `index.html` in your browser.

---

## Workflow LLD (Low-Level Design)

1. **User opens the website**
    - Browser loads `index.html`, `style.css`, and `script.js`.
2. **Navigation Bar**
    - Displays logo, search bar, and navigation links.
    - Search input is handled by JavaScript (if implemented).
3. **Hero Section**
    - Shows a large banner image (`hero_image.jpg`).
4. **Product Boxes**
    - Each box displays a category image and title.
    - Images are loaded from `box*_image.jpg` files.
5. **Footer**
    - Contains links and information, styled with CSS.

---

## Architecture

```
[User]
   |
   v
[Browser]
   |
   v
[index.html] --(links to)--> [style.css], [script.js]
   |
   v
[Images: amazon_logo.png, hero_image.jpg, box*_image.jpg]
```

- **index.html**: Main structure of the page.
- **style.css**: Handles all styling and layout.
- **script.js**: (Optional) Handles interactivity (e.g., search, dynamic content).
- **Images**: Used for branding and product categories.

---

## License
This project is for educational purposes only and is not affiliated with Amazon.
