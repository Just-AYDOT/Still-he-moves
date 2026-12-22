// One Unsplash photo per daily verse (picked 2026-12-22, approved by the team), in the same order as lib/dailyList.ts.
// Unsplash rules: hotlink their image URLs, credit the photographer and Unsplash with links,
// and ping download_location when a photo is used (lib/versePhotos.ts > pingUnsplash, run by the daily cron).
export type VersePhoto = { ref: string; title: string; src: string; by: string; profile: string; page: string; dl: string; fx: number; fy: number };

export const VERSE_PHOTOS: VersePhoto[] = [
 {
  "ref": "Hebrews 13:8",
  "title": "Wave at sunset",
  "src": "https://images.unsplash.com/photo-1604580825209-43c3e2f92652?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8c2VhJTIwcGFydGVkJTIwd2F2ZXMlMjBzdW5saWdodHxlbnwxfHx8fDE3OTc5NzQxNDV8MA&ixlib=rb-4.1.0",
  "by": "Polina Kuzovkova",
  "profile": "https://unsplash.com/@p_kuzovkova",
  "page": "https://unsplash.com/photos/ocean-waves-crashing-on-shore-during-daytime-0-FBo3a8ytU",
  "dl": "https://api.unsplash.com/photos/0-FBo3a8ytU/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8c2VhJTIwcGFydGVkJTIwd2F2ZXMlMjBzdW5saWdodHxlbnwxfHx8fDE3OTc5NzQxNDV8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 46:10",
  "title": "Still lake at morning",
  "src": "https://images.unsplash.com/photo-1557316655-8715fdecd2d1?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8Y2FsbSUyMGxha2UlMjBtb3JuaW5nJTIwbWlzdHxlbnwxfHx8fDE3OTc5NzQxNDV8MA&ixlib=rb-4.1.0",
  "by": "Neil Thomas",
  "profile": "https://unsplash.com/@neilthomas",
  "page": "https://unsplash.com/photos/mountain-near-body-of-water-during-daytime-dGyshquBzOc",
  "dl": "https://api.unsplash.com/photos/dGyshquBzOc/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8Y2FsbSUyMGxha2UlMjBtb3JuaW5nJTIwbWlzdHxlbnwxfHx8fDE3OTc5NzQxNDV8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Genesis 1:2",
  "title": "Light on the water",
  "src": "https://images.unsplash.com/photo-1604347749092-45aa9f9bf950?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8c3VubGlnaHQlMjBvbiUyMG9jZWFuJTIwd2F0ZXIlMjBzdXJmYWNlfGVufDF8fHx8MTc5Nzk3NDE0NXww&ixlib=rb-4.1.0",
  "by": "Tim Marshall",
  "profile": "https://unsplash.com/@timmarshall",
  "page": "https://unsplash.com/photos/body-of-water-during-sunset-aWz_00iZVFw",
  "dl": "https://api.unsplash.com/photos/aWz_00iZVFw/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8c3VubGlnaHQlMjBvbiUyMG9jZWFuJTIwd2F0ZXIlMjBzdXJmYWNlfGVufDF8fHx8MTc5Nzk3NDE0NXww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Lamentations 3:22-23",
  "title": "Sunrise over fields",
  "src": "https://images.unsplash.com/photo-1665756868729-a39725b62c47?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8c3VucmlzZSUyMG92ZXIlMjBmaWVsZHN8ZW58MXx8fHwxNzk3OTc0MTQ1fDA&ixlib=rb-4.1.0",
  "by": "Antonio Lapa",
  "profile": "https://unsplash.com/@tomlapa",
  "page": "https://unsplash.com/photos/a-landscape-with-trees-and-grass-dlaiE5PkZ3o",
  "dl": "https://api.unsplash.com/photos/dlaiE5PkZ3o/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8c3VucmlzZSUyMG92ZXIlMjBmaWVsZHN8ZW58MXx8fHwxNzk3OTc0MTQ1fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Isaiah 43:19",
  "title": "River through white sand",
  "src": "https://images.unsplash.com/photo-1528384171234-5a844dfc0fd7?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8cml2ZXIlMjB0aHJvdWdoJTIwZGVzZXJ0fGVufDF8fHx8MTc5Nzk3NDE0NXww&ixlib=rb-4.1.0",
  "by": "gabriel xu",
  "profile": "https://unsplash.com/@gabrielxu",
  "page": "https://unsplash.com/photos/body-of-water-between-sand-under-cloudy-sky-U5_Ssu4XzaI",
  "dl": "https://api.unsplash.com/photos/U5_Ssu4XzaI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8cml2ZXIlMjB0aHJvdWdoJTIwZGVzZXJ0fGVufDF8fHx8MTc5Nzk3NDE0NXww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 34:4",
  "title": "Praying hands on a Bible",
  "src": "https://images.unsplash.com/photo-1607098263775-e2cc11657839?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8NXx8cHJheWluZyUyMGhhbmRzJTIwYmlibGV8ZW58MXx8fHwxNzk3OTc0MTQ2fDA&ixlib=rb-4.1.0",
  "by": "Jametlene Reskp",
  "profile": "https://unsplash.com/@reskp",
  "page": "https://unsplash.com/photos/person-holding-book-on-brown-wooden-table-YUVZOGlHfdk",
  "dl": "https://api.unsplash.com/photos/YUVZOGlHfdk/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8NXx8cHJheWluZyUyMGhhbmRzJTIwYmlibGV8ZW58MXx8fHwxNzk3OTc0MTQ2fDA",
  "fx": 0.42,
  "fy": 0.4
 },
 {
  "ref": "Philippians 4:19",
  "title": "Bread shared by hand",
  "src": "https://images.unsplash.com/photo-1515084356819-83801a5f0a7a?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8aGFuZHMlMjBzaGFyaW5nJTIwYnJlYWR8ZW58MXx8fHwxNzk3OTc0MTQ1fDA&ixlib=rb-4.1.0",
  "by": "Subhayan Das",
  "profile": "https://unsplash.com/@subydas",
  "page": "https://unsplash.com/photos/person-holding-bread-on-bowl-at-daytime-GPoJezGXMp4",
  "dl": "https://api.unsplash.com/photos/GPoJezGXMp4/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8aGFuZHMlMjBzaGFyaW5nJTIwYnJlYWR8ZW58MXx8fHwxNzk3OTc0MTQ1fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Exodus 14:14",
  "title": "Light breaking over the sea",
  "src": "https://images.unsplash.com/photo-1765568418337-6c235e8d1383?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8c3VubGlnaHQlMjBicmVha2luZyUyMHRocm91Z2glMjBjbG91ZHMlMjBzZWF8ZW58MXx8fHwxNzk3OTc0MTQ1fDA&ixlib=rb-4.1.0",
  "by": "Stefan Szankowski",
  "profile": "https://unsplash.com/@3scph",
  "page": "https://unsplash.com/photos/sunlight-streams-through-clouds-over-the-ocean-YEwhTVW-lG0",
  "dl": "https://api.unsplash.com/photos/YEwhTVW-lG0/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8c3VubGlnaHQlMjBicmVha2luZyUyMHRocm91Z2glMjBjbG91ZHMlMjBzZWF8ZW58MXx8fHwxNzk3OTc0MTQ1fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 107:2",
  "title": "Friends facing the sunrise",
  "src": "https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMGh1Z2dpbmclMjBvdXRkb29yc3xlbnwxfHx8fDE3OTc5NzQxODZ8MA&ixlib=rb-4.1.0",
  "by": "Helena Lopes",
  "profile": "https://unsplash.com/@helenalopesph",
  "page": "https://unsplash.com/photos/four-person-hands-wrap-around-shoulders-while-looking-at-sunset-PGnqT0rXWLs",
  "dl": "https://api.unsplash.com/photos/PGnqT0rXWLs/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMGh1Z2dpbmclMjBvdXRkb29yc3xlbnwxfHx8fDE3OTc5NzQxODZ8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Revelation 12:11",
  "title": "Hand on an open Bible",
  "src": "https://images.unsplash.com/photo-1669092160303-1e79fdff702d?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8aGFuZHMlMjBob2xkaW5nJTIwb3BlbiUyMGJpYmxlJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzk3OTc0MTg2fDA&ixlib=rb-4.1.0",
  "by": "Emmanuel Phaeton",
  "profile": "https://unsplash.com/@emmanuelphaeton",
  "page": "https://unsplash.com/photos/a-couple-of-hands-holding-a-book-ya7-cLO2F0Q",
  "dl": "https://api.unsplash.com/photos/ya7-cLO2F0Q/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8aGFuZHMlMjBob2xkaW5nJTIwb3BlbiUyMGJpYmxlJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzk3OTc0MTg2fDA",
  "fx": 0.3,
  "fy": 0.4
 },
 {
  "ref": "Isaiah 40:31",
  "title": "Eagle in flight",
  "src": "https://images.unsplash.com/photo-1697710029729-6ba505e3b262?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8ZWFnbGUlMjBmbHlpbmclMjBza3l8ZW58MXx8fHwxNzk3OTc0MTQ2fDA&ixlib=rb-4.1.0",
  "by": "Sarmat Batagov",
  "profile": "https://unsplash.com/@batag_",
  "page": "https://unsplash.com/photos/a-large-bird-flying-through-a-blue-sky-oRBO3PAhhwE",
  "dl": "https://api.unsplash.com/photos/oRBO3PAhhwE/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8ZWFnbGUlMjBmbHlpbmclMjBza3l8ZW58MXx8fHwxNzk3OTc0MTQ2fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 30:5",
  "title": "Morning through the window",
  "src": "https://images.unsplash.com/photo-1682423469417-146f20a0f2fb?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8bW9ybmluZyUyMGxpZ2h0JTIwdGhyb3VnaCUyMHdpbmRvdyUyMGN1cnRhaW5zfGVufDF8fHx8MTc5Nzk3NDE0Nnww&ixlib=rb-4.1.0",
  "by": "Kartabya Aryal",
  "profile": "https://unsplash.com/@kartabya",
  "page": "https://unsplash.com/photos/a-bowl-of-fruit-on-a-table-in-front-of-a-window-OhvW8xr6LKI",
  "dl": "https://api.unsplash.com/photos/OhvW8xr6LKI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8bW9ybmluZyUyMGxpZ2h0JTIwdGhyb3VnaCUyMHdpbmRvdyUyMGN1cnRhaW5zfGVufDF8fHx8MTc5Nzk3NDE0Nnww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Jeremiah 32:27",
  "title": "Mountain peak at first light",
  "src": "https://images.unsplash.com/photo-1547093349-65cdba98369a?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8bW91bnRhaW4lMjBzdW5yaXNlJTIwYnJpZ2h0fGVufDF8fHx8MTc5Nzk3NDE0Nnww&ixlib=rb-4.1.0",
  "by": "Jerry Zhang",
  "profile": "https://unsplash.com/@z734923105",
  "page": "https://unsplash.com/photos/brown-mountains-under-white-sky-hkhCV41gOpA",
  "dl": "https://api.unsplash.com/photos/hkhCV41gOpA/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8bW91bnRhaW4lMjBzdW5yaXNlJTIwYnJpZ2h0fGVufDF8fHx8MTc5Nzk3NDE0Nnww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Mark 11:24",
  "title": "Folded hands over a Bible",
  "src": "https://images.unsplash.com/photo-1729714625765-6ad07c70038e?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8cHJheWluZyUyMGhhbmRzJTIwYmlibGV8ZW58MXx8fHwxNzk3OTc0MTQ2fDA&ixlib=rb-4.1.0",
  "by": "Dallas Penner",
  "profile": "https://unsplash.com/@dallaspenner",
  "page": "https://unsplash.com/photos/a-person-sitting-at-a-table-with-their-hands-folded-over-a-book-NsQZkWRUwcs",
  "dl": "https://api.unsplash.com/photos/NsQZkWRUwcs/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8cHJheWluZyUyMGhhbmRzJTIwYmlibGV8ZW58MXx8fHwxNzk3OTc0MTQ2fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 121:1-2",
  "title": "Green hills",
  "src": "https://images.unsplash.com/photo-1678070803622-226b432921d5?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBoaWxscyUyMHN1bmxpZ2h0fGVufDF8fHx8MTc5Nzk3NDE0Nnww&ixlib=rb-4.1.0",
  "by": "Spencer DeMera",
  "profile": "https://unsplash.com/@spencer_demera",
  "page": "https://unsplash.com/photos/a-grassy-hill-with-a-blue-sky-in-the-background-K-hzIFI9KM0",
  "dl": "https://api.unsplash.com/photos/K-hzIFI9KM0/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8Z3JlZW4lMjBoaWxscyUyMHN1bmxpZ2h0fGVufDF8fHx8MTc5Nzk3NDE0Nnww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Romans 8:28",
  "title": "Sunlight on a path",
  "src": "https://images.unsplash.com/photo-1717352716694-1c332c72b8e0?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8NXx8cGF0aCUyMHRocm91Z2glMjBmb3Jlc3QlMjBzdW5saWdodHxlbnwxfHx8fDE3OTc5NzQxNDZ8MA&ixlib=rb-4.1.0",
  "by": "Artem Stoliar",
  "profile": "https://unsplash.com/@tioma_st",
  "page": "https://unsplash.com/photos/the-sun-is-shining-through-the-trees-in-the-park-CqW2MZeflAI",
  "dl": "https://api.unsplash.com/photos/CqW2MZeflAI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8NXx8cGF0aCUyMHRocm91Z2glMjBmb3Jlc3QlMjBzdW5saWdodHxlbnwxfHx8fDE3OTc5NzQxNDZ8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Matthew 11:28",
  "title": "Bible and a warm mug",
  "src": "https://images.unsplash.com/photo-1641516700730-99a54e7091a0?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8N3x8aGFuZHdyaXR0ZW4lMjBqb3VybmFsJTIwYmlibGUlMjBjb2ZmZWUlMjBtb3JuaW5nfGVufDF8fHx8MTc5Nzk3NDE4Nnww&ixlib=rb-4.1.0",
  "by": "Sixteen Miles Out",
  "profile": "https://unsplash.com/@sixteenmilesout",
  "page": "https://unsplash.com/photos/a-book-and-a-cup-of-coffee-on-a-table-Iz6x7yHMkQA",
  "dl": "https://api.unsplash.com/photos/Iz6x7yHMkQA/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8N3x8aGFuZHdyaXR0ZW4lMjBqb3VybmFsJTIwYmlibGUlMjBjb2ZmZWUlMjBtb3JuaW5nfGVufDF8fHx8MTc5Nzk3NDE4Nnww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 66:16",
  "title": "Hand raised in worship",
  "src": "https://images.unsplash.com/photo-1498192467103-290f567eb3a3?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MTF8fGFmcmljYW4lMjBjaHVyY2glMjB3b3JzaGlwJTIwaGFuZHMlMjByYWlzZWR8ZW58MXx8fHwxNzk3OTc0MTQ1fDA&ixlib=rb-4.1.0",
  "by": "Marcos Luiz Photograph",
  "profile": "https://unsplash.com/@marcosjluiz",
  "page": "https://unsplash.com/photos/person-raising-hand-R6xx6fnvPT8",
  "dl": "https://api.unsplash.com/photos/R6xx6fnvPT8/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MTF8fGFmcmljYW4lMjBjaHVyY2glMjB3b3JzaGlwJTIwaGFuZHMlMjByYWlzZWR8ZW58MXx8fHwxNzk3OTc0MTQ1fDA",
  "fx": 0.85,
  "fy": 0.4
 },
 {
  "ref": "James 5:16",
  "title": "Men praying together",
  "src": "https://images.unsplash.com/photo-1729089049887-389a46c99546?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8Z3JvdXAlMjBwcmF5aW5nJTIwdG9nZXRoZXIlMjBoYW5kc3xlbnwxfHx8fDE3OTc5NzQxNDd8MA&ixlib=rb-4.1.0",
  "by": "Ziph",
  "profile": "https://unsplash.com/@sheen_xcllnt",
  "page": "https://unsplash.com/photos/a-group-of-people-sitting-around-each-other-wLfC2d3W8iI",
  "dl": "https://api.unsplash.com/photos/wLfC2d3W8iI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8Z3JvdXAlMjBwcmF5aW5nJTIwdG9nZXRoZXIlMjBoYW5kc3xlbnwxfHx8fDE3OTc5NzQxNDd8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Isaiah 41:10",
  "title": "Father and child walking",
  "src": "https://images.unsplash.com/photo-1531018477687-10fc53351755?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8ZmF0aGVyJTIwYW5kJTIwY2hpbGQlMjB3YWxraW5nJTIwaG9sZGluZyUyMGhhbmRzJTIwYmVoaW5kfGVufDF8fHx8MTc5Nzk3NDE4NXww&ixlib=rb-4.1.0",
  "by": "Jed Owen",
  "profile": "https://unsplash.com/@jediahowen",
  "page": "https://unsplash.com/photos/man-in-gray-polo-shirt-and-gray-pants-holding-child-in-blue-shirt-dKXVO9EOPT8",
  "dl": "https://api.unsplash.com/photos/dKXVO9EOPT8/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8ZmF0aGVyJTIwYW5kJTIwY2hpbGQlMjB3YWxraW5nJTIwaG9sZGluZyUyMGhhbmRzJTIwYmVoaW5kfGVufDF8fHx8MTc5Nzk3NDE4NXww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 40:1-2",
  "title": "Standing on the rock",
  "src": "https://images.unsplash.com/photo-1729045143090-2442c98a1d40?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8cGVyc29uJTIwc3RhbmRpbmclMjBvbiUyMHJvY2slMjBtb3VudGFpbiUyMGJhY2t8ZW58MXx8fHwxNzk3OTc0MTQ3fDA&ixlib=rb-4.1.0",
  "by": "Heber Davis",
  "profile": "https://unsplash.com/@heberdavisphotography",
  "page": "https://unsplash.com/photos/a-man-standing-on-top-of-a-rocky-mountain-a9ZM_hSTtf0",
  "dl": "https://api.unsplash.com/photos/a9ZM_hSTtf0/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8cGVyc29uJTIwc3RhbmRpbmclMjBvbiUyMHJvY2slMjBtb3VudGFpbiUyMGJhY2t8ZW58MXx8fHwxNzk3OTc0MTQ3fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Luke 1:37",
  "title": "Holding a baby’s hand",
  "src": "https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8bmV3Ym9ybiUyMGhhbmQlMjBob2xkaW5nJTIwZmluZ2VyfGVufDF8fHx8MTc5Nzk3NDE4Nnww&ixlib=rb-4.1.0",
  "by": "Aditya Romansa",
  "profile": "https://unsplash.com/@adroman",
  "page": "https://unsplash.com/photos/person-holding-babys-index-finger-5zp0jym2w9M",
  "dl": "https://api.unsplash.com/photos/5zp0jym2w9M/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8bmV3Ym9ybiUyMGhhbmQlMjBob2xkaW5nJTIwZmluZ2VyfGVufDF8fHx8MTc5Nzk3NDE4Nnww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 23:1",
  "title": "Shepherd with the flock",
  "src": "https://images.unsplash.com/photo-1762980967461-4016af0793bc?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8N3x8c2hlcGhlcmQlMjBzaGVlcCUyMGdyZWVuJTIwcGFzdHVyZXxlbnwxfHx8fDE3OTc5NzQxNDd8MA&ixlib=rb-4.1.0",
  "by": "Luke Yang",
  "profile": "https://unsplash.com/@lukeyyq",
  "page": "https://unsplash.com/photos/shepherd-with-flock-of-sheep-grazing-on-grassy-hill-a4vhVNzq1DE",
  "dl": "https://api.unsplash.com/photos/a4vhVNzq1DE/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8N3x8c2hlcGhlcmQlMjBzaGVlcCUyMGdyZWVuJTIwcGFzdHVyZXxlbnwxfHx8fDE3OTc5NzQxNDd8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Habakkuk 2:3",
  "title": "New leaf in the sun",
  "src": "https://images.unsplash.com/photo-1587090311790-61e3ae82ac17?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c2VlZGxpbmclMjBncm93aW5nJTIwc3VubGlnaHR8ZW58MXx8fHwxNzk3OTc0MTQ3fDA&ixlib=rb-4.1.0",
  "by": "Adi Purba",
  "profile": "https://unsplash.com/@adi05",
  "page": "https://unsplash.com/photos/green-leaf-under-blue-sky-during-daytime-nEQZ3HvdEcQ",
  "dl": "https://api.unsplash.com/photos/nEQZ3HvdEcQ/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c2VlZGxpbmclMjBncm93aW5nJTIwc3VubGlnaHR8ZW58MXx8fHwxNzk3OTc0MTQ3fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "John 11:40",
  "title": "Light at the mouth of a cave",
  "src": "https://images.unsplash.com/photo-1759317838049-07c927ee459e?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8bGlnaHQlMjBmcm9tJTIwY2F2ZSUyMGVudHJhbmNlfGVufDF8fHx8MTc5Nzk3NDE0N3ww&ixlib=rb-4.1.0",
  "by": "Alex Beauchamp",
  "profile": "https://unsplash.com/@alexisnthere_",
  "page": "https://unsplash.com/photos/bright-light-shines-from-a-cave-opening-9p-v0buCaVA",
  "dl": "https://api.unsplash.com/photos/9p-v0buCaVA/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8bGlnaHQlMjBmcm9tJTIwY2F2ZSUyMGVudHJhbmNlfGVufDF8fHx8MTc5Nzk3NDE0N3ww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 126:3",
  "title": "Wildflowers in the sun",
  "src": "https://images.unsplash.com/photo-1690215230221-25d75d0cd6c4?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8d2lsZGZsb3dlcnMlMjBtZWFkb3clMjBzdW5zaGluZXxlbnwxfHx8fDE3OTc5NzQxNDd8MA&ixlib=rb-4.1.0",
  "by": "Anna",
  "profile": "https://unsplash.com/@annaxphiline",
  "page": "https://unsplash.com/photos/a-field-of-wildflowers-and-daisies-under-a-blue-sky-AC8LYu-6gKE",
  "dl": "https://api.unsplash.com/photos/AC8LYu-6gKE/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OHx8d2lsZGZsb3dlcnMlMjBtZWFkb3clMjBzdW5zaGluZXxlbnwxfHx8fDE3OTc5NzQxNDd8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "1 Samuel 7:12",
  "title": "Raised stones by a river",
  "src": "https://images.unsplash.com/photo-1781939340029-53eacccf08a2?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8NXx8c3RhY2tlZCUyMHN0b25lcyUyMHJpdmVyfGVufDF8fHx8MTc5Nzk3NDE0N3ww&ixlib=rb-4.1.0",
  "by": "wang binghua",
  "profile": "https://unsplash.com/@wangbinghua",
  "page": "https://unsplash.com/photos/two-balanced-rock-stacks-on-a-riverbank-with-mountains-VWOFCjnDnxw",
  "dl": "https://api.unsplash.com/photos/VWOFCjnDnxw/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8NXx8c3RhY2tlZCUyMHN0b25lcyUyMHJpdmVyfGVufDF8fHx8MTc5Nzk3NDE0N3ww",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "2 Corinthians 12:9",
  "title": "Hands holding on",
  "src": "https://images.unsplash.com/photo-1590318719522-77b87d63d268?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8aG9sZGluZyUyMGhhbmRzJTIwY29tZm9ydHxlbnwxfHx8fDE3OTc5NzQxNDd8MA&ixlib=rb-4.1.0",
  "by": "Ruthson Zimmerman",
  "profile": "https://unsplash.com/@ruthson_zimmerman",
  "page": "https://unsplash.com/photos/persons-hand-on-white-surface-gdsV6uOPB1U",
  "dl": "https://api.unsplash.com/photos/gdsV6uOPB1U/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Nnx8aG9sZGluZyUyMGhhbmRzJTIwY29tZm9ydHxlbnwxfHx8fDE3OTc5NzQxNDd8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Psalm 103:2-3",
  "title": "Reading the Bible",
  "src": "https://images.unsplash.com/photo-1658198457201-4a7f87f8a64e?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8aGFuZHMlMjBob2xkaW5nJTIwb3BlbiUyMGJpYmxlJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzk3OTc0MTg2fDA&ixlib=rb-4.1.0",
  "by": "Emmanuel Phaeton",
  "profile": "https://unsplash.com/@emmanuelphaeton",
  "page": "https://unsplash.com/photos/a-person-holding-a-book-jm3jqn02roI",
  "dl": "https://api.unsplash.com/photos/jm3jqn02roI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8OXx8aGFuZHMlMjBob2xkaW5nJTIwb3BlbiUyMGJpYmxlJTIwb3V0ZG9vcnN8ZW58MXx8fHwxNzk3OTc0MTg2fDA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Ephesians 3:20",
  "title": "Wide savannah at golden hour",
  "src": "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8YWZyaWNhJTIwbGFuZHNjYXBlJTIwc3VucmlzZXxlbnwxfHx8fDE3OTc5NzQxNDd8MA&ixlib=rb-4.1.0",
  "by": "Damian Patkowski",
  "profile": "https://unsplash.com/@damianpatkowski",
  "page": "https://unsplash.com/photos/tree-between-green-land-during-golden-hour-T-LfvX-7IVg",
  "dl": "https://api.unsplash.com/photos/T-LfvX-7IVg/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8YWZyaWNhJTIwbGFuZHNjYXBlJTIwc3VucmlzZXxlbnwxfHx8fDE3OTc5NzQxNDd8MA",
  "fx": 0.5,
  "fy": 0.4
 },
 {
  "ref": "Numbers 23:19",
  "title": "Rainbow after rain",
  "src": "https://images.unsplash.com/photo-1758389105989-ce78441975fd?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8cmFpbmJvdyUyMG92ZXIlMjBncmVlbiUyMGZpZWxkfGVufDF8fHx8MTc5Nzk3NDIyMHww&ixlib=rb-4.1.0",
  "by": "Dieter Rohmann",
  "profile": "https://unsplash.com/@dieterrohmann",
  "page": "https://unsplash.com/photos/a-vibrant-rainbow-arches-over-a-green-landscape-Ht9I_N1xmnY",
  "dl": "https://api.unsplash.com/photos/Ht9I_N1xmnY/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8cmFpbmJvdyUyMG92ZXIlMjBncmVlbiUyMGZpZWxkfGVufDF8fHx8MTc5Nzk3NDIyMHww",
  "fx": 0.42,
  "fy": 0.4
 },
 {
  "ref": "Psalm 118:23",
  "title": "Cross at sunrise",
  "src": "https://images.unsplash.com/photo-1592818868295-f527dbac420d?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8d29vZGVuJTIwY3Jvc3MlMjBoaWxsJTIwZGF5bGlnaHR8ZW58MXx8fHwxNzk3OTc0MTg2fDA&ixlib=rb-4.1.0",
  "by": "Yannick Pulver",
  "profile": "https://unsplash.com/@yanu",
  "page": "https://unsplash.com/photos/brown-cross-on-brown-rock-during-daytime-FAU2NI1Uixg",
  "dl": "https://api.unsplash.com/photos/FAU2NI1Uixg/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8d29vZGVuJTIwY3Jvc3MlMjBoaWxsJTIwZGF5bGlnaHR8ZW58MXx8fHwxNzk3OTc0MTg2fDA",
  "fx": 0.5,
  "fy": 0.4
 }
];

/** A second photo per day for the "word for today" card, matched to that reflection's words (picked 2026-12-22). */
export const WORD_PHOTOS: VersePhoto[] = [
 {
  "ref": "Hebrews 13:8",
  "title": "Long hallway with sunlight creating shadows",
  "src": "https://images.unsplash.com/photo-1779062553594-7c84878a9266?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8aG9zcGl0YWwlMjBjb3JyaWRvciUyMGxpZ2h0fGVufDF8fHx8MTc5Nzk3NTI4OXww&ixlib=rb-4.1.0",
  "by": "chris wang",
  "profile": "https://unsplash.com/@chriswtr",
  "page": "https://unsplash.com/photos/long-hallway-with-sunlight-creating-shadows-_f7aNucnTuU",
  "dl": "https://api.unsplash.com/photos/_f7aNucnTuU/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8aG9zcGl0YWwlMjBjb3JyaWRvciUyMGxpZ2h0fGVufDF8fHx8MTc5Nzk3NTI4OXww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 46:10",
  "title": "A lake surrounded by tall grass and trees",
  "src": "https://images.unsplash.com/photo-1720404202869-51c6211b7215?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8Y2FsbSUyMHN0aWxsJTIwcG9uZCUyMG1vcm5pbmd8ZW58MXx8fHwxNzk3OTc1Mjg5fDA&ixlib=rb-4.1.0",
  "by": "Nikolay Loubet",
  "profile": "https://unsplash.com/@k0lyosik",
  "page": "https://unsplash.com/photos/a-lake-surrounded-by-tall-grass-and-trees-0nziP3KrwhI",
  "dl": "https://api.unsplash.com/photos/0nziP3KrwhI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8Y2FsbSUyMHN0aWxsJTIwcG9uZCUyMG1vcm5pbmd8ZW58MXx8fHwxNzk3OTc1Mjg5fDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Genesis 1:2",
  "title": "grayscale photo of sea",
  "src": "https://images.unsplash.com/photo-1506967534058-2dc0162a83d6?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8bGlnaHQlMjBvdmVyJTIwZGFyayUyMHdhdGVyfGVufDF8fHx8MTc5Nzk3NTI5MHww&ixlib=rb-4.1.0",
  "by": "Ryan Parker",
  "profile": "https://unsplash.com/@dryanparker",
  "page": "https://unsplash.com/photos/grayscale-photo-of-sea-Gv8goiZTxK0",
  "dl": "https://api.unsplash.com/photos/Gv8goiZTxK0/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8bGlnaHQlMjBvdmVyJTIwZGFyayUyMHdhdGVyfGVufDF8fHx8MTc5Nzk3NTI5MHww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Lamentations 3:22-23",
  "title": "A steaming white mug on a wooden table in front of a sunlit ",
  "src": "https://images.unsplash.com/photo-1662038271111-5b1c0b4157e8?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8bW9ybmluZyUyMGNvZmZlZSUyMHdpbmRvdyUyMHN1bnJpc2V8ZW58MXx8fHwxNzk3OTc1MjkxfDA&ixlib=rb-4.1.0",
  "by": "Aimee Giles",
  "profile": "https://unsplash.com/@aim52",
  "page": "https://unsplash.com/photos/steaming-mug-on-wooden-table-u1QfqxhsrXQ",
  "dl": "https://api.unsplash.com/photos/u1QfqxhsrXQ/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8bW9ybmluZyUyMGNvZmZlZSUyMHdpbmRvdyUyMHN1bnJpc2V8ZW58MXx8fHwxNzk3OTc1MjkxfDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Isaiah 43:19",
  "title": "A young green seedling growing from dark soil",
  "src": "https://images.unsplash.com/photo-1767457108672-79c6dd48a165?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Z3JlZW4lMjBzcHJvdXQlMjBzb2lsfGVufDF8fHx8MTc5Nzk3NTI5MXww&ixlib=rb-4.1.0",
  "by": "Pranav Gavali",
  "profile": "https://unsplash.com/@lensart28",
  "page": "https://unsplash.com/photos/a-young-green-seedling-growing-from-dark-soil-4KnaYSLHnAI",
  "dl": "https://api.unsplash.com/photos/4KnaYSLHnAI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Z3JlZW4lMjBzcHJvdXQlMjBzb2lsfGVufDF8fHx8MTc5Nzk3NTI5MXww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 34:4",
  "title": "thanks! paper and black pen on wood surface",
  "src": "https://images.unsplash.com/photo-1549032305-e816fabf0dd2?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8aGFuZHdyaXR0ZW4lMjBsZXR0ZXIlMjB0aGFuayUyMHlvdXxlbnwxfHx8fDE3OTc5Nzc4NTJ8MA&ixlib=rb-4.1.0",
  "by": "Kelly Sikkema",
  "profile": "https://unsplash.com/@kellysikkema",
  "page": "https://unsplash.com/photos/thanks-paper-and-black-pen-on-wood-surface-fvpgfw3IF1w",
  "dl": "https://api.unsplash.com/photos/fvpgfw3IF1w/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8aGFuZHdyaXR0ZW4lMjBsZXR0ZXIlMjB0aGFuayUyMHlvdXxlbnwxfHx8fDE3OTc5Nzc4NTJ8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Philippians 4:19",
  "title": "carrots and cucumber on brown woven basket",
  "src": "https://images.unsplash.com/photo-1609842947419-ba4f04d5d60f?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8Z3JvY2VyeSUyMG1hcmtldCUyMGJhc2tldHxlbnwxfHx8fDE3OTc5Nzc4NTN8MA&ixlib=rb-4.1.0",
  "by": "Sara Scarpa",
  "profile": "https://unsplash.com/@sarascarpa",
  "page": "https://unsplash.com/photos/carrots-and-cucumber-on-brown-woven-basket-AJFQGDaFP-s",
  "dl": "https://api.unsplash.com/photos/AJFQGDaFP-s/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8Z3JvY2VyeSUyMG1hcmtldCUyMGJhc2tldHxlbnwxfHx8fDE3OTc5Nzc4NTN8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Exodus 14:14",
  "title": "Person stands on pebble beach watching ocean waves at sunset",
  "src": "https://images.unsplash.com/photo-1785155667468-2e84800f0ce0?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Y2FsbSUyMHNlYSUyMHN0YW5kaW5nJTIwc2hvcmV8ZW58MXx8fHwxNzk3OTc3ODUzfDA&ixlib=rb-4.1.0",
  "by": "Paolo Chiabrando",
  "profile": "https://unsplash.com/@chiabra",
  "page": "https://unsplash.com/photos/person-stands-on-pebble-beach-watching-ocean-waves-at-sunset-yPpx5WctEig",
  "dl": "https://api.unsplash.com/photos/yPpx5WctEig/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Y2FsbSUyMHNlYSUyMHN0YW5kaW5nJTIwc2hvcmV8ZW58MXx8fHwxNzk3OTc3ODUzfDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 107:2",
  "title": "two mugs with coffee on table",
  "src": "https://images.unsplash.com/photo-1542338332-76971ae8c292?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8cGVvcGxlJTIwdGFsa2luZyUyMGNhZmUlMjBoYW5kc3xlbnwxfHx8fDE3OTc5Nzc4NTR8MA&ixlib=rb-4.1.0",
  "by": "Priscilla Du Preez 🇨🇦",
  "profile": "https://unsplash.com/@priscilladupreez",
  "page": "https://unsplash.com/photos/two-mugs-with-coffee-on-table-g86airJZ4Gs",
  "dl": "https://api.unsplash.com/photos/g86airJZ4Gs/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8cGVvcGxlJTIwdGFsa2luZyUyMGNhZmUlMjBoYW5kc3xlbnwxfHx8fDE3OTc5Nzc4NTR8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Revelation 12:11",
  "title": "A path made out of rocks in the water",
  "src": "https://images.unsplash.com/photo-1722232934077-9c188cefef16?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjBwYXRoJTIwc3RlcHBpbmclMjBzdG9uZXN8ZW58MXx8fHwxNzk3OTc3ODU0fDA&ixlib=rb-4.1.0",
  "by": "Arthur Tseng",
  "profile": "https://unsplash.com/@arthur3607",
  "page": "https://unsplash.com/photos/a-path-made-out-of-rocks-in-the-water-7bTHJCwqxT8",
  "dl": "https://api.unsplash.com/photos/7bTHJCwqxT8/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjBwYXRoJTIwc3RlcHBpbmclMjBzdG9uZXN8ZW58MXx8fHwxNzk3OTc3ODU0fDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Isaiah 40:31",
  "title": "brown wooden bench",
  "src": "https://images.unsplash.com/photo-1573491437515-feb846ba0e5b?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8YmVuY2glMjByZXN0aW5nJTIwdGlyZWQlMjBwYXJrfGVufDF8fHx8MTc5Nzk3Nzg1NXww&ixlib=rb-4.1.0",
  "by": "Metin Ozer",
  "profile": "https://unsplash.com/@metinozer",
  "page": "https://unsplash.com/photos/brown-wooden-bench-wmRk2KflPgE",
  "dl": "https://api.unsplash.com/photos/wmRk2KflPgE/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8YmVuY2glMjByZXN0aW5nJTIwdGlyZWQlMjBwYXJrfGVufDF8fHx8MTc5Nzk3Nzg1NXww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 30:5",
  "title": "aerial view of city during night time",
  "src": "https://images.unsplash.com/photo-1458869612855-bb6009d50368?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8ZGF3biUyMGZpcnN0JTIwbGlnaHQlMjBjaXR5fGVufDF8fHx8MTc5Nzk3Nzg1NXww&ixlib=rb-4.1.0",
  "by": "Martin Fu",
  "profile": "https://unsplash.com/@fuchlomond",
  "page": "https://unsplash.com/photos/aerial-view-of-city-during-night-time-jmJ62_Zq1bo",
  "dl": "https://api.unsplash.com/photos/jmJ62_Zq1bo/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8ZGF3biUyMGZpcnN0JTIwbGlnaHQlMjBjaXR5fGVufDF8fHx8MTc5Nzk3Nzg1NXww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Jeremiah 32:27",
  "title": "a road with a mountain in the background",
  "src": "https://images.unsplash.com/photo-1685502659056-65e26934742e?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8aW1wb3NzaWJsZSUyMG1vdW50YWluJTIwcm9hZHxlbnwxfHx8fDE3OTc5Nzc4NTZ8MA&ixlib=rb-4.1.0",
  "by": "Brice Cooper",
  "profile": "https://unsplash.com/@brice_cooper18",
  "page": "https://unsplash.com/photos/a-road-with-a-mountain-in-the-background-LazyKRVBDrY",
  "dl": "https://api.unsplash.com/photos/LazyKRVBDrY/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8aW1wb3NzaWJsZSUyMG1vdW50YWluJTIwcm9hZHxlbnwxfHx8fDE3OTc5Nzc4NTZ8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Mark 11:24",
  "title": "brown rotary dial telephone in gray painted room",
  "src": "https://images.unsplash.com/photo-1520923642038-b4259acecbd7?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8b2xkJTIwdGVsZXBob25lJTIwY2FsbHxlbnwxfHx8fDE3OTc5Nzc4NTZ8MA&ixlib=rb-4.1.0",
  "by": "Annie Spratt",
  "profile": "https://unsplash.com/@anniespratt",
  "page": "https://unsplash.com/photos/brown-rotary-dial-telephone-in-gray-painted-room-goholCAVTRs",
  "dl": "https://api.unsplash.com/photos/goholCAVTRs/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8b2xkJTIwdGVsZXBob25lJTIwY2FsbHxlbnwxfHx8fDE3OTc5Nzc4NTZ8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 121:1-2",
  "title": "Looking up at the tops of trees in a forest",
  "src": "https://images.unsplash.com/photo-1722452323966-d7eb7d7dd856?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8bG9va2luZyUyMHVwJTIwc2t5JTIwdHJlZXN8ZW58MXx8fHwxNzk3OTc3ODU3fDA&ixlib=rb-4.1.0",
  "by": "Denis Zelenykh",
  "profile": "https://unsplash.com/@zelenykh",
  "page": "https://unsplash.com/photos/looking-up-at-the-tops-of-trees-in-a-forest-SvUN9bgR0Qs",
  "dl": "https://api.unsplash.com/photos/SvUN9bgR0Qs/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8bG9va2luZyUyMHVwJTIwc2t5JTIwdHJlZXN8ZW58MXx8fHwxNzk3OTc3ODU3fDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Romans 8:28",
  "title": "Broken ceramic pieces with floral patterns on concrete",
  "src": "https://images.unsplash.com/photo-1768034673694-9591ca00ad41?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8YnJva2VuJTIwcG90dGVyeSUyMHJlcGFpcmVkfGVufDF8fHx8MTc5Nzk3Nzg1N3ww&ixlib=rb-4.1.0",
  "by": "Marija Zaric",
  "profile": "https://unsplash.com/@simplicity",
  "page": "https://unsplash.com/photos/broken-ceramic-pieces-with-floral-patterns-on-concrete-sPg8paK5lLM",
  "dl": "https://api.unsplash.com/photos/sPg8paK5lLM/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8YnJva2VuJTIwcG90dGVyeSUyMHJlcGFpcmVkfGVufDF8fHx8MTc5Nzk3Nzg1N3ww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Matthew 11:28",
  "title": "A man laying in a hammock with a hat on",
  "src": "https://images.unsplash.com/photo-1729155408920-20029e94e183?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8aGFtbW9jayUyMHJlc3QlMjBhZnRlcm5vb258ZW58MXx8fHwxNzk3OTc3ODU4fDA&ixlib=rb-4.1.0",
  "by": "Florian Siedl",
  "profile": "https://unsplash.com/@szie",
  "page": "https://unsplash.com/photos/a-man-laying-in-a-hammock-with-a-hat-on-dzHf7j-7fes",
  "dl": "https://api.unsplash.com/photos/dzHf7j-7fes/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8aGFtbW9jayUyMHJlc3QlMjBhZnRlcm5vb258ZW58MXx8fHwxNzk3OTc3ODU4fDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 66:16",
  "title": "Two people holding hands on a white table, one wearing a thi",
  "src": "https://images.unsplash.com/photo-1604881991575-dfb1003d8811?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Z2F0aGVyaW5nJTIwZnJpZW5kcyUyMHRhYmxlJTIwaGFuZHN8ZW58MXx8fHwxNzk3OTc3ODU4fDA&ixlib=rb-4.1.0",
  "by": "Priscilla Du Preez 🇨🇦",
  "profile": "https://unsplash.com/@priscilladupreez",
  "page": "https://unsplash.com/photos/people-holding-hands-on-table-Wxhsx3X10OA",
  "dl": "https://api.unsplash.com/photos/Wxhsx3X10OA/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Z2F0aGVyaW5nJTIwZnJpZW5kcyUyMHRhYmxlJTIwaGFuZHN8ZW58MXx8fHwxNzk3OTc3ODU4fDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "James 5:16",
  "title": "Hands are arranged in a flower shape",
  "src": "https://images.unsplash.com/photo-1745936141745-a7556db5ef9c?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8aGFuZHMlMjBqb2luZWQlMjBjaXJjbGV8ZW58MXx8fHwxNzk3OTc3ODU5fDA&ixlib=rb-4.1.0",
  "by": "stephan de MARANTHI",
  "profile": "https://unsplash.com/@maranthi",
  "page": "https://unsplash.com/photos/hands-are-arranged-in-a-flower-shape-0GVqpJozCTQ",
  "dl": "https://api.unsplash.com/photos/0GVqpJozCTQ/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8aGFuZHMlMjBqb2luZWQlMjBjaXJjbGV8ZW58MXx8fHwxNzk3OTc3ODU5fDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Isaiah 41:10",
  "title": "person wearing gold wedding band",
  "src": "https://images.unsplash.com/photo-1584515933487-779824d29309?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8aGFuZCUyMGhvbGRpbmclMjBoYW5kJTIwZWxkZXJseXxlbnwxfHx8fDE3OTc5Nzc4NTl8MA&ixlib=rb-4.1.0",
  "by": "National Cancer Institute",
  "profile": "https://unsplash.com/@nci",
  "page": "https://unsplash.com/photos/person-wearing-gold-wedding-band-BxXgTQEw1M4",
  "dl": "https://api.unsplash.com/photos/BxXgTQEw1M4/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8aGFuZCUyMGhvbGRpbmclMjBoYW5kJTIwZWxkZXJseXxlbnwxfHx8fDE3OTc5Nzc4NTl8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 40:1-2",
  "title": "a light shines through a narrow slot in a canyon",
  "src": "https://images.unsplash.com/photo-1718044628564-155d7607d4e4?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Y2xpbWJpbmclMjBvdXQlMjBjYW55b24lMjBsaWdodHxlbnwxfHx8fDE3OTc5Nzc4NjB8MA&ixlib=rb-4.1.0",
  "by": "Joseph Corl",
  "profile": "https://unsplash.com/@jcorl",
  "page": "https://unsplash.com/photos/a-light-shines-through-a-narrow-slot-in-a-canyon-OUtu8i12Nyo",
  "dl": "https://api.unsplash.com/photos/OUtu8i12Nyo/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Y2xpbWJpbmclMjBvdXQlMjBjYW55b24lMjBsaWdodHxlbnwxfHx8fDE3OTc5Nzc4NjB8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Luke 1:37",
  "title": "silhouette of trees under blue sky",
  "src": "https://images.unsplash.com/photo-1595520519880-a86c48ea536c?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8c3RhcnJ5JTIwbmlnaHQlMjBza3l8ZW58MXx8fHwxNzk3OTc3ODYwfDA&ixlib=rb-4.1.0",
  "by": "Joshua Woroniecki",
  "profile": "https://unsplash.com/@joshuaworoniecki",
  "page": "https://unsplash.com/photos/silhouette-of-trees-under-blue-sky-0289jpHHk0o",
  "dl": "https://api.unsplash.com/photos/0289jpHHk0o/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8c3RhcnJ5JTIwbmlnaHQlMjBza3l8ZW58MXx8fHwxNzk3OTc3ODYwfDA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 23:1",
  "title": "A couple of sheep standing on top of a grass covered field",
  "src": "https://images.unsplash.com/photo-1718948172675-44d5016f3d81?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c2hlZXAlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc5Nzk3Nzg2MXww&ixlib=rb-4.1.0",
  "by": "Mario Amé",
  "profile": "https://unsplash.com/@imperioame",
  "page": "https://unsplash.com/photos/a-couple-of-sheep-standing-on-top-of-a-grass-covered-field-79RiAUSN4YI",
  "dl": "https://api.unsplash.com/photos/79RiAUSN4YI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c2hlZXAlMjBjbG9zZSUyMHVwfGVufDF8fHx8MTc5Nzk3Nzg2MXww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Habakkuk 2:3",
  "title": "clear hour glass",
  "src": "https://images.unsplash.com/photo-1578923931302-7fd9b3495be7?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8aG91cmdsYXNzJTIwc2FuZHxlbnwxfHx8fDE3OTc5Nzc4NjF8MA&ixlib=rb-4.1.0",
  "by": "Alexandar Todov",
  "profile": "https://unsplash.com/@alexandar_todov",
  "page": "https://unsplash.com/photos/clear-hour-glass-AMzC2RVurO4",
  "dl": "https://api.unsplash.com/photos/AMzC2RVurO4/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8aG91cmdsYXNzJTIwc2FuZHxlbnwxfHx8fDE3OTc5Nzc4NjF8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "John 11:40",
  "title": "brown rock formation during daytime",
  "src": "https://images.unsplash.com/photo-1586486942853-511cfe2c6313?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjB0b21iJTIwb3BlbiUyMGxpZ2h0fGVufDF8fHx8MTc5Nzk3Nzg2Mnww&ixlib=rb-4.1.0",
  "by": "Pisit Heng",
  "profile": "https://unsplash.com/@pisitheng",
  "page": "https://unsplash.com/photos/brown-rock-formation-during-daytime-ci1F55HaVWQ",
  "dl": "https://api.unsplash.com/photos/ci1F55HaVWQ/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjB0b21iJTIwb3BlbiUyMGxpZ2h0fGVufDF8fHx8MTc5Nzk3Nzg2Mnww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 126:3",
  "title": "grayscale photo of Eiffel tower on top of white envelope",
  "src": "https://images.unsplash.com/photo-1497942304796-b8bc2cc898f3?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8b2xkJTIwcGhvdG8lMjBhbGJ1bSUyMG1lbW9yaWVzfGVufDF8fHx8MTc5Nzk3Nzg2Mnww&ixlib=rb-4.1.0",
  "by": "Joanna Kosinska",
  "profile": "https://unsplash.com/@joannakosinska",
  "page": "https://unsplash.com/photos/grayscale-photo-of-eiffel-tower-on-top-of-white-envelope-spAkZnUleVw",
  "dl": "https://api.unsplash.com/photos/spAkZnUleVw/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8M3x8b2xkJTIwcGhvdG8lMjBhbGJ1bSUyMG1lbW9yaWVzfGVufDF8fHx8MTc5Nzk3Nzg2Mnww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "1 Samuel 7:12",
  "title": "Stacked stones on a beach with ocean background",
  "src": "https://images.unsplash.com/photo-1764054655220-99548fc12fe3?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjBjYWlybnxlbnwxfHx8fDE3OTc5Nzc4NjJ8MA&ixlib=rb-4.1.0",
  "by": "Chloe",
  "profile": "https://unsplash.com/@chloe_loe",
  "page": "https://unsplash.com/photos/stacked-stones-on-a-beach-with-ocean-background-9OzrJbDYeEQ",
  "dl": "https://api.unsplash.com/photos/9OzrJbDYeEQ/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjBjYWlybnxlbnwxfHx8fDE3OTc5Nzc4NjJ8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "2 Corinthians 12:9",
  "title": "Colorful wildflowers growing through a concrete crack",
  "src": "https://images.unsplash.com/photo-1777220750230-fb75fdf4cfb3?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Y3JhY2tlZCUyMHdhbGwlMjBmbG93ZXIlMjBncm93aW5nfGVufDF8fHx8MTc5Nzk3Nzg2M3ww&ixlib=rb-4.1.0",
  "by": "salEh",
  "profile": "https://unsplash.com/@u_o9",
  "page": "https://unsplash.com/photos/colorful-wildflowers-growing-through-a-concrete-crack-3kzxRbxGkXY",
  "dl": "https://api.unsplash.com/photos/3kzxRbxGkXY/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8Mnx8Y3JhY2tlZCUyMHdhbGwlMjBmbG93ZXIlMjBncm93aW5nfGVufDF8fHx8MTc5Nzk3Nzg2M3ww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 103:2-3",
  "title": "fountain pen on spiral book",
  "src": "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8bm90ZWJvb2slMjBsaXN0JTIwcGVufGVufDF8fHx8MTc5Nzk3Nzg2M3ww&ixlib=rb-4.1.0",
  "by": "Aaron Burden",
  "profile": "https://unsplash.com/@aaronburden",
  "page": "https://unsplash.com/photos/fountain-pen-on-spiral-book-xG8IQMqMITM",
  "dl": "https://api.unsplash.com/photos/xG8IQMqMITM/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8bm90ZWJvb2slMjBsaXN0JTIwcGVufGVufDF8fHx8MTc5Nzk3Nzg2M3ww",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Ephesians 3:20",
  "title": "An open door revealing a bright blue sky with a white sphere",
  "src": "https://images.unsplash.com/photo-1635945416566-6302b54c056b?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8b3BlbiUyMGRvb3IlMjBicmlnaHQlMjBsaWdodHxlbnwxfHx8fDE3OTc5Nzc4NjR8MA&ixlib=rb-4.1.0",
  "by": "Zulian Firmansyah",
  "profile": "https://unsplash.com/@lianfirmansyah",
  "page": "https://unsplash.com/photos/open-door-with-blue-sky-sEUAJeFn5mE",
  "dl": "https://api.unsplash.com/photos/sEUAJeFn5mE/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8b3BlbiUyMGRvb3IlMjBicmlnaHQlMjBsaWdodHxlbnwxfHx8fDE3OTc5Nzc4NjR8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Numbers 23:19",
  "title": "a wax stamp sitting on top of a piece of paper",
  "src": "https://images.unsplash.com/photo-1642069526127-75907e007187?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c2lnbmVkJTIwbGV0dGVyJTIwc2VhbHxlbnwxfHx8fDE3OTc5Nzc4NjR8MA&ixlib=rb-4.1.0",
  "by": "Olha Vilkha 🇺🇦",
  "profile": "https://unsplash.com/@this_misty_garden",
  "page": "https://unsplash.com/photos/a-wax-stamp-sitting-on-top-of-a-piece-of-paper-94veBM1K1UI",
  "dl": "https://api.unsplash.com/photos/94veBM1K1UI/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8c2lnbmVkJTIwbGV0dGVyJTIwc2VhbHxlbnwxfHx8fDE3OTc5Nzc4NjR8MA",
  "fx": 0.5,
  "fy": 0.5
 },
 {
  "ref": "Psalm 118:23",
  "title": "Bright fireworks explode in the night sky",
  "src": "https://images.unsplash.com/photo-1762525476485-a969e1b44b7b?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8ZmlyZXdvcmtzJTIwd29uZGVyJTIwbmlnaHR8ZW58MXx8fHwxNzk3OTc3ODY1fDA&ixlib=rb-4.1.0",
  "by": "Amanda E",
  "profile": "https://unsplash.com/@officiallyamandaaaa",
  "page": "https://unsplash.com/photos/bright-fireworks-explode-in-the-night-sky-ZaaQWeqBUWY",
  "dl": "https://api.unsplash.com/photos/ZaaQWeqBUWY/download?ixid=M3wxMTcxNTc0fDB8MXxzZWFyY2h8MXx8ZmlyZXdvcmtzJTIwd29uZGVyJTIwbmlnaHR8ZW58MXx8fHwxNzk3OTc3ODY1fDA",
  "fx": 0.5,
  "fy": 0.5
 }
];

export const wordPhotoFor = (ref: string): VersePhoto | null => WORD_PHOTOS.find((p) => p.ref === ref) ?? null;

const UTM = "utm_source=still_he_moves&utm_medium=referral";
export const withUtm = (u: string) => `${u}${u.includes("?") ? "&" : "?"}${UTM}`;
export const sized = (p: VersePhoto, w: number) => `${p.src}&w=${w}&q=80&auto=format&fit=crop`;

/** The verse's own photo, so the picture always matches the day's message. */
export const photoFor = (ref: string): VersePhoto | null => VERSE_PHOTOS.find((p) => p.ref === ref) ?? null;

/** For the prayer card: a photo of people praying (praying hands, folded hands, worship, praying together). */
const PRAYER_TITLES = ["Praying hands on a Bible", "Folded hands over a Bible", "Hand raised in worship", "Men praying together"];
export function prayerPhotoFor(ref: string): VersePhoto | null {
  const own = photoFor(ref);
  // Never the verse card's own photo, so nothing repeats within a day.
  const list = VERSE_PHOTOS.filter((p) => PRAYER_TITLES.includes(p.title) && p.ref !== own?.ref);
  if (!list.length) return own;
  const i = Math.max(0, VERSE_PHOTOS.findIndex((p) => p.ref === ref));
  return list[i % list.length];
}

/** Tell Unsplash the photos were used today. Needs UNSPLASH_ACCESS_KEY in the server env; skipped without it. */
export async function pingUnsplash(ref: string) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  const list: { dl: string }[] = [...new Set([photoFor(ref), wordPhotoFor(ref), prayerPhotoFor(ref)].filter((p): p is VersePhoto => !!p))];
  // Sundays: also the testimony, About and Gather photos (lib/photos.ts), which are on show all week.
  if (new Date().getUTCDay() === 0) {
    const { STORY_PHOTOS, ABOUT_PHOTO } = await import("./photos");
    list.push(...Object.values(STORY_PHOTOS).flat(), ABOUT_PHOTO);
  }
  if (!key || !list.length) return { skipped: true };
  const pinged = await Promise.all(list.map((p) => fetch(p.dl, { headers: { Authorization: `Client-ID ${key}` } }).then((r) => r.status).catch(() => 0)));
  return { pinged };
}
