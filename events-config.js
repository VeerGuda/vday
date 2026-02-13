// Edit this file to add or change your days.
// Each entry is one day with optional image or video.
//
// How to use:
// 1. Put your images/videos into an `assets/` folder next to this file.
//    Example paths:
//      "assets/2023-02-14-dinner.jpg"
//      "assets/2024-07-04-fireworks.mp4"
// 2. Add an object below with:
//      date: "YYYY-MM-DD"
//      title: short title for that day
//      text: description of what happened
//      mediaType: "image" or "video" (or leave empty for just text)
//      mediaSrc: path to your file (relative to this folder)
//
// You can remove these examples once you start adding your real days.

const EVENTS_CONFIG = [
  {
  date: "2022-11-13",
  title: "A crazy first text",
  text: "This was quite the first text haha. Still can't believe it worked, but hey I guess I got rizz. I still remember how Neil told me there was a crazy girl, and I got so curious I decided to text you. Guess it worked out =).",
  mediaType: "image",
  mediaSrc: "Assets/2022_11_13.PNG",
  },
  {
    date: "2022-11-23",
    title: "Ghosted",
    text: "Yeah so I rmbr I ghosted you for a few days, my bad! And then the convo just died off, which I defo thought was ending.",
    mediaType: "image",
    mediaSrc: "Assets/2022_11_23.png",
  },
  {
    date: "2023-02-13",
    title: "Super bowl slide in",
    text: "Never thought our relationship would restart cuz of the chiefs winning the superbowl, but hey! I'll take the dub. Respect to you for the confidence to slide in lmaoo."
    ,mediaType: "image",
    mediaSrc: "Assets/2023_2_13.png",
  },
  {
    date: "2023-02-16",
    title: "CUBICAL",
    text: "The origin of the greatest nickname of all time. I remember scrolling through your vsco and thinking two things. 1, Damn she was kinda cute, and 2, Damn her face looks like a cube. ",
    mediaType: "image",
    mediaSrc: "Assets/2023_2_16.png",
  },
  {
    date: "2023-03-26",
    title: "First snap",
    text: "The first snap you sent me - I remember taking this screenshot and laughing so hard about how you looked lmaooo"
    ,mediaType: "image",
    mediaSrc: "Assets/2023_3_26.JPG",
  },
  {
    date: "2023-04-09",
    title: "Prom dress",
    text: "I remember I realllly wanted to see your prom dress and you kept edging me. I finally saw it and thought you looked stunning, I was shocked. First ever time I was like wow this girl is lowk hot.",
    mediaType: "image",
    mediaSrc: "Assets/2023_04_09.JPG",
  },
  {
    date: "2023-04-28",
    title: "PROM",
    text: "After you so kindly ditched me for prom, I still found a way to pull up you loser. Here's the first pic we ever took together(lowk mogged tf out of you icl)"
    ,mediaType: "image",
    mediaSrc: "Assets/2023_4_28.JPG",
  },
  {
    date: "2023-06-22",
    title: "Graduation",
    text: "After you so kindly dropped off the invitation while I was weed wacking in my tank top, I proceeded to pull up to your grad while bleeding on my feet. I then proceeded to take this flick and ABSLOLUTELY MOG THE FUCK OUT OF YOU. W flick tho! ",
    mediaType: "image",
    mediaSrc: "Assets/2023_6_22.JPG",
  },
  {
    date: "2023-06-24",
    title: "First Video call",
    text: " This was the first video call I have a picture of - you can see me wearing those tank tops I always liked. I used to be hella self concious about the things I said to you, and we were both hella shy on call haha." 
    ,mediaType: "image",
    mediaSrc: "Assets/2023_6_24.JPG",
  },
  {
    date: "2023-07-19",
    title: "First date",
    text: "Our first coffee date, even tho it was completely not supposed to be a date. I remember your friends mom was chilling there and saw us, but overall a good date. My coffee lowk sucks."
    ,mediaType: "video",
    mediaSrc: "Assets/2023_07_19.MP4",
  },
  {
    date: "2023-08-29",
    title: "The day we starting dating",
    text: "Man what a doozy this day was. I flew back after a week or two in Georgia, and just was like I miss her. We decided to go to that monty chipotle for whatever reason lmaoo. I rmbr I tried to pay for it and you wouldn't let me haha. Then we sat outside on the side that the people inside couldn't see us, and we starting yapping. We talked about our feelings, then got in the car. I rmbr I cornerd you and you were like wtf, and then I said I was going to leave. Then, you bashed your teeth into mine and the rest was history! You suck at kissing tho lolll"
    ,mediaType: "image",
    mediaSrc: "Assets/2023_8_29.png",
  },
  {
    date: "2023-10-09",
    title: "First date!",
    text: "First philly trip yuh yuh. I rmbr we just chilled in your apartment, and then eventually went to temple which was very interesting lmaoo. Was a great philly trip(plus first time we saw eachother when we were both 18)."
    ,mediaType: "video",
    mediaSrc: "Assets/2023_10_9.MP4",
  },
  {
    date: "2023-10-24",
    title: "I just like this screenshot",
    text: "Dude I just really like this screenshot, you look demonic as fuck lollll"
     ,mediaType: "image",
    mediaSrc: "Assets/2023_10_24.JPG",
  },
  {
    date: "2023-11-21",
    title: "2nd Philly trip",
    text: "Well this was quite a day. I flew into philly, and we took the train home tg. I rmbr we saw this hella chopped ass tree and wanted to flick up in front of it."
     ,mediaType: "image",
    mediaSrc: "Assets/2023_11_21.JPG",
  },
  {
    date: "2023-11-23",
    title: "Mall + parents house",
    text: "This day was also quite the doozy(sorry about the pic coudnt find the og). But this was hilarious loll we went to the mall, you started crying in my truck, we went to the park which was umm, and then I met your parents and talked about AI with your dad. What a day loll",
    mediaType: "image",
    mediaSrc: "Assets/2023_11_23.JPG",
  },
  {
    date: "2023-11-24",
    title: "Suit deception",
    text: "To this day t5 funniest pranks I've done on you. We ran up the playa bowls with the twins and dheer, plus made magathi feel hella awkward. And then it got even funnier when we went to colonial park, and then got caught messing around by the car next to us lmaoo. What a day."
    ,mediaType: "image",
    mediaSrc: "Assets/2023_11_24.JPG",
  },
  {
    date: "2023-11-24",
    title: "Suit deception",
    text: "To this day t5 funniest pranks I've done on you. We ran up the playa bowls with the twins and dheer, plus made magathi feel hella awkward. And then it got even funnier when we went to colonial park, and then got caught messing around by the car next to us lmaoo. What a day."
    ,mediaType: "image",
    mediaSrc: "Assets/2023_11_21.JPG",
  },
  {
    date: "2023-12-14",
    title: "NYC trip 1",
    text: "This was a fun trip. Lowk was a funny ass trip - Praneeth & Sai were flirting the whole time, and we were just being gooner the whole time. W trip ",
    mediaType: "image",
    mediaSrc: "Assets/2023_12_14.JPG",
  },
  {
    date: "2023-12-18",
    title: "First & only house visit",
    text: "First and only time you've come to my house. We started watching rocky aur rani, made some dumb tiktoks, and exchanged christmas presents(Thanks for the wallets shit is hella tuff). W slide",
    mediaType: "video",
    mediaSrc: "Assets/2023_12_18.MP4",
  },
  {
    date: "2024-01-20",
    title: "Got blasted",
    text: "Yeahhhhhh so this is that day I got blasted & went to the aquariam. My bad gang! Enjoy the vid.",
    mediaType: "video",
    mediaSrc: "Assets/2024_1_20.MP4",
  },
  {
    date: "2024-01-27",
    title: "Pronounciation Issues",
    text: "LMAO This barely even needs a caption, just enjoy.",
    mediaType: "video",
    mediaSrc: "Assets/2024_1_20.MP4",
  },
  {
    date: "2024-02-05",
    title: "UGA",
    text: "Wow another interesting night. Yall pulled up to uin, show was great, I came to see you in the hotel where I met yall's captain after too. Then We went to ap for .5 seconds, and ubered home, and proceeded to stay up until 9am, sleep for 3 hours, and then you dipped. Oh also zipties as well lmaooo.",
    mediaType: "video",
    mediaSrc: "Assets/2024_2_5.MP4",
  },
  {
    date: "2024-03-17",
    title: "Black shit philly trip",
    text: "Dude legit all I can recall from this trip is that black shirt you REALLY liked. Oh Im pretty sure this is also the trip I gave you a piggy back ride on lmaooo.",
    mediaType: "video",
    mediaSrc: "Assets/2024_3_17.MP4",
  },
  {
    date: "2024-03-22",
    title: "First Princeton Trip",
    text: "Dude this was one of my favorite trips. Princeton was so fun - the flower garden was nice, I was wearig that bigass shein hoodie I loved, and I picked u up and carried you around for no reason. W move.",
    mediaType: "image",
    mediaSrc: "Assets/2024_3_22.WEBP",
  },
  {
    date: "2024-05-10",
    title: "First Rai Rai Run",
    text: "The beginning of our obsession with this place. Genuinely I think I've been here more time with you than with any of my bros.",
    mediaType: "image",
    mediaSrc: "Assets/2024_3_22.WEBP",
  },
  {
    date: "2024-05-10",
    title: "First Rai Rai Run",
    text: "The beginning of our obsession with this place. Genuinely I think I've been here more time with you than with any of my bros.",
    mediaType: "image",
    mediaSrc: "Assets/2024_3_22.WEBP",
  },
  {
    date: "2024-05-23",
    title: "Princeton trip",
    text: "Your first ever time slapping me, what an entertaining day. Pretty sure we couldn't go inside your apartment because of the protests. The food we had bus, we recorded a bunch of dumb videos that day. Cute regardless tho lmaoo",
    mediaType: "video",
    mediaSrc: "Assets/2024_05_23.MP4",
  },
  {
    date: "2024-06-08",
    title: "Another philly trip",
    text: "I'm ngl I barely rmbr anything about this day beyond you wearing the one year shirt, but cute nonetheless.",
    mediaType: "image",
    mediaSrc: "Assets/2024_06_08.JPG",
  },
  {
    date: "2024-06-23",
    title: "Six flagsss",
    text: "This was an entertaining trip. Praneeth x Sai once again, and the rides were so tuff. Superman was still lowk the best one haha",
    mediaType: "video",
    mediaSrc: "Assets/2024_06_23.MP4",
  },
  {
    date: "2024-07-12",
    title: "Princeton again",
    text: "Second time at princeton. I rmbr the free parking we had to go to, and the helllla tuff mexican place we went to. Plus the ice cream was really good afterwards, and the car shi was great too lolll.",
    mediaType: "image",
    mediaSrc: "Assets/2024_07_12.JPG",
  },
  {
    date: "2024-07-21",
    title: "Malll",
    text: "Another hella random day in the mall, you also slapped me in the escalator down. I rmbr melkote was calling me to pu, so we decided after having fun to go there was well lmaoo. Good move. Your top was great.",
    mediaType: "video",
    mediaSrc: "Assets/2024_07_21.MP4",
  },
  {
    date: "2024-08-13",
    title: "Sambalpuri performance",
    text: "This was hilarious. Your performance was hella cute, it was nice seeing you do a different style of dance than normal, was great.",
    mediaType: "image",
    mediaSrc: "Assets/2024_08_13.JPG",
  },
  {
    date: "2024-08-29",
    title: "ONE YEARRR",
    text: "This was hilarious. Your performance was hella cute, it was nice seeing you do a different style of dance than normal, was great.",
    mediaType: "image",
    mediaSrc: "Assets/2024_08_13.JPG",
  },
  {
    date: "2024-08-29",
    title: "ONE YEARRR",
    text: "ONE YEARRR. Wow dude this picnic was hella cute. You looked amazing that day, and the food ws great(specifically my pasta, although your tiramisu was tuff). I loved all the handmade gifts, and I hope you liked the necklace too haha. Was a great day, plus something else interesting happened too =).",
    mediaType: "video",
    mediaSrc: "Assets/2024_08_29.MOV",
  },
  {
    date: "2024-10-13",
    title: "Phweaky Philly trip",
    text: "Another philly trip, this one was just freaky lmaooo. There are some fun vids from this one.",
    mediaType: "image",
    mediaSrc: "Assets/2024_10_13.heic",
  },
  {
    date: "2024-10-18",
    title: "Garba",
    text: "This day was so funny, I rememebr my mom saying she was going to garba and so were you, and then yall ran into eachother. Then you started freaking out and texting me. My mom loves you because of this loll.",
    mediaType: "image",
    mediaSrc: "Assets/2024_10_18.JPG",
  },
  {
    date: "2024-12-18",
    title: "Starbucks date",
    text: "cute lil starbucks date, this cookie was hella gas. I rmbr your coffee took forever to come lolll",
    mediaType: "video",
    mediaSrc: "Assets/2024_12_18.MOV",
  },
  {
    date: "2024-12-28",
    title: "NYC round two",
    text: "Another nyc day, this one was also fun. We went ice skating(you suck), got some starbies, n got some pizza. My fit for you was better than your fit for me.",
    mediaType: "image",
    mediaSrc: "Assets/2024_12_28.JPG",
  },
  {
    date: "2024-12-28",
    title: "NYC round two",
    text: "Another nyc day, this one was also fun. We went ice skating(you suck), got some starbies, n got some pizza. My fit for you was better than your fit for me.",
    mediaType: "image",
    mediaSrc: "Assets/2024_12_28.JPG",
  },
  {
    date: "2025-02-09",
    title: "LMAO",
    text: "No explanation needed lolll",
    mediaType: "image",
    mediaSrc: "Assets/2025_02_09.HEIC",
  },
  {
    date: "2025-02-14",
    title: "Valentines Day",
    text: "This was quite the doozy to plan. Had to get Isha to cop flowers and surprise you, and then make the video with bhoscar and everything. Hopefully you liked it =)",
    mediaType: "video",
    mediaSrc: "Assets/2025_02_14.MOV",
  },
  {
    date: "2025-02-28",
    title: "Atown",
    text: "ATOWN SHODOWNNN, what a fun competition this was. Man I got hit by a car which sucked, but getting to see you was fun. I still rememebr having to do a test then coming and you ran to me saying I HATE BHANGRAAAA. Can't wait for you to come back =)",
    mediaType: "video",
    mediaSrc: "Assets/2025_02_28.MOV",
  },
  {
    date: "2025-03-02",
    title: "1.5",
    text: "I know you hated this date, but I thought it was kinda fun. Kpot was jokes, you never ate the octopus we bought but it's ok. Was quite delectable overall.",
    mediaType: "video",
    mediaSrc: "Assets/2025_03_02.MOV",
  },
  {
    date: "2025-03-04",
    title: "Bad bhangra",
    text: "Bro apon watching this back, I suck so bad at bhangra holy shit, I think I'm going to leave this one to you haha.",
    mediaType: "video",
    mediaSrc: "Assets/2025_03_04.MOV",
  },
  {
    date: "2025-03-16",
    title: "Spreak transit stop",
    text: "Bro lowk nj transit gotta sponsour us atp, but it's ok. I remember we were playing guess the team from the ddn audio and you got everyone.",
    mediaType: "image",
    mediaSrc: "Assets/2025_03_16.HEIC",
  },
  {
    date: "2025-05-04",
    title: "Tuff playa visit",
    text: "Yk how I said nj transit should sponsor us? Throw playa in there too. Idk why playa is always so tuff.",
    mediaType: "image",
    mediaSrc: "Assets/2025_05_04.HEIC",
  },
  {
    date: "2025-05-10",
    title: "Legooo",
    text: "We finally built a lego set togetherrr. Except together is kind of a stretch, it was lowk mostly be building it and you singing along to virasat's mix lmaooo.",
    mediaType: "video",
    mediaSrc: "Assets/2025_05_10.MOV",
  },
  {
    date: "2025-05-23",
    title: "Davess",
    text: "After so many requests, we finally went to daves. I still love that place, it was lowk so fire. Insanely W place to go. Also that video is so funny, kid you was so eloquent.",
    mediaType: "video",
    mediaSrc: "Assets/2025_05_23.MOV",
  },
  {
    date: "2025-07-24",
    title: "Triple Dipper",
    text: "Dude my tiktok page is filled with mukbangs of the triple dipper, ts was so good. My cheese pull was defo longer than yours, and I also definetly ate more of the cookie than you did.",
    mediaType: "image",
    mediaSrc: "Assets/2025_07_24.HEIC",
  },
  {
    date: "2025-08-02",
    title: "DTF?",
    text: "Man we were so down to fung. DTF was lowk really good, we 100% need to spin back. This trip also had the hilarious harry potter musuem(the butterbeer was so insanely tuff). ",
    mediaType: "video",
    mediaSrc: "Assets/2025_08_02.MOV",
  },
  {
    date: "2025-08-31",
    title: "2 yearsss",
    text: "2 yearsssss, wow we actually made it. This weekend was jam packed - we ate that super spicy noodels, blew up the bathroom at the revolving sushi place(I still ate more than you), went to that insanely tuff chinese festival, and then got drunk while playing mario party(which I won). Hella miss this weekend, was really fun =).",
    mediaType: "image",
    mediaSrc: "Assets/2025_08_31.HEIC",
  },
  {
    date: "2025-10-04",
    title: "Garba w garbae",
    text: "Garba w garbaeeeee. You lowk suck at garba, but it's ok, I think that garba was a bit too packed for a normal garba. Meeting the browntown dudes was hella funny tho, they were hella nice. Plus I got my tuff ass biryani package. ",
    mediaType: "image",
    mediaSrc: "Assets/2025_10_04.HEIC",
  },
  {
    date: "2025-11-24",
    title: "Rai raiiii",
    text: "Main rai rai is so good. I can't get over how insanely tuff this place is, and lowk it hits harder with you. Its so funny we legit went to the mall this day and then drove half an hour just to get rai rai.",
    mediaType: "image",
    mediaSrc: "Assets/2025_11_24.HEIC",
  },
  {
    date: "2025-12-10",
    title: "Getting lit at happy hour",
    text: "Dude I love happy hour so much. You barely ate any of the food, but it's ok. Honestly I really liked the long island iced tea, but that cosmic blue shit I got was lowk amazing. Those dumplings also helllla slapped.",
    mediaType: "video",
    mediaSrc: "Assets/2025_12_10.MOV",
  },
  {
    date: "2025-12-11",
    title: "BBC + Ro sham bo",
    text: "BBC challenge was hilarious lmaoo, but next time let's eat before we drink. Also you smacked the absolute shit out of my hand during ro sham bo. And then you climbed on top of me and had a hella deep convo, and then proceeded to die. hella fun tho, we gotta drink again haha.",
    mediaType: "video",
    mediaSrc: "Assets/2025_12_11.MOV",
  },
  {
    date: "2026-01-04",
    title: "Orange cream soda",
    text: "Yo this was ur first time trying cava, and I told you it was gonna be good. Dude beyond that tho, the ORANGE CREAM SODA. Man there are so many things I love, you being number one, but orange cream soda hitssss. It was hella nice getting to try something like that with you haha.",
    mediaType: "video",
    mediaSrc: "Assets/2026_01_04.MOV",
  },
  {
    date: "2026-02-12",
    title: "Sup buddy!",
    text: "Ummmmm yeah! So this took a WHILE to put together, sorry about the delay. I relaly hope you enjoy this as a chance to look back over everything in our relationship, especially considering how much you love reminisicing haha. As many problems or anything that goes on, there's no one I'd rather spend this ride with. I love you so much Suhani =).",
    mediaType: "video",
    mediaSrc: "Assets/2026_02_12.MP4",
  },












  



  
  



  // Add more entries here, for any date between 2023 and 2026:
  // {
  //   date: "2025-11-03",
  //   title: "You r custom title",
  //   text: "Write what happened here.",
  //   mediaType: "image",
  //   mediaSrc: "assets/your-photo.jpg",
  // },
];

