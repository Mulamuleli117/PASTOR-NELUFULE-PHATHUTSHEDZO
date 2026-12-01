JESSE MADIGELE MINISTRIES — MULTI-PAGE WEBSITE

PAGES
- index.html   Home
- about.html   About, pastor biography, ministry story/history and photo areas
- media.html   YouTube videos and Spotify/audio section
- events.html  Events page with All / Upcoming / Past filters
- prayer.html  Prayer request form with anonymous option
- invite.html  Invite the Pastor form and WhatsApp/email contact links
- admin.html   Small admin sign-in page linked from the footer

FILES
- styles.css  Shared responsive styling
- script.js   Shared navigation, media setup, event filters and front-end form previews
- assets/     Pastor portrait

RUN
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run index.html with Live Server (recommended), or open it in a browser.

CUSTOMISE script.js
- youtubeChannel: your YouTube channel URL
- youtubeVideos: array of { title, videoId } objects
- spotifyEmbed: Spotify embed URL (must be an /embed/ URL)
- whatsappNumber: international digits only, e.g. 277...
- contactEmail: ministry email address
- supabaseUrl and supabaseAnonKey: add when ready

IMPORTANT CONTENT NOTES
The ministry history, founding date, milestones, and detailed biography have not been invented.
Replace the clearly marked About page prompts with approved ministry information.
Add more approved ministry photographs to assets and update about.html when available.

SUPABASE
All forms, likes/comments and admin authentication are front-end placeholders.
They do not send or persist information yet. Connect Supabase JS v2, create the required
tables, configure Row Level Security (RLS), and use Supabase Auth before publishing.
Suggested tables: events, prayer_requests, invitations, media_comments, media_likes.
Never expose a Supabase service_role key in browser code. Use only the public anon key.

RESPONSIVE
The shared stylesheet includes mobile, tablet and desktop layouts.
Test at 360px, 390px, 768px, 1024px and 1440px before publishing.


MEDIA PAGE UPDATE
- Videos use YouTube's privacy-enhanced embedded player, so playback stays inside media.html.
- Spotify audio is embedded directly in media.html. Spotify may require sign-in or an eligible account for some playback.
- Add videos in script.js: youtubeVideos: [{title:"Sunday Service", videoId:"YOUR_11_CHARACTER_VIDEO_ID"}]
- Add Spotify audio: spotifyEmbed: "https://open.spotify.com/embed/playlist/YOUR_PLAYLIST_ID"
  Or use spotifyEmbeds: [{title:"Worship", embedUrl:"https://open.spotify.com/embed/playlist/YOUR_PLAYLIST_ID"}]
- Likes and comments currently save in the visitor's browser (localStorage). They are not shared with other visitors/devices.
- To make feedback shared, configure Supabase tables and Row Level Security. Never expose a service_role key.
