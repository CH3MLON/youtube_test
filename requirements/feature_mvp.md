Best MVP core
1. Authentication
Sign up
Login
Logout
Protected routes
2. User profile
Basic profile
Avatar
Username
3. Channel system
Create channel
Edit channel
View channel page
Subscribe / unsubscribe
4. Video upload
Upload video
Upload thumbnail
Title
Description
Visibility: public / private / unlisted
5. Video storage and playback
Store uploaded videos
Serve video properly
Watch page with player
Basic controls: play, pause, seek, volume, fullscreen
6. Homepage
Show uploaded videos in card layout
Recent / popular videos
Sidebar categories
7. Search
Search by title
Search by channel
Search results page
8. Video interactions
Like / unlike video
View count
Basic share link
9. Comments
Add comment
Edit own comment
Delete own comment
View comments
10. Subscriptions
Subscribe to channel
Subscription feed showing latest videos
11. Playlists
Create playlist
Add video to playlist
Remove video from playlist
View playlist page
12. Watch history
Save watched videos
History page
13. Creator dashboard
View own uploaded videos
Edit video details
Delete video
See basic stats:
views
likes
comments
Core backend implementation

These are the actual implementation pillars your model should generate.

Backend modules
Auth module
User module
Channel module
Video module
Comment module
Playlist module
Subscription module
History module
Database tables
users
channels
videos
comments
subscriptions
playlists
playlist_videos
likes
watch_history
APIs
auth APIs
channel APIs
video APIs
comment APIs
playlist APIs
subscription APIs
history APIs
search API
Core frontend pages
Home page
Login / Register page
Channel page
Upload page
Watch page
Search results page
Playlist page
History page
Creator dashboard
Core UI components
Navbar
Sidebar
Video card
Video player
Comment section
Playlist modal
Channel header
Upload form
Core infrastructure

For MVP, only mention these:

Frontend: React / Next.js
Backend: Node.js + Express or NestJS
Database: PostgreSQL
Storage: S3 / Cloudinary / local storage for prototype
Video processing: FFmpeg
Auth: JWT
Styling: Tailwind CSS
What to remove from the prompt

Do not include these for now:

live streaming
shorts
notifications
advanced recommendation engine
admin moderation panel
captions
email system
push notifications
monetization
copyright detection
advanced analytics
real-time chat
multi-role complexity beyond basic auth

These make the prompt bloated.