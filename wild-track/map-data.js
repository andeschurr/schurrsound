/* ══════════════════════════════════════════════════════════════════════════
   THE WILD TRACK · production map data.
   Single source of truth for both the live interactive map (map.html)
   and the email's shooting/prep list (tools/generate-map-assets.js).

   Edit only the DATA array below. Regenerate an email list only when a new
   issue is being prepared (cd wild-track/tools && node generate-map-assets.js);
   it rewrites ep1-email.html, which is the archived first issue.

   sources: one to three public links per pin, [{name, url}], strongest first.
            Two or three from different publishers is the standard.
            A pin with ONE source is allowed since 20 November 2026. Since
            23 November 2026 nothing on the map or in the list marks it (Ande
            asked). The one source must be first-hand or trade press
            (screen agency, film commission, guild, studio, streamer,
            broadcaster, newspaper). A directory such as Production List,
            IMDb or Wikipedia is a lead to follow up, never the only source.

   service: local service / line production company, if publicly known.
            Company names only. NEVER an individual's name.

   status:  "shooting" = cameras rolling now
            "prep"     = pre-production, confirmed, not yet rolling
            "hearing"  = network intel, no public source. NEVER add a link.
                         (none listed since 19 November 2026)

   RULE: never list wrapped, in-post or released titles.
         Re-check every entry before each update. Starts get announced;
         wraps never do, so a pin without a published end date says so.

   lat/lng: right-click any point in Google Maps.
   ══════════════════════════════════════════════════════════════════════════ */

(function(){
var UPDATED = "13 December 2026";

var DATA = [
  {
    title:"Feral", kind:"Series · Netflix",
    city:"Gold Coast + Whitsundays", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Seven-part survival drama from Shirley Conran's novel Savages, with Michelle Dockery, Jessica Gunning and Philippa Northeast, directed by Emma Freeman for Hera Pictures in association with Warner Bros. International Television Production. Screen Queensland said on 23 October 2026 that filming was underway, using the Gold Coast rainforest and the Whitsunday Islands. No wrap date published.",
    lat:-28.00, lng:153.30,
    sources:[
      {name:"Screen Queensland", url:"https://screenqueensland.com.au/sq-news/media-centre/netflix-series-feral-filming-in-queensland/"},
      {name:"TV Blackbox", url:"https://tvblackbox.com.au/page/2026/10/23/netflix-takes-feral-to-queensland-with-international-star-cast/"},
      {name:"Variety Australia", url:"https://au.variety.com/2026/tv/news/netflixs-feral-queensland-michelle-dockery-jessica-gunning-philippa-northeast-41802/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Deadlocked", kind:"Feature · Amazon MGM Studios",
    city:"Melbourne", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Jamie Foxx hostage thriller with Sasha Calle, KiKi Layne and Luke Hemsworth, directed by Nikhil Bhat. Cameras rolled in early October across the CBD, Docklands, Port Melbourne and Docklands Studios, with Melbourne doubling for New York. VicScreen said on 22 October 2026 that filming was underway. No wrap date published.",
    lat:-37.815, lng:144.94,
    sources:[
      {name:"VicScreen", url:"https://vicscreen.vic.gov.au/news/new-jamie-foxx-action-film-locks-in-victoria/"},
      {name:"Variety Australia", url:"https://au.variety.com/2026/film/news/jamie-foxx-deadlocked-victoria-40945/"},
      {name:"AAP", url:"https://www.illawarramercury.com.au/story/9373058/jamie-foxx-brings-hollywood-action-to-australia/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Lenni", kind:"Series · Apple TV",
    city:"Sydney", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Comedy drama adapted from the Norwegian series Pernille, starring Toni Collette with Ciarán Hinds, Dan Wyllie and Celeste Barber, directed by Dearbhla Walsh for Made Up Stories and Keshet International. Announced on 4 November 2026 with filming already underway in Sydney. No wrap date published.",
    lat:-33.87, lng:151.21,
    sources:[
      {name:"IF Magazine", url:"https://if.com.au/apple-tv-orders-toni-collette-comedy-drama-lenni-now-filming-in-sydney/"},
      {name:"Variety Australia", url:"https://au.variety.com/2026/tv/news/toni-collette-apple-tv-lenni-norwegian-format-42266/"},
      {name:"TheWrap", url:"https://www.thewrap.com/creative-content/tv-shows/toni-collette-apple-tv-dark-comedy-lenni/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Bluefly", kind:"Feature · Highland Film Group",
    city:"Gold Coast", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Sci-fi action thriller directed by Nimród Antal, with Russell Crowe, Priyanka Chopra Jonas and Michael Chiklis. Screen Queensland said on 11 November 2026 that filming was underway on the Gold Coast, at Village Roadshow Studios and on location. No wrap date published.",
    lat:-27.91, lng:153.31,
    sources:[
      {name:"Screen Queensland", url:"https://screenqueensland.com.au/sq-news/media-centre/bluefly-brings-russell-crowe-and-priyanka-chopra-jonas-back-to-queensland/"},
      {name:"Screen Daily", url:"https://www.screendaily.com/news/amazon-mgm-studios-buys-major-territories-on-bluefly-with-russell-crowe-priyanka-chopra-jonas/5222267.article"},
      {name:"IF Magazine", url:"https://if.com.au/nimrod-antals-bluefly-sets-course-for-the-gold-coast-with-russell-crowe-priyanka-chopra-jonas/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Slander", kind:"Series · Stan",
    city:"Melbourne", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Legal drama created by Rachel Griffiths and Marieke Hardy, from Blackfella Films, with Griffiths, Jessica De Gouw and Roxie Mohebbi. IF Magazine reported on 18 September 2026 that production would begin in Melbourne soon, and VicScreen listed it as currently filming on 22 October. No wrap date published.",
    lat:-37.80, lng:144.97,
    sources:[
      {name:"VicScreen", url:"https://vicscreen.vic.gov.au/news/new-jamie-foxx-action-film-locks-in-victoria/"},
      {name:"IF Magazine", url:"https://if.com.au/stan-reboots-mcleods-daughters-orders-slander-stuck-up-stupid/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"2 Moons", kind:"Feature · Co-Curious",
    city:"Parramatta, Sydney", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Western Sydney sci-fi feature from Co-Curious, the first feature directed by Neil Sharma, with Fayssal Bazzi, Nicoletta Dimas and Nicole Nabout. IF Magazine and Cinema Australia reported on 19 November 2026 that production had begun in Parramatta. No wrap date published.",
    lat:-33.815, lng:151.00,
    sources:[
      {name:"IF Magazine", url:"https://if.com.au/fayssal-bazzi-nicoletta-dimas-nicole-nabout-bask-under-the-glow-of-neil-sharmas-2-moons-in-parramatta/"},
      {name:"Cinema Australia", url:"https://cinemaaustralia.com.au/2026/11/19/neil-sharmas-2-moons-begins-production-in-parramatta/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Plague", kind:"Feature · Dingo Pictures",
    city:"Dandenong Ranges, Victoria", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Self-funded apocalyptic thriller directed and co-written by Ronnie Minder for his company Dingo Pictures. IF Magazine reported on 3 November 2026 that it was filming in Victoria, with scenes shot in the Dandenong Ranges, and that it would wrap in December at the earliest.",
    lat:-37.87, lng:145.35,
    sources:[
      {name:"IF Magazine", url:"https://if.com.au/ronnie-minder-rolls-camera-on-apocalyptic-thriller-plague/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Rural Crime Unit", kind:"Series · ABC",
    city:"Adelaide", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Six-part drama from Northern Pictures for the ABC, with Rebecca Gibney, Morgana O'Reilly, Philip Lynch, Cameron Daddo and Tony Armstrong, directed by Darren Ashton and Erin White. The South Australian Film Corporation said on 21 October 2026 that production was underway in Adelaide, and the ABC confirmed on 28 October that production had commenced. No wrap date published.",
    lat:-34.93, lng:138.60,
    sources:[
      {name:"South Australian Film Corporation", url:"https://www.safilm.com.au/latest-news/cameras-roll-in-south-australia-on-abcs-new-drama-series-rural-crime-unit/"},
      {name:"ABC", url:"https://www.abc.net.au/about/media-centre/publicity-media-room/rcu-media-alert/107318090"}
    ],
    checked:"2026-12-06"
  },
  {
    title:"Pilli Sisters PI", kind:"Series · ABC",
    city:"Fremantle", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Six-part crime drama set in Fremantle, created and written by Tasma Walton, who stars with Ursula Yovich, a co-production between Lingo Pictures, Third Act Stories and Meeniyan Stories. Screenwest said on 29 November 2026 that cameras were rolling on location in Fremantle, with filming throughout December and into early 2027. No exact wrap date published.",
    lat:-32.05, lng:115.75,
    sources:[
      {name:"Screenwest", url:"https://www.screenwest.com.au/news/cameras-rolling-on-western-australian-made-crime-series-pilli-sisters-pi/"},
      {name:"IF Magazine", url:"https://if.com.au/abc-announces-new-wa-set-crime-series-pilli-sisters-pi-from-tasma-walton/"}
    ],
    checked:"2026-12-06"
  },
  {
    title:"Billie Walker", kind:"Series · Netflix",
    city:"Sydney", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Mystery crime series for Netflix set in 1940s Sydney, based on Tara Moss's novel The War Widow, made by Hoodlum Entertainment and directed by Michael Offer. IF Magazine, Variety Australia and TV Blackbox reported on 1 December 2026 that production had begun across Sydney and greater New South Wales. No wrap date published.",
    lat:-33.86, lng:151.20,
    sources:[
      {name:"IF Magazine", url:"https://if.com.au/hoodlum-takes-sydney-back-to-1940s-as-production-commences-on-billie-walker-for-netflix/"},
      {name:"Variety Australia", url:"https://au.variety.com/2026/tv/news/billie-walker-netflix-filming-43057/"},
      {name:"TV Blackbox", url:"https://tvblackbox.com.au/page/2026/12/01/netflix-begins-filming-australian-crime-drama-billie-walker/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"John Bailey: The Enemy Within", kind:"Series · ABC",
    city:"Sydney", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Six-part crime thriller for the ABC from CJZ, with David Lyons as war correspondent John Bailey alongside David Harewood, Yael Stone and Anthony LaPaglia. TV Central reported on 21 October 2026, when the ABC announced its 2027 slate, that it was filming across Sydney. No wrap date published.",
    lat:-33.88, lng:151.22,
    sources:[
      {name:"TV Central", url:"https://www.tvcentral.com.au/free-to-air/abc-news/abc-2027-upfront-john-bailey-enemy-within/"},
      {name:"FilmInk", url:"https://www.filmink.com.au/public-notice/abc-announces-thrilling-new-drama-series-john-bailey-the-enemy-within/"}
    ],
    checked:"2026-12-06"
  },
  {
    title:"Bound", kind:"Feature · Continuance Pictures",
    city:"Gold Coast", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Slasher feature about two South Korean brothers whose road trip through rural Australia takes a sinister turn, directed by Eddy Bell with Radha Mitchell, Angus Sampson, Park Eun-seok and Choi Minyeong, and the first official feature under the Australia and Korea co-production agreement. Variety Australia reported on 3 December 2026 that it had begun filming on the Gold Coast, as did the federal Minister for the Arts. No wrap date published.",
    lat:-28.02, lng:153.40,
    sources:[
      {name:"Variety Australia", url:"https://au.variety.com/2026/film/news/bound-australia-korea-co-production-43185/"},
      {name:"Minister for the Arts", url:"https://minister.infrastructure.gov.au/burke/media-release/australiakorea-co-production-unites-fright-audiences"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Stranded With You", kind:"Feature · Jaggi Entertainment",
    city:"Brisbane", country:"Australia", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Romantic comedy directed by Hayley MacFarlane, with Abigail Cowen and Ryan Bown, produced by Steve Jaggi and Kyle Lema for Jaggi Entertainment with support from Screen Queensland. IF Magazine reported on 9 December 2026 that production was underway on location in Brisbane and along Queensland's south-east coast throughout December. No exact wrap date published.",
    lat:-27.47, lng:153.03,
    sources:[
      {name:"IF Magazine", url:"https://if.com.au/hayley-macfarlanes-stranded-with-you-strides-into-brisbane-with-abigail-cowen-ryan-bown/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Don't Look", kind:"Feature · Pathline Pictures / Bronte Studios",
    city:"NSW Outback", country:"Australia", region:"ANZ",
    service:"",
    status:"prep",
    note:"Outback horror, formerly titled From Below, directed by Kiah Roache-Turner, with Alyla Browne, George Pullar and Stephen Peacocke. IF Magazine reported on 12 November 2026 that production will now take place in the NSW Outback across February and March 2027. No town or start date published.",
    lat:-31.50, lng:143.50,
    sources:[
      {name:"IF Magazine", url:"https://if.com.au/from-below-becomes-dont-look-with-kiah-roache-turner-set-to-direct/"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Spaceship Earth", kind:"Pilot · Disney+",
    city:"Kumeu, Auckland", country:"New Zealand", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Disney's Spaceship Earth was booking crew when the Screen Guild's Auckland wrap of 23 September 2026 had it due to film at KFS (Kumeu Film Studios) in Auckland during November and December 2026. No start or wrap confirmed since.",
    lat:-36.78, lng:174.56,
    sources:[
      {name:"NZ Screen Guild", url:"https://www.screenguild.co.nz/news/articles/regional-wrap-auckland-ik2mq"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Māui & Elvis", kind:"Series · Whakaata Māori / APTN",
    city:"Canterbury (Christchurch)", country:"New Zealand", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Sci-fi adventure comedy series for children and families, a Māori and Métis/Cree co-production from Whitebait Media and Canada's Mosaic Entertainment, with at least 30 percent of the dialogue in te reo Māori. Screen CanterburyNZ, whose production grant backs it, said on 28 October 2026 that it was set to begin production at the University of Canterbury's Kōawa Studios in Christchurch, and the Screen Guild has it filming in November and December. Set mainly in the South Island, with scenes in Vancouver.",
    lat:-43.53, lng:172.64,
    sources:[
      {name:"Screen CanterburyNZ", url:"https://www.christchurchnz.com/about/news/Production-Grant-renewed"},
      {name:"Whakaata Māori", url:"https://www.whakaatamaori.co.nz/media-releases/maui-elvis-brings-maori-and-metis-cree-indigenous-storytellers-together-in-new-international-co-production"},
      {name:"NZ Screen Guild", url:"https://www.screenguild.co.nz/news/articles/boost-for-canterburys-screen-industry"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Chan", kind:"Series · Three",
    city:"Auckland", country:"New Zealand", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Six-part mystery drama from New Zealand's Kevin & Co and Australia's Easy Tiger, in association with Sphere Media, for Three and ThreeNow, with Courtney Eaton, Chris Pang, Diana Lin and Patrick Gallagher. Advanced Television reported on 2 December 2026 that production had commenced, with the series shooting in Auckland and Toronto; the Screen Guild had it due to shoot in Auckland in November and December. No wrap date published.",
    lat:-36.85, lng:174.76,
    sources:[
      {name:"Advanced Television", url:"https://www.advanced-television.com/2026/12/02/chan-starts-production-in-new-zealand/"},
      {name:"NZ Screen Guild", url:"https://www.screenguild.co.nz/news/articles/regional-wrap-auckland-ik2mq"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Wellington Paranormal season 5", kind:"Series · Three",
    city:"Wellington", country:"New Zealand", region:"ANZ",
    service:"",
    status:"shooting",
    note:"Fifth season of the series. The Screen Guild's Wellington wrap of 11 December 2026 said it was shooting, with a second block scheduled for January and February 2027. No wrap date published.",
    lat:-41.29, lng:174.78,
    sources:[
      {name:"NZ Screen Guild", url:"https://www.screenguild.co.nz/news/articles/wellington-wrap-3"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"Pendekar (Warrior)", kind:"Feature · Asia Media Alliance / Nation Pictures",
    city:"Iskandar Puteri, Johor", country:"Malaysia", region:"ASEAN",
    service:"",
    status:"shooting",
    note:"Iko Uwais silat action feature directed by John Radel, with Tak Sakaguchi and Alicia Amin, from Asia Media Alliance, Nation Pictures, Yeti Entertainment and Red Packet Media with Uwais Pictures. Screen Daily reported in November 2026 that filming began in early November at Iskandar Studios in Malaysia and is expected to wrap in late December.",
    lat:1.4084, lng:103.6370,
    sources:[
      {name:"Screen Daily", url:"https://www.screendaily.com/news/pendekar-warrior-starring-the-raids-iko-uwais-begins-malaysia-shoot/5222243.article"}
    ],
    checked:"2026-12-13"
  },
  {
    title:"The Day We Start Again", kind:"Feature · Lomo Pictures",
    city:"Kuala Lumpur + Kluang", country:"Malaysia", region:"ASEAN",
    service:"",
    status:"shooting",
    note:"China and Malaysia production from Lomo Pictures, co-produced by Xingyu Group and VYBE, with Bruce Chiu and Charlene An Yu Chin. Filming began on 6 October 2026, about 90 percent of it in Malaysia, and an early plan to finish by mid-November has passed. The Star reported on 15 November that it remained in production, with scenes shot in Kuala Lumpur and more locations planned in Kluang and Luang Prabang, Laos. No wrap date published.",
    lat:3.14, lng:101.69,
    sources:[
      {name:"The Star", url:"https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/15/film-icons-including-from-hong-kong-and-digital-creators-gather-to-open-a-new-chapter-for-039film--platform039"},
      {name:"Utusan Malaysia", url:"https://www.utusan.com.my/gaya/hiburan/2026/11/tokoh-perfileman-hong-kong-malaysia-berkampung-di-kluang/"}
    ],
    checked:"2026-12-06"
  },
  {
    title:"Untitled FX pilot (Hiro Murai)", kind:"Pilot · FX",
    city:"Bangkok", country:"Thailand", region:"ASEAN",
    service:"",
    status:"shooting",
    note:"Crime drama pilot for FX directed by Hiro Murai from an original story by Wong Kar-wai, written by Charles Yu and Julia Cho, with Havana Rose Liu, Jun Che, Sean Kaufman, Fala Chen, Leah Dou and Kheng Hua Tan, from FX Productions and Searchlight Television. Deadline reported on 29 October 2026 that it had just begun shooting in Bangkok. No wrap date published.",
    lat:13.75, lng:100.52,
    sources:[
      {name:"Deadline (via Yahoo)", url:"https://www.yahoo.com/entertainment/tv/articles/jun-che-sean-kaufman-fala-161500524.html"},
      {name:"The A.V. Club", url:"https://www.avclub.com/wong-kar-wai-hiro-murai-teaming-up-fx-pilot-havana-rose-liu"}
    ],
    checked:"2026-12-06"
  },
  {
    title:"Mantan Jadi Setan", kind:"Feature · Drias Production",
    city:"Jakarta", country:"Indonesia", region:"ASEAN",
    service:"",
    status:"prep",
    note:"Indonesian horror comedy feature directed by Bambang Drias for Drias Production, with a Malaysian investor as executive producer. Kumparan and detikPop reported on 18 and 19 October 2026 that the shoot was scheduled to take place in Jakarta in December 2026. No start confirmed yet, and no wrap date published.",
    lat:-6.21, lng:106.85,
    sources:[
      {name:"detikPop", url:"https://www.detik.com/pop/movie/d-8714176/bikin-penasaran-mantan-jadi-setan-bakal-syuting-desember-2026/amp"},
      {name:"Kumparan", url:"https://kumparan.com/kumparanhits/sudah-putus-malah-dihantui-mantan-dalam-film-mantan-jadi-setan-28ONA3I18dc"}
    ],
    checked:"2026-12-06"
  },
  {
    title:"Red Earth (Đất Đỏ)", kind:"Feature",
    city:"Ho Chi Minh City", country:"Vietnam", region:"ASEAN",
    service:"",
    status:"shooting",
    note:"Feature about the Vietnamese heroine Võ Thị Sáu, directed by Lê Văn Kiệt and due for release in 2027. Tiền Phong reported on 19 November 2026 that filming had begun, with a launch ceremony in Ho Chi Minh City on 17 November; the shooting locations have not been published. No wrap date published.",
    lat:10.78, lng:106.70,
    sources:[
      {name:"Tiền Phong", url:"https://tienphong.vn/da-tim-duoc-dien-vien-dong-vai-anh-hung-vo-thi-sau-post1895780.tpo"},
      {name:"Tuổi Trẻ", url:"https://tuoitre.vn/dat-do-mang-anh-hung-vo-thi-sau-tro-lai-man-anh-rong-sau-30-nam-20260413101220623.htm"}
    ],
    checked:"2026-12-06"
  }
];

/* simplified coastlines: [label, [[lng,lat],...], showLabel] */
var LAND=[
["Japan",[[141.5,41.5],[141.0,38.3],[140.0,36.0],[138.9,34.6],[137.0,34.7],[135.5,33.5],[133.0,34.3],[131.0,34.0],[130.3,33.0],[130.9,31.6],[131.8,32.8],[132.5,33.9],[134.5,34.2],[136.9,35.2],[138.5,35.6],[139.9,35.4],[140.9,36.0],[141.6,38.5],[142.0,40.5]],1],
["",[[140.0,42.0],[141.5,42.5],[145.5,43.3],[145.0,44.4],[142.5,45.5],[141.0,45.2],[140.3,43.3]],0],
["Korea",[[126.5,37.8],[128.5,38.3],[129.4,37.0],[129.5,35.5],[129.0,35.1],[127.0,34.4],[126.4,34.7],[126.2,36.0]],1],
["Taiwan",[[121.0,25.3],[122.0,25.0],[121.5,23.0],[120.7,21.9],[120.1,23.0],[120.2,24.5]],1],
["Myanmar",[[92.6,21.3],[94.0,23.6],[96.0,24.1],[98.0,24.1],[98.9,23.0],[99.4,20.4],[98.6,19.7],[97.8,18.4],[98.6,16.5],[98.2,14.9],[98.7,12.2],[98.5,10.6],[97.4,16.4],[95.2,15.9],[94.2,16.1],[94.0,18.2],[92.9,19.6]],1],
["Thailand",[[99.4,20.4],[100.6,20.3],[101.2,19.6],[100.6,18.0],[102.1,18.1],[103.5,18.3],[104.8,17.4],[105.5,16.0],[105.0,14.4],[103.5,14.0],[102.4,13.6],[101.0,12.7],[100.9,13.5],[100.0,13.5],[99.6,12.0],[99.2,10.4],[100.1,9.0],[100.6,7.2],[101.9,6.5],[100.6,6.5],[99.6,6.9],[98.6,8.0],[98.5,10.6],[98.7,12.2],[98.2,14.9],[98.6,16.5],[97.8,18.4],[98.6,19.7]],1],
["Laos",[[100.6,20.3],[102.1,22.4],[104.6,22.8],[104.0,20.0],[105.2,18.9],[106.5,17.0],[107.4,15.9],[107.6,14.5],[105.5,14.5],[105.0,14.4],[105.5,16.0],[104.8,17.4],[103.5,18.3],[102.1,18.1],[100.6,18.0],[101.2,19.6]],1],
["Cambodia",[[102.4,13.6],[103.5,14.0],[105.0,14.4],[105.5,14.5],[107.5,14.4],[107.0,12.3],[105.8,11.0],[104.5,10.4],[103.5,10.6],[103.0,11.6],[102.5,12.6]],1],
["Vietnam",[[102.1,22.4],[104.5,22.8],[106.7,22.8],[107.5,21.5],[106.0,20.5],[106.5,19.0],[108.0,16.0],[109.3,13.5],[109.2,11.5],[107.0,10.8],[105.0,8.6],[104.9,10.0],[106.0,11.2],[107.5,12.5],[107.6,14.5],[107.4,15.9],[106.5,17.0],[105.2,18.9],[104.0,20.0],[104.6,22.8]],1],
["Malaysia",[[100.1,6.5],[101.5,6.3],[102.6,5.8],[103.6,4.5],[104.3,2.7],[103.5,1.4],[102.5,1.9],[101.3,2.8],[100.6,4.3],[100.1,5.5]],1],
["Sumatra",[[95.3,5.6],[97.5,5.2],[98.7,3.8],[100.3,2.5],[102.0,1.0],[103.5,-0.5],[104.6,-2.0],[105.9,-5.6],[104.5,-5.9],[102.5,-4.5],[100.5,-2.5],[98.5,-0.5],[96.5,3.0]],0],
["Java",[[105.2,-6.0],[107.0,-5.9],[109.0,-6.4],[111.0,-6.8],[113.0,-7.2],[114.5,-8.1],[114.0,-8.6],[111.5,-8.3],[109.0,-7.7],[106.5,-7.4],[105.2,-6.9]],0],
["Borneo",[[109.5,1.9],[111.0,1.5],[113.0,3.0],[115.0,4.5],[117.0,4.2],[118.6,4.5],[119.0,3.0],[117.5,1.0],[117.0,-1.0],[116.5,-3.0],[114.5,-3.5],[111.5,-3.0],[110.0,-2.5],[109.0,-0.5]],1],
["Sulawesi",[[120.0,1.5],[121.5,1.0],[123.5,0.8],[125.2,1.5],[125.0,0.5],[123.0,-0.5],[122.5,-2.0],[124.0,-3.0],[122.8,-4.5],[121.5,-4.0],[121.0,-2.5],[120.0,-3.5],[119.5,-5.5],[119.0,-5.0],[119.5,-3.0],[119.8,-1.0]],0],
["",[[115.0,-8.2],[116.0,-8.3],[117.5,-8.4],[119.0,-8.7],[120.5,-8.6],[122.5,-8.5],[124.5,-9.0],[123.5,-10.2],[121.0,-9.4],[118.5,-9.2],[116.5,-9.0],[115.0,-8.8]],0],
["Philippines",[[120.5,18.5],[121.6,18.3],[122.3,17.0],[122.0,15.5],[121.5,14.5],[122.6,14.0],[121.0,13.7],[120.6,14.5],[120.0,16.0]],1],
["",[[124.0,9.7],[126.1,9.5],[126.6,8.0],[126.0,6.5],[124.5,6.0],[123.0,7.0],[122.0,7.5],[123.5,8.5]],0],
["Papua New Guinea",[[141.0,-2.6],[144.0,-4.0],[147.0,-6.0],[150.0,-6.3],[150.8,-9.5],[147.5,-10.0],[144.5,-9.0],[141.0,-9.2]],1],
["Australia",[[113.2,-22.0],[114.0,-26.5],[115.0,-31.5],[117.5,-35.1],[120.0,-33.9],[123.5,-34.0],[126.0,-32.3],[129.0,-31.6],[132.0,-32.0],[134.0,-33.0],[135.5,-34.8],[137.0,-35.5],[138.5,-35.6],[140.0,-38.0],[143.0,-38.9],[145.5,-38.5],[147.5,-38.0],[150.0,-37.5],[151.5,-33.0],[153.0,-30.0],[153.5,-27.0],[152.5,-24.5],[149.5,-22.0],[147.0,-19.5],[145.5,-17.0],[145.3,-14.9],[142.5,-10.7],[141.0,-12.5],[140.0,-17.5],[138.0,-16.5],[136.0,-12.0],[132.5,-11.0],[130.8,-12.5],[129.0,-14.9],[127.0,-14.0],[124.5,-16.5],[122.0,-18.0],[118.5,-20.4],[115.5,-21.0]],1],
["",[[145.0,-40.7],[148.3,-40.8],[148.3,-42.5],[147.0,-43.6],[145.5,-43.0]],0],
["",[[172.7,-34.4],[174.5,-35.8],[176.0,-37.5],[178.5,-37.6],[178.0,-39.5],[176.0,-40.5],[174.9,-41.3],[174.0,-39.5],[173.0,-39.0],[174.5,-37.0]],0],
["",[[172.5,-40.5],[174.3,-41.5],[174.0,-42.5],[173.0,-43.5],[171.0,-44.5],[170.5,-45.9],[168.5,-46.7],[166.5,-46.0],[166.8,-45.0],[168.5,-44.0],[170.0,-42.8],[171.5,-41.7]],0]
];

var COLORS={shooting:'#8a763a',prep:'#1d6a5a',hearing:'#a0642c'};
var LABELS={shooting:'Shooting now',prep:'Pre-production',hearing:'Also hearing'};

var W=940, H=560, LNG0=90, LNG1=182, LAT0=48, LAT1=-50;
function X(l){ return (l-LNG0)/(LNG1-LNG0)*W; }
function Y(l){ return (LAT0-l)/(LAT0-LAT1)*H; }

/* Marker de-overlap, shared by both layers.
   Several productions share a city, and the Stages layer puts studio markers
   in the same places, so true coordinates land on the same few pixels and
   markers hide each other. Exact GPS is not the point of this map, being able
   to click each item is, so overlapping markers are pushed apart until every
   centre is SEP apart. They still read as a cluster and still overlap visibly,
   they just stay separate click targets.

   Deterministic: fixed start positions, fixed iteration order, fixed pass
   count. Feed it every marker from every visible layer at once, otherwise a
   studio can still land under a production pin. */
var PIN_SEP = 23;

function spreadPoints(items, sep){
  sep = sep || PIN_SEP;
  var pts = items.map(function(it, i){
    // golden-angle nudge so exactly coincident points have a direction to
    // separate along, and always the same one
    var a = i * 2.39996323;
    return { x: X(it.lng) + Math.cos(a) * 0.01, y: Y(it.lat) + Math.sin(a) * 0.01 };
  });

  for (var pass = 0; pass < 240; pass++){
    var settled = true;
    for (var i = 0; i < pts.length; i++){
      for (var j = i + 1; j < pts.length; j++){
        var dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y;
        var dist = Math.sqrt(dx*dx + dy*dy);
        if (dist >= sep) continue;
        var push = (sep - dist) / 2, ux = dx/dist, uy = dy/dist;
        pts[i].x -= ux*push; pts[i].y -= uy*push;
        pts[j].x += ux*push; pts[j].y += uy*push;
        settled = false;
      }
    }
    if (settled) break;
  }

  var out = {};
  items.forEach(function(it, i){
    out[it.key] = {
      x: Math.min(W - 18, Math.max(18, pts[i].x)),
      y: Math.min(H - 18, Math.max(18, pts[i].y))
    };
  });
  return out;
}

/* Fallback for callers that only draw productions (the OG image generator). */
var PIN_XY = spreadPoints(DATA.map(function(d){
  return { key:d.title, lng:d.lng, lat:d.lat };
}));

/* Pure SVG-string builder, no DOM, works in browser and Node.
   rows: filtered/ordered array of DATA entries to plot.
   opts.showLabels: draw country name labels (on by default). */
function buildMapInner(rows, opts){
  opts = opts || {};
  var showLabels = opts.showLabels !== false;
  var ns = new Map(DATA.map(function(d,i){ return [d.title, i+1]; }));
  var s = '';

  LAND.forEach(function(item){
    var name=item[0], pts=item[1], lab=item[2];
    s+='<path class="land" d="M'+pts.map(function(p){return X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1);}).join('L')+'Z"/>';
    if(showLabels && lab && name){
      var cx=pts.reduce(function(a,p){return a+X(p[0]);},0)/pts.length;
      var cy=pts.reduce(function(a,p){return a+Y(p[1]);},0)/pts.length;
      s+='<text class="clabel" x="'+cx.toFixed(1)+'" y="'+cy.toFixed(1)+'">'+name+'</text>';
    }
  });
  if(showLabels){
    s+='<text class="clabel" x="'+X(176.5).toFixed(1)+'" y="'+Y(-42).toFixed(1)+'">New Zealand</text>';
  }

  var sx=X(103.8), sy=Y(1.35);
  s+='<circle class="base" cx="'+sx+'" cy="'+sy+'" r="10"/>';
  s+='<circle cx="'+sx+'" cy="'+sy+'" r="3.2" fill="#1e3a2f"/>';
  // dropped clear of the Singapore pin cluster, which the de-overlap pass fans
  // out below the base marker
  s+='<text class="baselab" x="'+sx+'" y="'+(sy+44)+'">SINGAPORE · BASE</text>';

  var POS = opts.positions || PIN_XY;

  // Stages layer sits under the production pins: studios are context, the
  // productions are the headline. Rounded squares, never circles, so the two
  // layers stay apart in greyscale and in print.
  (opts.stages || []).forEach(function(st){
    var sp = POS[st.id] || { x:X(st.lng), y:Y(st.lat) };
    var visited = !!(st.visit && st.visit.visited);
    var half = 13;
    s+='<g class="stage'+(visited?' is-visited':' is-desk')+'" data-s="'+st.id+'" tabindex="0" role="button"'
      +' aria-label="'+(st.name+', '+st.city+'. '+(visited?'Visited in person':'Desk research'))+'">'
      +'<rect x="'+(sp.x-half).toFixed(1)+'" y="'+(sp.y-half).toFixed(1)+'" width="'+(half*2)+'" height="'+(half*2)+'" rx="5"/>'
      +'<text class="stagelab" x="'+sp.x.toFixed(1)+'" y="'+(sp.y+4).toFixed(1)+'">'+(st.mapLabel||'')+'</text>'
      +'</g>';
  });

  rows.forEach(function(d){
    var p=POS[d.title] || { x:X(d.lng), y:Y(d.lat) };
    var x=p.x, y=p.y, n=ns.get(d.title);
    var ang=(Math.atan2(x-sx,-(y-sy))*180/Math.PI+360)%360;
    s+='<g class="pin" data-t="'+d.title+'" data-st="'+d.status+'" style="--d:'+(ang/360*9).toFixed(2)+'s" tabindex="0" role="button" aria-label="'+(d.title+', '+d.city+', '+LABELS[d.status])+'">'+(d.status==='shooting'?'<circle class="halo" cx="'+x+'" cy="'+y+'" r="16" fill="none"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="16" fill="'+COLORS[d.status]+'"/>';
    s+='<text class="pinnum" x="'+x+'" y="'+(y+3.6)+'">'+n+'</text></g>';
  });

  // Watermark: baked into the SVG itself so it travels with any
  // screenshot or saved image, unlike an on-page caption that's easy
  // to crop out.
  s+='<text class="wm" x="12" y="'+(H-12)+'" text-anchor="start" font-family="Helvetica,Arial,sans-serif" font-size="11" letter-spacing="1" fill="#1e3a2f" fill-opacity="0.38">schurrsound.com/wild-track</text>';

  return s;
}

var api = { UPDATED:UPDATED, PIN_XY:PIN_XY, spreadPoints:spreadPoints, PIN_SEP:PIN_SEP, DATA:DATA, LAND:LAND, COLORS:COLORS, LABELS:LABELS, W:W, H:H, X:X, Y:Y, buildMapInner:buildMapInner };
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
} else {
  window.WildTrackMap = api;
}
})();
