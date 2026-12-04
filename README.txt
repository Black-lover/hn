NIKHILESH'S ROMANTIC BIRTHDAY WEBSITE
=====================================

HOW TO OPEN
1. Extract the ZIP file.
2. Open the extracted folder in Visual Studio Code.
3. Open index.html in a browser. Recommended: install the VS Code extension "Live Server", right-click index.html and choose "Open with Live Server".

ADD YOUR GIRLFRIEND'S PHOTOS
Put your image files in assets/photos/ and use these exact names:
- hero.jpg       (main portrait on the first screen)
- photo-1.jpg    (first memory photo)
- photo-2.jpg    (second memory photo)
- video-poster.jpg (optional thumbnail image for the video)

You can use .png or .webp too, but if you do, update the matching image filename in index.html.

ADD YOUR BIRTHDAY WISHES VIDEO
Copy your video into assets/video/ and name it:
birthday-wishes.mp4
If your video has another name or format, update the <source> path and type in index.html.
MP4 (H.264 video + AAC audio) is recommended for browser compatibility.

PERSONALISE HER NAME AND YOUR LETTER
Open script.js and edit:
const girlfriendName = "My Love";
const birthdayLetter = `...`;
Replace the sample words with your own message. Your name is already included as Nikhilesh Sriram in the page.

CHANGE THE REASONS
In index.html, find the section with class="reasons-grid" and edit the four reason cards.

OPTIONAL BACKGROUND MUSIC
If you have music you are allowed to use, put it in assets/music/ and add an audio player in index.html.
Browsers generally block autoplay with sound. It is better to let the visitor press Play.

FOLDER STRUCTURE
index.html
style.css
script.js
assets/
  photos/
  video/
  music/

IMPORTANT
- This is a static website. You do not need a backend or database.
- Keep your media files in the assets folders so the relative paths work.
- Test it on your phone as well as your laptop.
- To share it online, upload the extracted website folder to a static hosting service such as GitHub Pages, Netlify, or Cloudflare Pages. Do not share the ZIP itself as the website link.
