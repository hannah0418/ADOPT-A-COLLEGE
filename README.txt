# ADOPT-A-COLLEGE CHRISTMAS CHALLENGE

## Run the website
1. Open this folder in Visual Studio Code.
2. Open `index.html` in your browser, or use the VS Code **Live Server** extension and click **Go Live**.
3. Edit `style.css` for the design and `script.js` for the years, photos, videos, and music.

## Add your own media
Create these folders in the project:
- `assets/photos/`
- `assets/videos/`
- `assets/audio/`

Then update the `memories` object in `script.js`. Example:
```js
photos: [
  { title: "Christmas at home", image: "assets/photos/2015-home.jpg" }
],
videos: [
  { title: "Christmas Station ID", description: "2015 station ID", src: "assets/videos/2015-station-id.mp4" }
],
music: [
  { title: "Christmas Song", artist: "Artist name", src: "assets/audio/christmas-song.mp3" }
]
```

To give each year its own content, add entries to `yearContent` in `script.js`:
```js
yearContent[2010] = {
  photos: [{ title: "2010 Christmas", image: "assets/photos/2010.jpg" }],
  videos: [{ title: "2010 Station ID", description: "Station ID archive", src: "assets/videos/2010.mp4" }],
  music: [{ title: "2010 Christmas Song", artist: "Artist", src: "assets/audio/2010.mp3" }]
};
```
If a year has no custom entry, the shared sample content is displayed.

**Note:** The initial photo examples use remote Unsplash image URLs. Replace them with your own authorized images. Use video/audio files you have permission to publish. The website uses Google Fonts when an internet connection is available; fallback fonts are included.
