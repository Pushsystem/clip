# บอสหมู ซีซั่น 2 — Paper Pop-up Book

Four 30-second vertical episodes (1080×1920, 30 fps), Thai narration and subtitles. Each episode is a pop-up book on a walnut desk: the cover opens, spread 1 sets up the joke, a page turn (filmed from a 3/4 side angle) reveals the punchline spread.

Season theme: one ordinary day in the boss's life, 8 episodes (morning to bedtime).

| EP | Title | Spread 1 | Page turn → Spread 2 |
|---|---|---|---|
| 1 | บอสเข้าครัว | egg in shell and all, knob to MAX, smoke, alarm | food from a delivery app, a five-star "own cooking" review |
| 2 | ไปทำงาน | luxury car, a kilometre of traffic, the boss runs past the jam | the office door is shut: today is Sunday |
| 3 | ประชุมเช้า | "no sleeping in meetings", an hour of charts, the staff nod off | the first one asleep is the boss; the staff tiptoe out |
| 4 | พักเที่ยง | famous chicken-rice queue, the VIP sign, the house rule: VIP to the back | sold out at his turn; instant noodles |
| 5 | ประชุมออนไลน์ตอนบ่าย | suit on top for the camera, the 20-20-20 rule, "move often" | he stands up: pyjama trousers on screen |
| 6 | แวะซูเปอร์ฯ | one carton of milk planned, a hungry boss, the GDA label and WHO sugar fact | a cart of snacks at home, and no milk |
| 7 | วันซักผ้า | half a box of detergent, a room of foam, the dose-by-label fact | a red sock turns everything pink; "pink looks good too" |
| 8 | เข้านอน (season close) | "just one look" at the phone until 2 a.m., the screen and bedroom facts | five alarms at once; goodbye, the book closes |

Supporting cast (EP2–4): paper animals in work clothes (common/art.js drawCritter, common/cast.js).

Shared engine: common/ (core.js film(), art.js cut-paper drawing, mix.py sound, build.sh). Build: `sh common/build.sh epN`.
