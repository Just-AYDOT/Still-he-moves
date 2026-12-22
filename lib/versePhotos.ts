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

const UTM = "utm_source=still_he_moves&utm_medium=referral";
export const withUtm = (u: string) => `${u}${u.includes("?") ? "&" : "?"}${UTM}`;
export const sized = (p: VersePhoto, w: number) => `${p.src}&w=${w}&q=80&auto=format&fit=crop`;

/** The verse's own photo, so the picture always matches the day's message. */
export const photoFor = (ref: string): VersePhoto | null => VERSE_PHOTOS.find((p) => p.ref === ref) ?? null;

/** For the prayer card: a photo of people praying (praying hands, folded hands, worship, praying together). */
const PRAYER_TITLES = ["Praying hands on a Bible", "Folded hands over a Bible", "Hand raised in worship", "Men praying together"];
export function prayerPhotoFor(ref: string): VersePhoto | null {
  const own = photoFor(ref);
  if (own && PRAYER_TITLES.includes(own.title)) return own;
  const list = VERSE_PHOTOS.filter((p) => PRAYER_TITLES.includes(p.title));
  if (!list.length) return own;
  const i = Math.max(0, VERSE_PHOTOS.findIndex((p) => p.ref === ref));
  return list[i % list.length];
}

/** Tell Unsplash the photos were used today. Needs UNSPLASH_ACCESS_KEY in the server env; skipped without it. */
export async function pingUnsplash(ref: string) {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  const list = [...new Set([photoFor(ref), prayerPhotoFor(ref)].filter((p): p is VersePhoto => !!p))];
  if (!key || !list.length) return { skipped: true };
  const pinged = await Promise.all(list.map((p) => fetch(p.dl, { headers: { Authorization: `Client-ID ${key}` } }).then((r) => r.status).catch(() => 0)));
  return { pinged };
}
