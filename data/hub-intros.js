// Introductions for the section pages (/ports, /designers ...), shown between
// the heading and the grid of entries. [text](id) links to an entry of the same
// section; a target that starts with "/" is used as it stands.
// Every claim here has to be supported by the page it links to.
module.exports = {
  franchises: { list: 'All the series', text: [
    "A series is more than a row of numbered boxes. Some of these stayed close to one idea for decades, as [Tetris](tetris) did. Others changed completely: [Final Fantasy](final-fantasy) starts again with a new world and new people almost every time, and [Metal Gear](metal-gear) went from small overhead screens to something close to cinema.",
    "Each page follows a series from its first game, with the turns that mattered and the entries worth playing. If you are not sure where to begin, [Mario](mario), [Zelda](zelda) and [Castlevania](castlevania) show best how much a series can change and still feel like itself."] },
  sequels: { list: 'All the sequels', text: [
    "Most sequels give you the same game with new levels. The ones here did something harder and changed what the first game was. [Street Fighter II](street-fighter-ii) followed a game few people remember, and [Ultima IV](ultima-iv-quest-of-the-avatar) replaced the villain with a question about how to live.",
    "Each entry looks at what was kept, what was thrown away and why it worked. [Majora's Mask](majoras-mask) and [Resident Evil 2](resident-evil-2) are good ones to start with, because both had to follow a huge success and went about it in very different ways."] },
  ports: { list: 'All the comparisons', text: [
    "Before every machine could run the same game, a conversion was a work of its own. Somebody had to decide what to leave out when an arcade board full of custom chips had to fit into a home cartridge. Sometimes the result was a disaster, like [Pac-Man on the Atari 2600](pac-man-atari-2600), and sometimes, like [Space Invaders](space-invaders-2600) on the same console, it sold the machine.",
    "These pages put the versions of one game side by side. [Mortal Kombat](mortal-kombat) is the most famous case, because the difference between the two consoles was blood, and [Doom](doom) became the test that every new console had to pass."] },
  imports: { list: 'All the imports', text: [
    "For a long time some of the best games never left Japan. Players who wanted them paid import prices, bought adapters and played with a printed translation next to the television. This section is about those games and the people who went to that trouble.",
    "[Seiken Densetsu 3](seiken-densetsu-3-import) and [Final Fantasy V](final-fantasy-v-import) are the classic examples among role-playing games. [Radiant Silvergun](radiant-silvergun-import) and [Rondo of Blood](rondo-of-blood-import) show that it was not only about text, and [LSD: Dream Emulator](lsd-dream-emulator-import) is simply unlike anything else."] },
  regional: { list: 'All the differences', text: [
    "The same title on the box did not always mean the same game inside. Blood was removed, religious symbols disappeared, music was simplified because a chip was missing, and the numbers on the front did not always match.",
    "The entries compare the versions and explain who made the decision. [Final Fantasy's numbering](final-fantasy-numbering) is the one that confused most people, [Castlevania III](castlevania-iii-chip-music) lost part of its sound on the way to the West, and [Super Mario Bros. 2](super-mario-bros-2-localisations) was a different game altogether."] },
  'rom-hacks': { list: 'All the hacks and translations', text: [
    "Some players finish a game and put it away. Others open it up and change it. This section covers what they made: harder levels, new worlds built inside old ones, randomisers that shuffle every item, and translations of games that publishers had left in Japan.",
    "[The Mother 3 translation](mother-3-fan-translation) and [the one of Final Fantasy V](final-fantasy-v-rpge-translation) gave many people their first chance to read those stories in English. [Kaizo Mario World](kaizo-mario-world) went the other way and became famous for being cruel."] },
  bootlegs: { list: 'All the bootlegs', text: [
    "Not every cartridge had a licence, and in many countries most of them did not. This section is about pirate copies, multicarts, consoles that looked like something else, and games no official company would have agreed to.",
    "Some are funny, such as [Somari](somari), which puts Mario into Sonic's game. Some were serious business, such as [Tengen's Tetris](tengen-tetris), which ended in court. [Action 52](action-52) is remembered for its price and its quality, and [the Famiclones](famiclone-pirate-hardware) brought these games to millions of people Nintendo never sold to."] },
  cancelled: { list: 'All the cancelled games', text: [
    "Games are cancelled for ordinary reasons: the money runs out, the console is replaced, the lead designer leaves, or it is simply not good enough. What remains is a trailer, a few magazine pages and people who still wonder.",
    "[Sonic X-treme](sonic-xtreme-saturn) shows how a troubled project can hurt a whole console. [Star Fox 2](starfox-2-snes) was finished and then held back, and [StarCraft: Ghost](starcraft-ghost) faded away without a clear end. For games that were completed and never sold, see also [the lost games](/lost-games)."] },
  prototypes: { list: 'All the prototypes', text: [
    "A finished game hides its history. A prototype shows it: rooms that were later removed, a hero with a different face, a whole combat system that somebody decided to throw away.",
    "Some of these were shown at trade fairs, others leaked years later. [The \"hook man\" version of Resident Evil 4](resident-evil-4-hookman) looks like a different game, [Halo](halo-macworld-1999-reveal) was first presented to Mac owners, and [the 1996 Ocarina of Time](ocarina-of-time-spaceworld-96) gives a glimpse of a Zelda that never quite existed."] },
  'lost-games': { list: 'All the lost games', text: [
    "This is a section about games that got very close. Some were complete, some were reviewed or tested, and then they did not appear in the shops. A few turned up decades later on a forgotten cartridge or an old disc.",
    "[Bio Force Ape](bio-force-ape) was half a legend until a copy was found. [Resident Evil 1.5](resident-evil-1-5) was abandoned when it was well advanced, and [Thrill Kill](thrill-kill) was stopped by its own publisher. [The cancelled games](/cancelled) tell the stories of projects that ended earlier."] },
  'retro-revival': { list: 'All the revivals', text: [
    "The games here are newer than the rest of the archive. They are included because they answer a question the old ones raise: what is still good about this way of making games when nobody is forced to do it any more?",
    "[Cave Story](cave-story) was made by one person and showed many others that it could be done. [Shovel Knight](shovel-knight) follows the rules of the NES and breaks them when it helps, [Sonic Mania](sonic-mania) was made by fans who were given the real thing, and [Undertale](undertale) uses simple pictures to do something clever with the player."] },
  disappointments: { list: 'All the disappointments', text: [
    "A disappointment is not always a bad game. It is a game that people expected something else from. Some of the entries here were rushed, some were too ambitious, and a few were only unlucky enough to follow a masterpiece.",
    "[Daikatana](daikatana) was sold with a promise it could never keep. [E.T.](et-atari-2600) was made in five and a half weeks. [Zelda II](zelda-ii-adventure-of-link) is on the list for the opposite reason: it is an interesting game that was simply not the one people wanted."] },
  hardware: { list: 'All the chips and processors', text: [
    "The character of an old machine comes from a few pieces of silicon. They decided how many colours could be on the screen, how many objects could move at once, and what the music could sound like. Designers did not only work with these limits, they learned to use them.",
    "Start with [the Motorola 68000](motorola-68000) or [the Zilog Z80](zilog-z80), which appear in a surprising number of computers, consoles and arcade boards. [The Super FX](super-fx) shows another solution, a processor inside the cartridge, and [the Atari TIA](atari-tia) shows how little a console could begin with."] },
  'failed-consoles': { list: 'All the consoles that did not make it', text: [
    "Success in this business is rare, and failure is usually more instructive. The machines here were too expensive, too early, too late or badly explained, and sometimes all four.",
    "[The Virtual Boy](virtual-boy) is the most famous. [The 3DO](3do) was a good machine at a price few could pay, [the 32X](sega-32x) asked Sega's own customers to pay twice, and [the Neo Geo Pocket Color](neo-geo-pocket-color) was much better than its sales. Some of them have excellent games, which is another reason to look."] },
  'arcade-boards': { list: 'All the arcade boards', text: [
    "Behind every arcade cabinet there was a circuit board, and for many years it was far ahead of anything at home. Companies built families of these boards, so games that look related often share the same hardware.",
    "[Capcom's CPS-1](capcom-cps1) carried Street Fighter II, [Sega's Model 2](sega-model-2) made polygons with textures look natural, and [SNK's MVS](snk-neo-geo-mvs) let an arcade owner change the game by changing a cartridge. The pages explain what each board could do and which games were made for it."] },
  controllers: { list: 'All the controllers', text: [
    "You forget a good controller while you play, which makes it hard to notice how much thought went into it. The cross-shaped pad, the shoulder buttons and the second stick all had to be invented by somebody, and each of them changed the games that came afterwards.",
    "[The NES pad](nes-d-pad), [the Super NES controller](snes-controller) and [the DualShock](playstation-dualshock) form the main line. For the detours, look at [the Power Glove](power-glove), [the Intellivision disc](intellivision-disc-controller) and [the Sega Activator](sega-activator), which was supposed to read your kicks."] },
  peripherals: { list: 'All the accessories', text: [
    "Console makers have always hoped to sell one more box. Some of these accessories were needed for a single game, some tried to turn an old console into a new one, and some were really toys with a cable.",
    "[R.O.B.](rob-robotic-operating-buddy) helped to sell the NES and played only two games. [The Super Game Boy](super-game-boy) put handheld games on the television, [the Satellaview](satellaview) received games by satellite, and [the Steel Battalion controller](steel-battalion-controller) has forty-four buttons, pedals and levers, and came with one game."] },
  'sound-chips': { list: 'All the sound chips', text: [
    "Before games could play recordings, music had to be produced by a chip while the game was running. Each chip had its own voice, and people who grew up with one can still recognise it after two notes.",
    "[The SID](mos-sid-6581) gave the Commodore 64 its sound, [the YM2612](yamaha-ym2612) gave the Mega Drive its metallic bass, and [Sony's SPC700](sony-spc700) let the Super NES play short samples of real instruments. The entries explain how each one works and which composers used it best."] },
  'game-engines': { list: 'All the engines', text: [
    "At first every game was written from nothing. Then studios noticed that the part that draws the world and moves the characters could be used again, and later that it could be sold.",
    "[id Tech 1](id-tech-1) is the engine of Doom, [SCUMM](scumm) carried the LucasArts adventures, and [the Z-machine](z-machine) let Infocom sell one text adventure on many different computers. Tools such as [RPG Maker](rpg-maker) and [GameMaker](gamemaker-engine) then put the same idea into the hands of people without a studio."] },
  developers: { list: 'All the developers', text: [
    "These are the companies whose names meant something on a title screen. Some of them began far from video games: Nintendo made playing cards, and Sega supplied coin-operated machines to American bases.",
    "The pages cover how each company started, what it was best at and what became of it. [Nintendo](nintendo), [Sega](sega) and [Atari](atari) tell most of the history between them, while [Ultimate Play the Game](ultimate-play-the-game), [Compile](compile) and [Quintet](quintet) show what a small team could do. For origin stories, see also [the studios](/studios)."] },
  studios: { list: 'All the studios', text: [
    "This section is about beginnings. Behind most famous studios there is a small room, a few friends and a decision that looked unwise at the time.",
    "[id Software](id-software) started with people who were still employed somewhere else. [DMA Design](dma-design) went from Lemmings to Grand Theft Auto, [Treasure](treasure) was founded by people who had left Konami, and [Technōs Japan](technos-japan) began in a one-room apartment. The company histories are in [developers](/developers) and [publishers](/publishers)."] },
  designers: { list: 'All the designers', text: [
    "A game needs many people, but now and then you can recognise one person's way of thinking in it. These pages are about designers and directors whose games have that quality, and about the choices that made them.",
    "[Shigeru Miyamoto](shigeru-miyamoto) and [Sid Meier](sid-meier) are natural places to start. After that, try [Eugene Jarvis](eugene-jarvis), who made some of the most demanding arcade games, [Roberta Williams](roberta-williams), who designed the first graphic adventure, or [Jeff Minter](jeff-minter), who never made a game like anybody else's."] },
  publishers: { list: 'All the publishers', text: [
    "The publisher paid for the game, put it in a box and decided whether you would ever hear of it. Good ones gave developers time and a name. Others are remembered for rushed film licences and aggressive advertising.",
    "[Infocom](infocom) sold words when everybody else sold pictures. [Ocean](ocean-software) and [U.S. Gold](us-gold) filled British shops, [Mastertronic](mastertronic) made games cheap enough for pocket money, and [Acclaim](acclaim-entertainment) shows how far a company could get with licences, and how it ended."] },
  producers: { list: 'All the producers and executives', text: [
    "Not everyone who shaped these games could draw or write code. The people here ran companies, signed contracts, chose what to build and, quite often, argued with each other in public.",
    "[Hiroshi Yamauchi](hiroshi-yamauchi) ran Nintendo for more than fifty years, [Nolan Bushnell](nolan-bushnell) started Atari, and [Tom Kalinske](tom-kalinske) led Sega of America during its best years. [Henk Rogers](henk-rogers) has perhaps the best story of all, because it includes Moscow and Tetris."] },
  composers: { list: 'All the composers', text: [
    "Writing music for an early game meant working with three or four voices, very little memory and a tune that might be heard for hours. The people here made something lasting out of that, and many of them had to be programmers as well.",
    "[Koji Kondo](koji-kondo-composer) and [Nobuo Uematsu](nobuo-uematsu) are known all over the world. [Rob Hubbard](rob-hubbard) and [Martin Galway](martin-galway) were the stars of the Commodore 64, [Yuzo Koshiro](yuzo-koshiro) brought club music to the Mega Drive, and [Manami Matsumae](manami-matsumae) wrote nearly all the music of the first Mega Man."] },
  'pixel-artists': { list: 'All the artists', text: [
    "Some of these people placed every dot by hand. Others painted the pictures on the box, or drew the characters that somebody else then had to squeeze into a few pixels. All of them decided what we remember when we think of a game.",
    "[Mark Ferrari](mark-ferrari) worked wonders with a small number of colours, [Kazuko Shibuya](kazuko-shibuya) drew the sprites of Final Fantasy, and [Bob Wakelin](bob-wakelin) painted the covers of Ocean's games. [Rieko Kodama](rieko-kodama) began as an artist and went on to lead whole projects."] },
  'voice-actors': { list: 'All the voice actors', text: [
    "For years games had no voices at all, only beeps and boxes of text. When compact discs made speech possible, the first results were often dreadful, and it took some time before studios understood that this was work for actors.",
    "[Charles Martinet](charles-martinet) gave Mario a voice and [David Hayter](david-hayter) did the same for Solid Snake. [Jennifer Hale](jennifer-hale) has been in more games than most players realise, and [Tony Jay](tony-jay) brought a theatre voice to Legacy of Kain."] },
  characters: { list: 'All the characters', text: [
    "Many game characters look the way they do for practical reasons. Mario had his overalls and moustache before anybody decided he was a plumber, and Pac-Man is a very simple shape. The interesting part is how they became people we care about.",
    "The pages cover where each character came from and how they changed. [Mario](mario), [Sonic](sonic) and [Lara Croft](lara-croft) are the famous ones. [Dizzy](dizzy), [Bonk](bonk) and [Commander Keen](commander-keen) were heroes to people who owned a different machine."] },
  levels: { list: 'All the levels', text: [
    "A good level teaches you something without stopping to explain it. These pages take single stages from well-known games and look at them closely: what the player sees first, where the first mistake is likely to happen and what the designer wanted to follow from it.",
    "[World 1-1](smb-world-1-1) is the obvious place to begin, because so much was learned from it. [The Facility](goldeneye-facility) from GoldenEye and [Ocarina of Time's Water Temple](ocarina-of-time-water-temple) are for people who have strong feelings about them already, and [the Turbo Tunnel](battletoads-turbo-tunnel) is there for everybody it defeated."] },
  bossfights: { list: 'All the boss fights', text: [
    "A boss is an exam at the end of a level. The best ones ask you to use what you have just learned, and the really good ones surprise you while they do it.",
    "[Psycho Mantis](psycho-mantis-metal-gear-solid) is still the best trick anybody has played on a player with a controller. [Mike Tyson](mike-tyson-punch-out) is pure reaction, [the Yellow Devil](yellow-devil-mega-man) is a pattern to be learned by heart, and [Nemesis](nemesis-resident-evil-3) does not have the manners to wait at the end."] },
  endings: { list: 'All the endings', text: [
    "Fewer people see the end of a game than the beginning, so an ending is a gift to those who stayed. These pages describe them completely. If you still want to finish the game yourself, read them afterwards.",
    "[Link's Awakening](links-awakening-island-disappears) has one of the saddest, and it is on a small grey screen. [Chrono Trigger](chrono-trigger-multiple-endings) has many different ones, [Super Metroid](super-metroid-escape-samus-reveal) makes you run for it, and [Planescape: Torment](planescape-torment-ending) ends the way a good book does."] },
  difficulty: { list: 'All the hard games', text: [
    "Old games were often hard for a reason. In the arcade, a short game earned more coins, and at home a difficult one lasted longer. Some of the games here are hard but fair. Others are only hard.",
    "[Ninja Gaiden](ninja-gaiden-nes) and [Ghosts 'n Goblins](ghosts-n-goblins-nes) are the two names that always come up. [Ikaruga](ikaruga) is the best argument that difficulty can be beautiful, and [the dam in Teenage Mutant Ninja Turtles](tmnt-nes-dam) is remembered by nearly everyone who tried it."] },
  multiplayer: { list: 'All the multiplayer games', text: [
    "Playing together is older than playing alone: Pong needed two people. This section follows the idea from one shared screen to four controllers, then to computers joined by a cable, and finally to strangers on a telephone line.",
    "[Gauntlet](gauntlet-1985) put four players at one machine, [Doom](doom-1993-multiplayer) gave us the word deathmatch, and [GoldenEye](goldeneye-007-1997) divided a television into four. [Ultima Online](ultima-online-1997) and [Phantasy Star Online](phantasy-star-online-2000) show where it went next."] },
  competitive: { list: 'All the events and organisations', text: [
    "Tournaments did not begin with streaming. Atari filled halls for Space Invaders in 1980, and people have argued about high scores ever since. This section covers the championships, the record keepers and a few of the quarrels.",
    "[The Space Invaders Championship](space-invaders-championship-1980) and [the Nintendo World Championships](nintendo-world-championships-1990) are the best-known early ones. [Red Annihilation](red-annihilation-quake-1997) had a Ferrari as its prize, and [StarCraft in Korea](starcraft-korea-1998) made players into television stars."] },
  speedruns: { list: 'All the speedruns', text: [
    "A speedrun is a simple question, how fast can this game be finished, that turns out to have a very long answer. People have worked on some of these games for decades and still find something new.",
    "[Super Mario Bros.](super-mario-bros-any) is now a matter of single frames. [Ocarina of Time](ocarina-of-time-any) was taken apart so thoroughly that hardly any of the story remains, and [Super Mario 64](super-mario-64-16-star) is probably the easiest to enjoy as a spectator. The tricks themselves are explained in [speedrun techniques](/speedrun-techniques)."] },
  'speedrun-techniques': { list: 'All the techniques', text: [
    "To finish a game in a few minutes you need more than quick fingers. You need to know what the program does when it is asked something its authors never thought of. These pages explain the best-known tricks in plain language: what the player does, what goes on inside the game and how it was found.",
    "[The backwards long jump](sm64-blj) is the one most people have seen. [Wrong warping](oot-wrong-warp) in Ocarina of Time is harder to believe, and [hypertapping](tetris-hypertapping) is a reminder that fingers still matter. The records are in [speedruns](/speedruns)."] },
  'easter-eggs': { list: 'All the easter eggs', text: [
    "Programmers have been hiding things in games since the days when their employers would not print their names. Some eggs are signatures, some are private jokes, and some are whole levels.",
    "[Warren Robinett's room in Adventure](adventure-warren-robinett) is the famous early example. [The secret cow level](diablo-2-secret-cow-level) started as a rumour and became real, and [John Romero's head](doom2-romero-head) is hidden in the last boss of Doom II. Some of these need a code, and those are in [cheat codes](/cheat-codes)."] },
  'cheat-codes': { list: 'All the codes', text: [
    "Many codes were never meant for players. Developers used them to test a late level without playing the early ones, and then they stayed in the finished game, on purpose or by accident. Magazines and school playgrounds did the rest.",
    "[The Konami Code](konami-code-gradius) is the one that everybody can still recite, and [Contra](contra-30-lives) is where most people learned it. [IDDQD](doom-god-mode) belongs to PC players, and [the blood code](mortal-kombat-blood-code-genesis) caused more trouble than any other."] },
  glitches: { list: 'All the glitches', text: [
    "Sometimes a mistake makes a game better. Players find it, learn to repeat it, and after a while nobody wants it repaired. This section is about faults that became part of how a game is played.",
    "[Rocket jumping](rocket-jump-quake) began this way, and [the endless combos of Street Fighter II](infinite-combo-sf2) are another good example. [The Minus World](minus-world-smb) is only a curiosity, but a very famous one, and [the Donkey Kong kill screen](donkey-kong-kill-screen) puts an end to the game because a number does not fit. For faults that caused damage, see [famous bugs](/famous-bugs)."] },
  'famous-bugs': { list: 'All the bugs', text: [
    "Every program has mistakes in it. These are the ones with a history: they deleted files, spoiled a reputation, or created something the players liked more than the original plan.",
    "[MissingNo.](missingno-glitch-pokemon) is the friendliest. [The uninstaller of Myth II](myth-ii-uninstaller-recall) could wipe a hard disk, which was noticed only after 200,000 copies had been sent out, and [Big Rigs](big-rigs-broken-release) seems to consist of very little else. Mistakes that players turned to their advantage are in [glitches](/glitches)."] },
  magazines: { list: 'All the magazines', text: [
    "Before the web, a magazine once a month was how you knew anything at all. You read the reviews of games you would never own, typed in the listings and looked at one small screenshot for a very long time.",
    "[Crash](crash) and [Zzap!64](zzap-64) spoke for the Spectrum and the Commodore 64, [Nintendo Power](nintendo-power) belonged to the company it wrote about, and [Famitsu](famitsu) is still read in Japan. [Amiga Power](amiga-power) deserves a visit for its refusal to be polite."] },
  'cover-stories': { list: 'All the covers and issues', text: [
    "One issue of a magazine can preserve a moment better than a history book. It shows what people expected, what they were worried about and which game they thought would change everything.",
    "[The first Nintendo Power](nintendo-power-issue-1) and [the first Edge](edge-issue-1) are here, together with [the Sheng Long hoax](egm-sheng-long-hoax), an April joke that fooled readers in many countries, and [Oliver Frey's covers for Crash](crash-magazine-oliver-frey). The magazines themselves have [a section of their own](/magazines)."] },
  'ad-campaigns': { list: 'All the campaigns', text: [
    "Advertising tells you who a company thought you were. In the early eighties it was the whole family around the television. Ten years later it was a teenager who wanted to annoy his parents.",
    "[Genesis Does](genesis-does) is the famous attack on Nintendo, and [Blast Processing](sega-blast-processing) is the famous phrase that meant very little. [Segata Sanshiro](segata-sanshiro) sold the Saturn in Japan by throwing people about, and [Double Life](playstation-double-life) advertises games without once mentioning them."] },
  'box-art': { list: 'All the covers', text: [
    "When you could not see a game before buying it, the picture on the front had to do all the work. Some covers promised far more than the cartridge could deliver, and some gave a very good game a very bad start.",
    "[The American Mega Man](mega-man-nes-us) is the example everyone knows, and it deserves its reputation. [Phalanx](phalanx-snes-us) has an old man with a banjo on a game about spaceships. For covers that got it right, look at [Doom](doom-pc-1993) and [the gold Zelda box](legend-of-zelda-nes-us)."] },
  'cabinet-art': { list: 'All the cabinets', text: [
    "An arcade machine had a few seconds to stop somebody walking past. The painted sides, the lit sign at the top and the shape of the thing itself were all part of the game, and they are lost when it is played at home.",
    "[Space Invaders](space-invaders-upright) and [Pac-Man](pac-man-upright) show the painted age. [Tron](tron-upright) borrows the neon look of the film, [the Star Wars cockpit](star-wars-cockpit) lets you sit down inside it, and [Hang-On](sega-hang-on-ride-on) is a motorcycle you have to lean."] },
  packaging: { list: 'All the boxes', text: [
    "A game used to be an object. There might be a cloth map in the box, a metal ankh, a code wheel or a thick book, and it was quite normal to read all of it on the way home.",
    "[Infocom's feelies](infocom-feelies) are the best of all, with evidence and letters that belonged to the story. [Ultima IV](ultima-iv-feelies) followed the same idea, [Monkey Island's Dial-a-Pirate](monkey-island-dial-a-pirate) made copy protection almost pleasant, and [the SNES cardboard box](snes-cardboard-box) explains why complete copies are so rare."] },
  manuals: { list: 'All the manuals', text: [
    "The manual was where the story was. A cartridge had no room for much text, so the names, the maps and the reasons for the whole adventure were printed on paper, and a game made less sense without it.",
    "[The Legend of Zelda](legend-of-zelda-nes-manual) comes with a map that is still useful. [Wasteland](wasteland-paragraph-book) kept its best writing in a separate book, [EarthBound](earthbound-manual) came with a complete guide, and [Falcon 4.0](falcon-4-manual) needed three separate books."] },
  'strategy-guides': { list: 'All the guides', text: [
    "Somebody had to know where the last key was. Before the internet it was a telephone line, a friend's older brother or a book with maps on every page. The books are the ones we can still open.",
    "[Nintendo Power's Super Mario Bros. 3 guide](nintendo-power-super-mario-bros-3) filled a special issue. [EarthBound's](earthbound-players-guide-scratch-sniff) came with something to scratch and sniff, [the Ultimania books](final-fantasy-ultimania) are closer to encyclopaedias, and [GameFAQs](gamefaqs) is the free website that changed the whole business."] },
  merchandise: { list: 'All the merchandise', text: [
    "When a game became popular enough, it turned into other things: cartoons, breakfast cereal, a pop song, a film with real actors. Very little of it was good, and nearly all of it is interesting.",
    "[Pac-Man Fever](pac-man-fever-craze) was the first big wave. [The Super Mario Bros. film](super-mario-bros-film-1993) is famous for being strange, [the Pokémon cards](pokemon-trading-card-game) became as important as the games, and [the Nintendo cereal](nintendo-cereal-system) came in a box with two halves."] },
  comics: { list: 'All the comics', text: [
    "Comics had room for the things a cartridge had to leave out: conversations, jokes and a reason for the hero to be angry. Some were made in a hurry for a promotion. Others ran for years and had readers who never touched the game.",
    "[Archie's Sonic](sonic-archie) lasted longer than most of the consoles he appeared on. [The British Sonic the Comic](sonic-fleetway) was darker, [Super Mario Adventures](super-mario-adventures) was printed in Nintendo Power, and [the Doom comic](doom-comic-1996) is quoted by people who have never read it."] },
  soundtracks: { list: 'All the soundtracks', text: [
    "You can forget the plot of a game and still know the music twenty years later. The pages here look at whole soundtracks: who wrote them, what the machine allowed and what the music does while you play.",
    "[Chrono Trigger](chrono-trigger-ost) and [Final Fantasy VI](final-fantasy-vi-ost) are the great Super NES scores. [Streets of Rage 2](streets-of-rage-2-ost) sounds like a night club, [Super Metroid](super-metroid-ost) is often hardly music at all, and that is why it works. The people behind them are in [composers](/composers)."] },
  'sound-effects': { list: 'All the sounds', text: [
    "Most of these last less than a second. You know them anyway, and that is what makes them worth a page. A good effect tells you what has happened before your eyes do.",
    "[Mario's jump](mario-jump) and [Sonic's ring](sonic-ring) need no introduction. [The Space Invaders march](space-invaders-march) gets faster and takes your pulse with it, [the alert in Metal Gear Solid](metal-gear-solid-alert) still makes people freeze, and [Q*bert's swearing](qbert-swearing) is a speech chip talking nonsense."] },
  localization: { list: 'All the localisations', text: [
    "Bringing a game to another country is more than translation. Names were too long for the box, jokes did not travel, and what was harmless in one place was unacceptable in another. Often one person had a few weeks to deal with all of it.",
    "[Ted Woolsey's work at Square](ted-woolsey-square-translations) is still discussed line by line. [Zero Wing](zero-wing-all-your-base) became famous for getting it wrong, [Bionic Commando](bionic-commando-nazi-removal) shows what was removed, and [Persona](revelations-persona-americanization) shows how far a publisher could go."] },
  controversies: { list: 'All the controversies', text: [
    "Every few years somebody discovers that games are dangerous. Sometimes there was a real question behind the noise, about advertising, about age limits or about how people are treated. Sometimes there was only the noise.",
    "[Death Race](death-race-1976) was the first game to cause a public scandal. [The hearings of 1993](congressional-hearings-1993) led to the age ratings we still have in North America, [Hot Coffee](hot-coffee) was about something hidden on the disc, and [the Pokémon episode of 1997](pokemon-epilepsy-1997) sent children to hospital."] },
  'urban-legends': { list: 'All the legends', text: [
    "Somebody's cousin had always seen it. Rumours about games travelled easily, because nobody could prove them wrong without playing for another fifty hours. The entries tell each story and then say what is known.",
    "[Polybius](polybius) is the arcade machine that probably never existed. [Mew under the truck](mew-under-truck) cost a lot of children a lot of time, [Atari's buried cartridges](atari-et-burial) turned out to be true, and [Nuclear Gandhi](nuclear-gandhi) is a good example of a legend that sounds like a technical explanation."] },
  critics: { list: 'All the critics', text: [
    "Somebody had to invent the game review. The first people to write about games had no model to follow, and they had to decide what mattered: the graphics, the price, the fun, or something harder to describe.",
    "[Bill Kunkel](bill-kunkel) and [Arnie Katz](arnie-katz) started the first American magazine about video games. The others here belong to the generations that followed. Many of the titles they wrote for are described in [magazines](/magazines)."] },
  'sales-figures': { list: 'All the figures', text: [
    "Sales figures sound exact and seldom are. Companies counted what they sent to shops, not what people bought, and they liked to publish the good numbers. These pages give the best-known figures together with the story behind them.",
    "They are most useful side by side. [The hardware that did not make it](/failed-consoles) and [the platforms](/platforms) give the rest of the story."] },
  collections: { list: 'All the lists', text: [
    "A list is an invitation to disagree. These were put together to answer the question people ask most often about an old console or a kind of game: where should I start? Each entry says why the game is there, and each list ends with a few more that nearly made it.",
    "If you have a machine in mind, begin with [the Super NES](snes-defining-games), [the Mega Drive](genesis-defining-games) or [the Game Boy](essential-game-boy-games). If you want something you may not have heard of, try [the forgotten masterpieces](forgotten-masterpieces). There are longer lists for one kind of game on one machine under [platforms](/platforms)."] },
  genres: { list: 'All the genres', text: [
    "Nobody planned the genres. Somebody made a game that worked, others made one like it, and after a few years there was a name for it. Some of the names are strange when you look at them closely: [roguelikes](roguelike) are called after a single game from 1980.",
    "Each article follows one kind of game from its beginnings, with the titles that changed it and a list of every example in the archive. [Shoot 'em ups](shoot-em-up) have the longest history, [platform games](platformer) the most familiar heroes, and [real-time strategy](real-time-strategy) is one of the few whose beginnings can be followed almost step by step."] },
  decades: { list: 'All the decades', text: [
    "It took about twenty years to get from a laboratory to the living room, and only another twenty to get from [Pong](/games/pong) to a world you could walk around in. Taking ten years at a time makes it easier to see how quickly things moved, and how often they went wrong.",
    "[The 1970s](1970s) belong to the arcade, [the 1980s](1980s) to home computers and the NES, and [the 1990s](1990s) to the step from flat pictures to 3D. If you would rather look at a single year, there is [a page for each one](/years)."] },
  timeline: { list: 'Year by year', text: [
    "This is the short version: the games, machines and events that changed the direction of things, in the order in which they happened. It leaves out far more than it includes.",
    "For the longer version, [the decades](/decades) tell the story in chapters, [the year pages](/years) list every game in the archive, and [the essays](/essays) explain why some of these moments mattered so much."] },
};
