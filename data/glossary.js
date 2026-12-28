'use strict';

module.exports = [
  {
    id: 'shmup',
    sources: [
      { title: 'Shoot ’em up', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Shoot_%27em_up' },
    ],
    term: 'SHMUP',
    category: 'Genre',
    definition: 'A contraction of "shoot \'em up," a SHMUP is a game in which the player controls a vehicle or character that moves through a field of enemy fire, shooting back to survive. The genre divides into fixed shooters (Space Invaders, Galaga), vertical scrollers (Xevious, 1942), horizontal scrollers (R-Type, Gradius), and "bullet hell" or danmaku games (Touhou, Ikaruga), where the screen is flooded with elaborate patterns of projectiles that demand memorisation and precise movement.',
    examples: ['Galaga (1981)', 'R-Type (1987)', 'Ikaruga (2001)'],
  },
  {
    id: 'metroidvania',
    sources: [
      { title: 'Metroidvania', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Metroidvania' },
    ],
    term: 'Metroidvania',
    category: 'Genre',
    definition: 'A portmanteau of Metroid and Castlevania (specifically Castlevania: Symphony of the Night), describing a subgenre of action-platformer built around a large, interconnected map where progress is gated by specific abilities or items acquired during play. The player backtracks through previously explored areas as new powers open routes that were inaccessible on the first pass, rewarding thorough exploration and map literacy.',
    examples: ['Super Metroid (1994)', 'Castlevania: Symphony of the Night (1997)', 'Hollow Knight (2017)'],
  },
  {
    id: 'roguelike',
    sources: [
      { title: 'Roguelike', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Roguelike' },
    ],
    term: 'Roguelike',
    category: 'Genre',
    definition: 'A genre derived from Rogue (1980), characterised by procedurally generated dungeons, permadeath (losing all progress on death), and turn-based tile movement. The Berlin Interpretation — a community-defined set of criteria — codifies the "true roguelike": ASCII or simple tile graphics, grid-based movement, and complex systems that interact in unpredictable ways. Every run generates a different dungeon layout, making mastery a function of systems knowledge rather than level memorisation.',
    examples: ['Rogue (1980)', 'NetHack (1987)', 'Angband (1990)'],
  },
  {
    id: 'roguelite',
    sources: [
      { title: 'Roguelike', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Roguelike' },
    ],
    term: 'Roguelite',
    category: 'Genre',
    definition: 'A game that borrows roguelike elements — procedural generation, run-based structure, and permadeath — but relaxes the strict Berlin Interpretation criteria, often incorporating persistent unlocks, real-time action rather than turn-based movement, or meta-progression that carries across deaths. The roguelite is commercially dominant over the "pure" roguelike; games like Hades and Dead Cells use procedural generation to create replayability while allowing players to permanently strengthen their character between runs.',
    examples: ['Dead Cells (2018)', 'Hades (2020)', 'Spelunky (2008)'],
  },
  {
    id: 'soulslike',
    sources: [
      { title: 'Soulslike', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Soulslike' },
    ],
    term: 'Soulslike',
    category: 'Genre',
    definition: 'A subgenre of action RPG defined by the design philosophy introduced in Demon\'s Souls (2009) and refined in Dark Souls (2011): high difficulty calibrated around pattern recognition, sparse and cryptic narrative delivered through item descriptions and environmental storytelling, and a resource-loss mechanic that punishes death without ending the run. The term is now applied broadly to any game sharing this difficulty philosophy and feedback loop.',
    examples: ['Dark Souls (2011)', 'Bloodborne (2015)', 'Elden Ring (2022)'],
  },
  {
    id: 'beat-em-up',
    sources: [
      { title: 'Beat ’em up', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Beat_%27em_up' },
    ],
    term: 'Beat-em-up',
    category: 'Genre',
    definition: 'Also known as a "brawler," the beat-em-up is a genre in which one or two players advance through linear stages by defeating waves of enemies using melee combat. The genre reached its commercial peak in the early 1990s arcade and 16-bit era with titles like Streets of Rage and Final Fight. A defining characteristic is the ability to pick up and throw objects and enemies, combined with a limited move set that becomes more expressive through timing and combination.',
    examples: ['Double Dragon (1987)', 'Final Fight (1989)', 'Streets of Rage 2 (1992)'],
  },
  {
    id: 'run-and-gun',
    sources: [
      { title: 'Shooter game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Shooter_game' },
    ],
    term: 'Run-and-gun',
    category: 'Genre',
    definition: 'A side-scrolling action genre in which a player-controlled character moves forward through levels while shooting horizontally and jumping over obstacles, maintaining constant forward momentum under relentless enemy pressure. Contra (1987) established the genre\'s definitive template: large humanoid characters, multi-directional aiming, and screen-filling bosses. The genre is closely related to the SHMUP but distinguishes itself through on-foot ground-based movement rather than vehicle flight.',
    examples: ['Contra (1987)', 'Metal Slug (1996)', 'Gunstar Heroes (1993)'],
  },
  {
    id: 'arcade-perfect',
    sources: [
      { title: 'Arcade video game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Arcade_video_game' },
    ],
    term: 'Arcade-perfect',
    category: 'Culture',
    definition: 'A term used in the 1980s and 1990s to describe a home console or computer port of an arcade game that replicated the original with no visible compromises in graphics, sound, or gameplay. True arcade-perfect ports were extremely rare before the PlayStation and Saturn era due to the hardware gap between arcade boards (which often used proprietary, expensive components) and consumer hardware. The phrase was frequently misused in marketing to describe ports with significant downgrades.',
    examples: ['Neo Geo AES games (the same hardware as the arcade MVS)', 'Marvel vs. Capcom 2 (Dreamcast, 2000)'],
  },
  {
    id: 'blast-processing',
    sources: [
      { title: 'Blast processing', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Blast_processing' },
    ],
    term: 'Blast Processing',
    category: 'Hardware',
    definition: 'A marketing term coined by Sega of America in 1992 to advertise the Sega Genesis\'s CPU speed advantage over the Super Nintendo. The Genesis\'s Motorola 68000 ran at 7.67 MHz versus the SNES\'s 3.58 MHz, a real but contextually limited difference; the SNES compensated with superior graphics hardware including Mode 7 and larger colour palettes. "Blast Processing" became one of gaming\'s most enduring examples of technically-grounded-but-misleading marketing, and is now used ironically to describe any vague hardware claim.',
    examples: ['Sega Genesis marketing campaigns (1992–93)', 'Sonic the Hedgehog series'],
  },
  {
    id: 'mode-7',
    sources: [
      { title: 'Mode 7', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Mode_7' },
    ],
    term: 'Mode 7',
    category: 'Hardware',
    definition: 'A graphics mode exclusive to the Super Nintendo that affine-transforms a flat tile layer — rotating, scaling, and translating it in real time to create the illusion of a 3D plane. Mode 7 does not produce true 3D geometry; it projects a 2D layer at an angle, producing the perspective effect used in F-Zero\'s racing surface, Super Mario Kart\'s track, and the world map in Final Fantasy VI. The Sega Genesis had no hardware equivalent, making it a key SNES differentiator.',
    examples: ['F-Zero (1990)', 'Super Mario Kart (1992)', 'Pilotwings (1990)'],
  },
  {
    id: 'sprite-scaling',
    sources: [
      { title: 'Sprite (computer graphics)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sprite_(computer_graphics)' },
    ],
    term: 'Sprite scaling',
    category: 'Hardware',
    definition: 'The hardware ability to resize a sprite in real time, enlarging or shrinking it to simulate depth or produce special effects. Early arcade hardware like Sega\'s Super Scaler boards (OutRun, After Burner) used dedicated scaling chips to create the illusion of 3D movement by enlarging approaching sprites and shrinking receding ones. The technique was computationally expensive on home hardware; its quality was often a key differentiator between console ports of scaling-intensive arcade games.',
    examples: ['OutRun (Sega, 1986)', 'After Burner (Sega, 1987)', 'Space Harrier (Sega, 1985)'],
  },
  {
    id: 'parallax-scrolling',
    sources: [
      { title: 'Parallax scrolling', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Parallax_scrolling' },
    ],
    term: 'Parallax scrolling',
    category: 'Technical',
    definition: 'A technique in 2D games where multiple background layers scroll at different speeds to create an illusion of depth. Objects depicted as distant move slowly while objects depicted as near move quickly, mimicking the parallax effect observed when looking out a moving vehicle\'s window. The SNES and Genesis both supported multi-layer parallax; games like Sonic the Hedgehog and Super Metroid used it extensively to give flat environments a sense of spatial dimensionality.',
    examples: ['Sonic the Hedgehog (1991)', 'Super Metroid (1994)', 'Streets of Rage 2 (1992)'],
  },
  {
    id: 'chiptune',
    sources: [
      { title: 'Chiptune', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Chiptune' },
    ],
    term: 'Chiptune',
    category: 'Culture',
    definition: 'Music created using the sound synthesis hardware of vintage game consoles or computers — typically the NES APU, the Commodore 64\'s SID chip, the Game Boy\'s DMG sound chip, or the Sega Genesis\'s YM2612. In its original context, chiptune simply described game music composed within hardware constraints. As an active musical genre, chiptune encompasses contemporary artists who compose original music on vintage hardware or software emulations, treating the aesthetic limitations of old sound chips as compositional tools.',
    examples: ['Rob Hubbard (C64)', 'Koji Kondo (NES)', 'Chipzel — Super Hexagon soundtrack'],
  },
  {
    id: 'tracker-music',
    sources: [
      { title: 'Music tracker', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Music_tracker' },
    ],
    term: 'Tracker music',
    category: 'Technical',
    definition: 'Music composed in a "tracker" — software that presents music as a vertical pattern grid where each column represents a channel and each row represents a unit of time. The format originated with Ultimate Soundtracker on the Amiga in 1987 and became the dominant method for composing music on the Amiga, and later for PC demo scene productions. MOD, S3M, XM, and IT are common tracker file formats; tracker music is notable for embedding both the composition and the instrument samples in a single small file.',
    examples: ['Amiga demo scene (1987–1995)', 'Unreal Tournament soundtrack (1999)', 'Fast Tracker II (PC, 1994)'],
  },
  {
    id: 'cheat-code',
    sources: [
      { title: 'Cheating in video games', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cheating_in_video_games' },
    ],
    term: 'Cheat code',
    category: 'Culture',
    definition: 'An input sequence — typically entered on a title screen, pause menu, or controller — that unlocks hidden functionality in a game: extra lives, invincibility, level select, or debug tools. Cheat codes originated as developer shortcuts for testing and were frequently left active in retail releases. Their golden era was the late 1980s to mid-2000s, before persistent online connectivity made server-side validation practical. Gaming magazines and schoolyard oral tradition were the primary distribution mechanisms.',
    examples: ['Konami Code (Contra, 1988)', 'ABACABB blood code (Mortal Kombat Genesis, 1993)', 'IDKFA (Doom, 1993)'],
  },
  {
    id: 'easter-egg',
    sources: [
      { title: 'Easter egg (media)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Easter_egg_(media)' },
    ],
    term: 'Easter egg',
    category: 'Culture',
    definition: 'A hidden message, feature, image, or joke embedded in a game (or other software) by its developers, discoverable only through non-obvious actions the game does not document. Atari applied the term to Warren Robinett\'s hidden room in Adventure (Atari 2600, 1980), where his name appeared after an elaborate sequence of steps; earlier hidden credits exist, such as in Video Whizball (1978), but Adventure\'s made the practice famous. Easter eggs differ from cheat codes in that they typically have no gameplay function — they exist purely as developer self-expression or tributes.',
    examples: ['Adventure (Atari 2600, 1980)', 'John Romero\'s head hidden behind the Icon of Sin (Doom II, 1994)', 'The Secret Cow Level (Diablo II, 2000)'],
  },
  {
    id: 'demo-scene',
    sources: [
      { title: 'Demoscene', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Demoscene' },
    ],
    term: 'Demo scene',
    category: 'Culture',
    definition: 'A subculture of programmers, artists, and musicians who create "demos" — non-interactive audio-visual programs designed to showcase technical skill on constrained hardware. The demo scene originated in the Amiga and Commodore 64 communities of the mid-1980s and produced some of the most technically impressive programming of the era, achieving real-time 3D rendering, audio synthesis, and visual effects that commercial games could not match. Demo parties such as Assembly (Finland) and Revision (Germany) remain active annual events.',
    examples: ['Second Reality (Future Crew, PC, 1993)', 'State of the Art (Spaceballs, Amiga, 1992)', 'fr-08: .the .product (Farbrausch, 2000)'],
  },
  {
    id: 'cracktro',
    sources: [
      { title: 'Crack intro', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Crack_intro' },
    ],
    term: 'Cracktro',
    category: 'Culture',
    definition: 'A short animated introduction screen prepended to a pirated game by the cracking group responsible for removing its copy protection. Cracktros served as calling cards for groups competing for prestige within the demo scene\'s adjacent piracy subculture, displaying the group\'s name with as much graphical and musical flair as possible. Many cracktro coders went on to join legitimate demo groups; the aesthetic vocabulary of the cracktro — scrolling text, plasma effects, tracker music — directly influenced the broader demo scene.',
    examples: ['Fairlight cracktros (Amiga, 1988–1992)', 'Razor 1911 cracktros (PC, 1990s)'],
  },
  {
    id: 'speedrun',
    sources: [
      { title: 'Speedrun', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Speedrun' },
    ],
    term: 'Speed run',
    category: 'Culture',
    definition: 'A playthrough of a game completed in the fastest possible real-world time, often exploiting glitches, sequence breaks, and optimised movement that fall outside the game\'s intended play path. Speedrunning has a formal competitive infrastructure: Speedrun.com tracks world records across thousands of games in multiple categories (Any%, 100%, Glitchless). Charity marathons like Awesome Games Done Quick have made speedrunning a broadcast spectacle, with runs routinely watched by hundreds of thousands of viewers.',
    examples: ['Super Mario Bros. (Any% sub-5 minutes)', 'The Legend of Zelda: Ocarina of Time', 'Mega Man 2'],
  },
  {
    id: 'tas',
    sources: [
      { title: 'Tool-assisted speedrun', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tool-assisted_speedrun' },
    ],
    term: 'TAS (Tool-Assisted Speedrun)',
    category: 'Culture',
    definition: 'A recorded game playthrough created using emulator tools that allow frame-by-frame input editing, save-state rewinding, and slow-motion — producing a theoretically perfect run that no human could execute in real time. TAS runs demonstrate the absolute performance ceiling of a game; they reveal glitches and routes that human speedrunners then study and attempt to replicate partially under normal conditions. TASVideos.org is the central archive for the format. TAS runs are clearly labelled as tool-assisted and are not considered legitimate human records.',
    examples: ['Super Mario Bros. (TAS sub-5 minutes)', 'Pokémon Red (TAS)', 'Mega Man 2 (TAS)'],
  },
  {
    id: 'glitch-hunting',
    sources: [
      { title: 'Glitch', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glitch' },
    ],
    term: 'Glitch hunting',
    category: 'Culture',
    definition: 'The practice of systematically searching a game for programming errors that produce unintended behaviour — out-of-bounds movement, memory corruption, frame-perfect collision bypasses, or duplication exploits. Glitch hunters use emulator debugging tools, memory viewers, and frame-advance to isolate the exact conditions that trigger an error. Their discoveries feed directly into speedrunning routes and TAS improvements, and have produced some of the most technically sophisticated community documentation in gaming.',
    examples: ['Super Mario 64 (16-star and 0-star routes)', 'The Legend of Zelda: Ocarina of Time (Wrong Warp)', 'Final Fantasy VII (W-Item duplication)'],
  },
  {
    id: 'hitbox',
    sources: [
      { title: 'Hitbox', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hitbox' },
    ],
    term: 'Hitbox',
    category: 'Design',
    definition: 'The invisible geometric shape — usually a rectangle or series of rectangles — attached to a character or object that the game\'s collision detection uses to determine whether two objects have made contact. A hitbox may be smaller or larger than the character\'s visible sprite; deliberately undersized hitboxes on player characters make them easier to control in dense environments, while fighting games use separate hitboxes for attack and vulnerability zones to allow aggressive "active frames" without immediate counter-vulnerability.',
    examples: ['Street Fighter II (attack vs. hurtbox distinction)', 'Touhou (small player hitbox by design)', 'Super Meat Boy'],
  },
  {
    id: 'frame-data',
    sources: [
      { title: 'Fighting game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fighting_game' },
    ],
    term: 'Frame data',
    category: 'Design',
    definition: 'Numerical data describing how many frames each action in a game requires, typically expressed as startup frames (before the action is active), active frames (when it can hit), and recovery frames (during which the character is vulnerable). Frame data is most critically important in fighting games, where the difference of one or two frames determines whether a combo is possible and whether a move is "safe on block." Public frame-data spreadsheets and in-game training modes now expose this data officially; before internet resources, it was extracted by frame-counting VHS recordings.',
    examples: ['Street Fighter series', 'Tekken series', 'Super Smash Bros. Melee (community-documented)'],
  },
  {
    id: 'input-lag',
    sources: [
      { title: 'Input lag', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Input_lag' },
    ],
    term: 'Input lag',
    category: 'Technical',
    definition: 'The total delay between a player pressing a button and the corresponding action appearing on screen. Input lag accumulates from multiple sources: the controller\'s wireless or wired latency, the console\'s processing time, the display\'s internal image-processing pipeline, and the game\'s own input polling rate. Competitive players and speedrunners typically use CRT monitors or modern displays with "game mode" enabled to minimise lag; the difference between 1 frame (~16ms) and 4 frames (~66ms) of lag is perceptible and affects timing-critical gameplay.',
    examples: ['CRT monitors (near-zero display lag)', 'Modern LED TVs with game mode disabled (often 3–8 frames)', 'Tekken 8 online play'],
  },
  {
    id: 'scan-lines',
    sources: [
      { title: 'Scan line', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Scan_line' },
    ],
    term: 'Scan lines',
    category: 'Hardware',
    definition: 'The horizontal dark lines visible on CRT televisions between rows of phosphor pixels, produced by the electron beam\'s discrete scan pattern. Scan lines are a physical property of CRT display technology, not an artistic choice; they became aesthetically associated with retro games because all games before the early 2000s were designed to be displayed on CRTs. Modern displays render each pixel at full brightness without gaps, which some players find harsher than the soft, scan-line-filtered image that developers originally intended.',
    examples: ['Any game designed for CRT display (1970s–2000s)', 'RetroArch CRT-Royale shader'],
  },
  {
    id: 'crt-filter',
    sources: [
      { title: 'Cathode-ray tube', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cathode-ray_tube' },
    ],
    term: 'CRT filter',
    category: 'Technical',
    definition: 'A software post-processing effect applied to retro game emulation to simulate the visual characteristics of a CRT television: scan lines, phosphor glow, slight geometry curvature, and colour bleed between adjacent pixels. CRT filters range from simple scan-line overlays to sophisticated GPU shaders (such as CRT-Royale and CRT-Geom) that model the physics of aperture grille and shadow mask CRT panels. Many pixel-art games were designed with CRT display in mind, and their low-resolution sprites rely on colour bleed to produce smooth gradients.',
    examples: ['RetroArch CRT shaders', 'Analogue Pocket display options', 'Nintendo Switch Online NES and SNES apps (CRT display mode)'],
  },
  {
    id: 'emulation',
    sources: [
      { title: 'Video game console emulator', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Video_game_console_emulator' },
    ],
    term: 'Emulation',
    category: 'Technical',
    definition: 'Software that replicates the hardware behaviour of one computing system on another, allowing software designed for the original system to run unmodified on different hardware. Game console emulators model the CPU, memory bus, graphics processor, sound hardware, and input systems of the target machine. High-accuracy emulators like Higan (Super Nintendo) and Mesen (NES) prioritise exact hardware reproduction over performance, while others optimise for playability. Emulation is legally and ethically complex: the software is generally legal, while distributing copyrighted ROMs is not.',
    examples: ['Higan / bsnes (SNES)', 'Dolphin (GameCube / Wii)', 'MAME (arcade hardware)'],
  },
  {
    id: 'rom',
    sources: [
      { title: 'ROM image', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/ROM_image' },
    ],
    term: 'ROM',
    category: 'Technical',
    definition: 'Read-Only Memory — in gaming contexts, a digital file containing an exact binary copy of a game cartridge\'s ROM chips. A ROM file preserves the complete software content of a cartridge and can be loaded by an emulator to run the game on modern hardware. The legal status of ROM files is contested: dumping a ROM from a cartridge you own occupies a legal grey area, and distributing or downloading ROMs of games still under copyright is infringement in most jurisdictions. Preservation organisations argue ROMs are essential for archiving games that are no longer commercially available.',
    examples: ['NES ROM files (.nes)', 'Super Nintendo ROMs (.smc, .sfc)', 'Game Boy ROMs (.gb, .gbc)'],
  },
  {
    id: 'iso',
    sources: [
      { title: 'Optical disc image', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Optical_disc_image' },
    ],
    term: 'ISO',
    category: 'Technical',
    definition: 'A disc image file — a binary copy of an optical disc (CD, DVD, or Blu-ray) stored as a single file. In gaming, ISO files are ROM equivalents for CD-based and DVD-based consoles: PlayStation, Sega Saturn, Dreamcast, GameCube, and PlayStation 2 games are commonly distributed as ISO or related formats (BIN/CUE, GDI, CHD). The name derives from the ISO 9660 filesystem standard for CD-ROMs. ISOs are larger than cartridge ROMs due to disc capacity; a PlayStation 2 game ISO can be several gigabytes.',
    examples: ['PlayStation ISOs (.bin/.cue)', 'Dreamcast images (.gdi)', 'GameCube ISOs (.iso)'],
  },
  {
    id: 'save-state',
    sources: [
      { title: 'Saved game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saved_game' },
    ],
    term: 'Save state',
    category: 'Technical',
    definition: 'An emulator feature that captures a complete snapshot of the emulated hardware\'s state — CPU registers, RAM contents, GPU state, audio buffers — to a file, allowing the player to restore that exact moment at any time. Save states are not a feature of original hardware; they exist only in emulation. They are invaluable for preservation testing and TAS creation, and controversial for casual play: they enable progression through games originally designed around lives-and-continues pressure but fundamentally alter the difficulty contract those games were built on.',
    examples: ['RetroArch (universal save state system)', 'PCSX2 (PlayStation 2 emulator)', 'TAS creation on any emulator platform'],
  },
  {
    id: 'soft-reset',
    sources: [
      { title: 'Reboot (computing)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Reboot_(computing)' },
    ],
    term: 'Soft reset',
    category: 'Technical',
    definition: 'A soft reset returns a game or console to its initial startup state via software — typically by pressing a specific button combination on the controller — without cutting power to the hardware. Many SNES games accept L + R + Start + Select pressed together as a soft reset. Soft resets were important before battery saves became universal, as they allowed quick restarts without physical manipulation of the hardware. In speedrunning, the soft reset is used to restart a run without the full console boot sequence, saving several seconds.',
    examples: ['Common SNES soft reset: L + R + Start + Select', 'GBA soft reset: A + B + Start + Select', 'Speedrunning restarts'],
  },
  {
    id: '1cc',
    sources: [
      { title: 'Arcade video game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Arcade_video_game' },
    ],
    term: '1-CC (One Credit Clear)',
    category: 'Culture',
    definition: 'Completing an arcade game from start to finish using only a single credit — the original condition for which arcade games were balanced and the measure of mastery in Japanese arcade culture. 1-CC challenges are significantly harder than continue-assisted clears because arcade games were deliberately designed to consume quarters; a 1-CC requires knowing every enemy pattern, managing health deliberately, and not wasting a life on avoidable damage. In Japan, 1-CC achievement is documented in arcade rankings and gaming magazines and carries substantial prestige.',
    examples: ['Gradius (1985)', 'Dodonpachi (1997)', 'Progear (2001)'],
  },
  {
    id: 'kusoge',
    sources: [
      { title: 'Kusoge', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kusoge' },
    ],
    term: 'Kusoge',
    category: 'Culture',
    definition: 'A Japanese compound word combining "kuso" (crap) and "ge" (short for "game"), meaning a game of exceptionally poor quality. Unlike a simple bad game, a kusoge typically has a quality so entertainingly terrible that it becomes worth experiencing ironically — a Japanese analogue to "so bad it\'s good." Famicom-era Japan produced a notable catalogue of rushed kusoge, and the term has been adopted by Western retro gaming communities. Certain kusoge, like Big Rigs: Over the Road Racing, have developed cult followings precisely because of their brokenness.',
    examples: ['Bible Adventures (NES, 1991)', 'Big Rigs: Over the Road Racing (PC, 2003)', 'Takeshi no Chousenjou (Famicom, 1986)'],
  },
  {
    id: 'hidden-character',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Hidden character',
    category: 'Design',
    definition: 'A playable character in a game — typically a fighting game or sports game — who does not appear in the standard character select screen and must be unlocked through specific conditions or codes. Hidden characters create long-term engagement beyond the main roster and reward dedicated players with exclusive content. The practice was popularised by Mortal Kombat\'s secret opponent Reptile (1992), and became a key feature of fighting games through the 1990s. Unlockable characters were largely replaced by DLC characters in the online era.',
    examples: ['Akuma in Super Street Fighter II Turbo (1994)', 'Reptile in Mortal Kombat (1992)', 'Ness in Super Smash Bros. (1999)'],
  },
  {
    id: 'konami-code',
    sources: [
      { title: 'Konami Code', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Konami_Code' },
    ],
    term: 'Konami Code',
    category: 'Culture',
    definition: 'The input sequence Up, Up, Down, Down, Left, Right, Left, Right, B, A — created by Konami programmer Kazuhisa Hashimoto as a personal testing shortcut during the NES port of Gradius (1986) and left in the final cartridge when it was noticed too late to remove safely. Its most famous implementation is in Contra (1988), where it grants 30 lives and enabled millions of players to finish an otherwise brutal game. The code has been reused in many Konami games and has spread far beyond gaming into websites, films, and cultural references as a universal shorthand for secret knowledge.',
    examples: ['Gradius (NES, 1986)', 'Contra (NES, 1988)', 'Teenage Mutant Ninja Turtles III (NES, 1991)'],
  },
  {
    id: 'kill-screen',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Kill screen',
    category: 'Technical',
    definition: 'A stage or level that cannot be completed, or that crashes the game, because the program was never designed to reach it — usually because a counter overflows. Arcade games of the early 1980s assumed nobody would play long enough to find out. Pac-Man\'s 256th maze draws garbage over half the screen when the level counter overflows, and Donkey Kong ends on level 22 when Mario\'s bonus timer runs out almost immediately.',
    examples: [
      'Pac-Man (1980) — level 256',
      'Donkey Kong (1981) — level 22',
    ],
  },
  {
    id: 'sprite-flicker',
    sources: [
      { title: 'Sprite (computer graphics)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sprite_(computer_graphics)' },
    ],
    term: 'Sprite flicker',
    category: 'Hardware',
    definition: 'A visual artefact caused by hardware limits on how many sprites can appear on one horizontal line. The NES can draw only eight sprites per scanline; when more are needed, games rotate which ones are drawn each frame, so objects appear to blink rather than vanish completely. It is a deliberate workaround, and on a CRT at 60 frames per second it was the lesser evil.',
    examples: [
      'Mega Man 2 (1988)',
      'Gradius (NES, 1986)',
      'The Legend of Zelda (1986)',
    ],
  },
  {
    id: 'slowdown',
    sources: [
      { title: 'Lag (video games)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Lag_(video_games)' },
    ],
    term: 'Slowdown',
    category: 'Technical',
    definition: 'A drop in game speed that happens when the processor cannot finish all the work for a frame in time — typically when the screen fills with enemies, bullets or explosions. Older games ran their logic once per frame, so a missed frame slowed the whole game rather than just its animation. On many shooters it became an accepted, even welcome, part of play in the busiest moments.',
    examples: [
      'Gradius III (SNES, 1990)',
      'Super R-Type (SNES, 1991)',
      'Contra III: The Alien Wars (SNES, 1992)',
    ],
  },
  {
    id: 'attribute-clash',
    sources: [
      { title: 'Attribute clash', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Attribute_clash' },
    ],
    term: 'Attribute clash',
    category: 'Hardware',
    definition: 'Also called colour clash: the effect on the ZX Spectrum (and some other machines) where each 8×8 block of pixels can hold only two colours. When a coloured sprite moves over a coloured background, the block takes on the sprite\'s colour or the background\'s, producing visible squares of wrong colour. Many Spectrum games avoided it by drawing the playfield in one or two colours.',
    examples: [
      'ZX Spectrum games generally',
      'Knight Lore (1984) — monochrome play area',
      'Head Over Heels (1987)',
    ],
  },
  {
    id: 'mapper',
    sources: [
      { title: 'Memory management controller (Nintendo)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Memory_management_controller_(Nintendo)' },
    ],
    term: 'Mapper',
    category: 'Hardware',
    definition: 'A chip inside an NES or Famicom cartridge that switches different sections ("banks") of the cartridge\'s memory into the small window the console can address at once. Mappers let NES games grow far beyond the console\'s original design, and some, such as Nintendo\'s MMC3, also added features like scanline counters for split-screen effects. Emulators must reproduce each mapper to run the games that use it.',
    examples: [
      'MMC1 — The Legend of Zelda, Metroid',
      'MMC3 — Super Mario Bros. 3',
      'MMC5 — Castlevania III (Western release)',
    ],
  },
  {
    id: 'lockout-chip',
    sources: [
      { title: 'CIC (Nintendo)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/CIC_(Nintendo)' },
    ],
    term: 'Lockout chip',
    category: 'Hardware',
    definition: 'A security chip that stops a console from running unlicensed games. The NES used Nintendo\'s 10NES system: a chip in the console and a matching chip in every licensed cartridge had to agree before the game would run, which is why a poorly seated cartridge produced the familiar blinking power light. Lockout gave Nintendo control over which companies could publish for its system.',
    examples: [
      '10NES (NES, 1985)',
      'CIC chips in SNES and N64 cartridges',
    ],
  },
  {
    id: 'region-lock',
    sources: [
      { title: 'Regional lockout', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Regional_lockout' },
    ],
    term: 'Region lock',
    category: 'Hardware',
    definition: 'Measures that stop games from one territory working on consoles from another. Some were physical — Japanese Super Famicom cartridges are a different shape from North American SNES cartridges — while others relied on lockout chips or region codes read by the system. Region locking protected separate release schedules, prices and licensing deals, and created the market for import adapters.',
    examples: [
      'SNES vs. Super Famicom cartridge shapes',
      'Sega Saturn region codes',
      'PlayStation regional discs',
    ],
  },
  {
    id: 'arcade-attract-mode',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Attract mode',
    category: 'Culture',
    definition: 'The demonstration loop an arcade machine plays while nobody is using it: title screens, high-score tables and recorded or computer-controlled gameplay designed to catch the eye of passers-by and persuade them to insert a coin. Home games inherited the idea as the demo that plays if you leave the title screen alone.',
    examples: [
      'Pac-Man (1980) — character introductions',
      'Street Fighter II (1991)',
      'Sonic the Hedgehog (1991) — title-screen demo',
    ],
  },
  {
    id: 'pack-in-game',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Pack-in game',
    category: 'Culture',
    definition: 'A game bundled in the box with a console. A strong pack-in shows off the hardware and gives every owner the same first experience; several of the best-known pack-ins became the best-selling games of their platforms because every console sold included a copy.',
    examples: [
      'Combat — Atari 2600 (1977)',
      'Super Mario Bros. — NES',
      'Tetris — Game Boy (outside Japan)',
    ],
  },
  {
    id: 'password-save',
    sources: [
      { title: 'Password (video games)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Password_(video_games)' },
    ],
    term: 'Password save',
    category: 'Design',
    definition: 'A way of resuming a game without any save memory: the game shows a code that encodes the player\'s progress, and entering it later restores that state. Passwords were cheaper than battery-backed memory and common on the NES, Master System and Mega Drive. Because the codes were just data, players could also find or construct codes for states the designers never intended.',
    examples: [
      'Metroid (NES, 1987) — including "JUSTIN BAILEY"',
      'Mega Man 2 (1988) — grid passwords',
      'Castlevania II (1987)',
    ],
  },
  {
    id: 'battery-backup',
    sources: [
      { title: 'Saved game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saved_game' },
    ],
    term: 'Battery backup',
    category: 'Hardware',
    definition: 'A small battery inside a cartridge that keeps a block of memory powered so saved games survive when the console is switched off. On the NES it arrived with the Western release of The Legend of Zelda in 1987. The batteries were designed to last for years, but they eventually run flat, which is why many old cartridges now forget their saves.',
    examples: [
      'The Legend of Zelda (NES, 1987)',
      'Final Fantasy (NES)',
      'Pokémon Red and Blue (Game Boy)',
    ],
  },
  {
    id: 'fmv',
    sources: [
      { title: 'Full-motion video', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Full-motion_video' },
    ],
    term: 'FMV (full-motion video)',
    category: 'Technical',
    definition: 'Pre-recorded video, often of real actors, played back inside a game. The arrival of CD-ROM in the early 1990s made storing video practical, and a wave of "interactive movies" followed. Most offered limited interaction, but FMV cut-scenes became a standard part of CD-era games.',
    examples: [
      'Night Trap (Sega CD, 1992)',
      'The 7th Guest (PC, 1993)',
      'Phantasmagoria (PC, 1995)',
    ],
  },
  {
    id: 'fm-synthesis',
    sources: [
      { title: 'Frequency modulation synthesis', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Frequency_modulation_synthesis' },
    ],
    term: 'FM synthesis',
    category: 'Hardware',
    definition: 'Frequency modulation synthesis: generating sound by using one waveform to modulate the frequency of another, producing complex timbres from very little data. Yamaha\'s FM chips gave the Mega Drive, Japanese computers and PC sound cards their characteristic metallic, punchy sound, distinct from the simple square waves of earlier machines and the sampled sound that followed.',
    examples: [
      'Yamaha YM2612 — Mega Drive / Genesis',
      'Yamaha OPL2 — AdLib and Sound Blaster',
      'Yamaha YM2151 — many arcade boards',
    ],
  },
  {
    id: 'texture-warping',
    sources: [
      { title: 'Texture mapping', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Texture_mapping' },
    ],
    term: 'Texture warping',
    category: 'Technical',
    definition: 'The bending and swimming of textures on early 3D surfaces, most familiar from the PlayStation. Its renderer used affine texture mapping, which does not correct for perspective, so textures on large polygons distort as the camera moves. Developers reduced it by splitting surfaces into more, smaller polygons. Combined with jittering vertex positions, it is part of the recognisable look of the console.',
    examples: [
      'PlayStation games generally',
      'Sega Saturn quad-based rendering',
    ],
  },
  {
    id: 'dithering',
    sources: [
      { title: 'Dither', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dither' },
    ],
    term: 'Dithering',
    category: 'Technical',
    definition: 'Arranging pixels of two colours in a fine pattern to suggest a third colour or a transparent effect. On consoles connected by composite or RF video, the blurring of the signal blended dithered patterns into smooth shades, a trick widely used on the Mega Drive. On a sharp modern display the same graphics show their checkerboards.',
    examples: [
      'Sonic the Hedgehog (1991) — waterfalls',
      'Mega Drive transparency effects generally',
    ],
  },
  {
    id: 'homebrew',
    sources: [
      { title: 'Homebrew (video games)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Homebrew_(video_games)' },
    ],
    term: 'Homebrew',
    category: 'Culture',
    definition: 'Games and software made by hobbyists for consoles and computers, usually without the manufacturer\'s involvement. Old platforms have large homebrew scenes producing new cartridges for systems decades after their commercial life ended. On the Vectrex, the rights holder explicitly allowed fee-free homebrew development by the mid-1990s.',
    examples: [
      'New NES and Atari 2600 cartridges',
      'Vectrex homebrew',
      'Game Boy homebrew',
    ],
  },
  {
    id: 'fan-translation',
    sources: [
      { title: 'Fan translation', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fan_translation' },
    ],
    term: 'Fan translation',
    category: 'Culture',
    definition: 'An unofficial translation of a game, made by players and distributed as a patch to the original ROM. Fan translators opened up many Japan-only games to Western players, sometimes years before any official release, and the work often involves reverse-engineering the game\'s text system and fonts as much as translating it.',
    examples: [
      'Final Fantasy V (RPGe, 1997)',
      'Mother 3 (2008)',
      'Seiken Densetsu 3',
    ],
  },
  {
    id: 'shovelware',
    sources: [
      { title: 'Shovelware', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Shovelware' },
    ],
    term: 'Shovelware',
    category: 'Culture',
    definition: 'Low-effort software released in volume to exploit a popular platform, licence or format — "shovelled" onto shelves or discs with little regard for quality. The term originally described CD-ROM compilations padded with any software that would fit, and later came to mean cheap games of any kind.',
    examples: [
      '1990s CD-ROM compilation discs',
      'Unlicensed multi-game cartridges',
    ],
  },
  {
    id: 'vaporware',
    sources: [
      { title: 'Vaporware', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Vaporware' },
    ],
    term: 'Vaporware',
    category: 'Culture',
    definition: 'Software or hardware that is announced, sometimes promoted for years, but never released — or released so late that the wait becomes the story. The games industry\'s best-known case is Duke Nukem Forever, announced in 1997 and released in 2011.',
    examples: [
      'Duke Nukem Forever (1997–2011)',
      'StarCraft: Ghost',
      'Sonic X-treme',
    ],
  },
  {
    id: 'isometric',
    sources: [
      { title: 'Isometric video game graphics', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Isometric_video_game_graphics' },
    ],
    term: 'Isometric view',
    category: 'Design',
    definition: 'A camera angle that shows a scene diagonally from above, with the three axes drawn at equal angles, giving an impression of depth without true 3D rendering. Isometric graphics let 8- and 16-bit machines present three-dimensional spaces using ordinary sprites and tiles.',
    examples: [
      'Zaxxon (1982)',
      'Knight Lore (1984)',
      'Ultima Online (1997)',
    ],
  },
  {
    id: 'overworld',
    sources: [
      { title: 'Overworld', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Overworld' },
    ],
    term: 'Overworld',
    category: 'Design',
    definition: 'The large, connecting map that links a game\'s individual locations — towns, dungeons, levels — and that the player travels across between them. In RPGs it is usually drawn at a smaller scale than the places it connects; in action-adventures such as The Legend of Zelda it is a continuous, explorable space of its own.',
    examples: [
      'The Legend of Zelda (1986)',
      'Dragon Quest (1986)',
      'Super Mario World (1990) — level map',
    ],
  },
  {
    id: 'palette-swap',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Palette swap',
    category: 'Technical',
    definition: 'Reusing the same graphics with different colours to create a new character, enemy or item. Because older hardware drew sprites through colour palettes, changing the palette cost almost no memory, so palette-swapped enemies — a stronger blue version of a red monster — were everywhere in 8- and 16-bit games. Fighting games use the same technique to give two players the same character in different colours.',
    examples: [
      'Mortal Kombat (1992) — the ninja characters',
      'Street Fighter II: Champion Edition (1992) — alternate colours',
      'Dragon Quest enemy variants',
    ],
  },
  {
    id: 'tile-based-graphics',
    sources: [
      { title: 'Tile-based video game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tile-based_video_game' },
    ],
    term: 'Tile-based graphics',
    category: 'Hardware',
    definition: 'Building screens out of small reusable blocks — typically 8×8 pixels — rather than storing every pixel. A background is described as a map of tile numbers, so a large level needs only a small set of unique tiles. Consoles from the NES to the SNES and Mega Drive were designed around tiles, which is why their worlds are made of repeating blocks, bricks and platforms.',
    examples: [
      'Super Mario Bros. (1985)',
      'The Legend of Zelda: A Link to the Past (1991)',
      'Sonic the Hedgehog (1991)',
    ],
  },
  {
    id: 'invincibility-frames',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Invincibility frames',
    category: 'Design',
    definition: 'A short window, measured in frames, during which a character cannot be hurt — typically just after taking damage, often shown by the sprite blinking, so that one hazard cannot drain all health at once. Some games also grant them during dodges or rolls, which players learn to use to pass through attacks.',
    examples: [
      'Mega Man (1987) — blinking after a hit',
      'Super Mario Bros. (1985) — after shrinking',
      'Dodge rolls in later action games',
    ],
  },
  {
    id: 'extra-life',
    sources: [
      { title: 'Extra life', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Extra_life' },
    ],
    term: 'Extra life (1-up)',
    category: 'Design',
    definition: 'An additional attempt awarded to the player, often as a pick-up or for reaching a score threshold. Lives came from arcade games, where a set number of attempts per coin limited how long one credit could last; home games kept the system as a measure of progress and tension.',
    examples: [
      'Super Mario Bros. (1985) — green 1-Up Mushroom',
      'Pac-Man (1980) — bonus life at 10,000 points',
      'Sonic the Hedgehog (1991) — 100 rings',
    ],
  },
  {
    id: 'continue-and-credits',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Continue',
    category: 'Design',
    definition: 'The option to resume after losing all lives rather than starting over. In arcades a continue meant inserting another coin — a "credit" — within a countdown; at home, games offered a limited number of continues or unlimited ones with a penalty such as losing points. Clearing a game without continuing is a common badge of skill (see 1-CC).',
    examples: [
      'Arcade continue countdowns from the mid-1980s',
      'Sonic the Hedgehog (1991) — continues earned in special stages',
      'Contra (1988) — limited continues',
    ],
  },
  {
    id: 'grinding',
    sources: [
      { title: 'Grinding (video games)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Grinding_(video_games)' },
    ],
    term: 'Grinding',
    category: 'Culture',
    definition: 'Repeating a task — usually fighting enemies — mainly to gain experience, money or items rather than to progress the story. Grinding is closely associated with role-playing games, where players build up their characters to survive harder areas, and the word is often used to criticise a game that requires too much of it.',
    examples: [
      'Dragon Quest (1986)',
      'Final Fantasy (1987)',
      'Phantasy Star (1987)',
    ],
  },
  {
    id: 'save-point',
    sources: [
      { title: 'Saved game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saved_game' },
    ],
    term: 'Save point',
    category: 'Design',
    definition: 'A fixed place in a game where progress can be saved, as opposed to saving anywhere. Save points let designers control pacing and tension — the distance between them is part of the difficulty — and were also a practical response to limited save memory on consoles.',
    examples: [
      'Final Fantasy VII (1997) — save points in dungeons',
      'Resident Evil (1996) — typewriters with ink ribbons',
      'Super Metroid (1994) — save rooms',
    ],
  },
  {
    id: 'boss-rush',
    sources: [
      { title: 'Boss (video games)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Boss_(video_games)' },
    ],
    term: 'Boss rush',
    category: 'Design',
    definition: 'A sequence in which the player fights earlier bosses again, one after another, usually near the end of the game. It tests everything the player has learned and was a common way to extend late stages with existing content.',
    examples: [
      'Mega Man 2 (1988) — the teleporter room',
      'Mega Man series generally',
    ],
  },
  {
    id: 'rubber-banding',
    sources: [
      { title: 'Dynamic game difficulty balancing', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dynamic_game_difficulty_balancing' },
    ],
    term: 'Rubber banding',
    category: 'Design',
    definition: 'A technique, common in racing games, that keeps computer-controlled opponents close to the player: rivals who fall behind speed up and leaders slow down, as if tied together with a rubber band. It keeps races close but can feel unfair when an opponent catches up impossibly fast.',
    examples: [
      'Mario Kart series',
      'Arcade racing games generally',
    ],
  },
  {
    id: 'draw-distance',
    sources: [
      { title: 'Draw distance', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Draw_distance' },
    ],
    term: 'Draw distance and pop-in',
    category: 'Technical',
    definition: 'Draw distance is how far into a 3D scene the game renders objects. Early 3D hardware could not draw distant scenery, so objects appeared suddenly as the player approached — "pop-in". Developers hid the limit with fog or darkness, a constraint that became part of the look of many fifth-generation games.',
    examples: [
      'Turok: Dinosaur Hunter (1997) — heavy fog',
      'Silent Hill (1999) — fog as atmosphere',
      'Superman (1999) — "Kryptonite fog"',
    ],
  },
  {
    id: 'cutscene',
    sources: [
      { title: 'Cutscene', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cutscene' },
    ],
    term: 'Cutscene',
    category: 'Design',
    definition: 'A non-interactive sequence that interrupts play to tell the story, introduce a character or show the result of an action. Early examples were short animated interludes; CD-ROM storage made long pre-rendered and full-motion-video cutscenes common in the 1990s.',
    examples: [
      'Pac-Man (1980) — intermissions',
      'Ninja Gaiden (NES, 1988) — cinematic scenes',
      'Final Fantasy VII (1997) — pre-rendered CG',
    ],
  },
  {
    id: 'rail-shooter',
    sources: [
      { title: 'Rail shooter', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rail_shooter' },
    ],
    term: 'Rail shooter',
    category: 'Genre',
    definition: 'A shooting game in which the camera or vehicle moves along a fixed path, as if on rails, while the player concentrates on aiming and firing. The format suits light-gun games and on-rails 3D shooters, where the designer controls exactly what the player sees.',
    examples: [
      'Star Fox (1993)',
      'Panzer Dragoon (1995)',
      'The House of the Dead (1997)',
    ],
  },
  {
    id: 'quarter-munching',
    sources: [
      { title: 'Arcade video game', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Arcade_video_game' },
    ],
    term: 'Quarter-munching',
    category: 'Culture',
    definition: 'An arcade game\'s tendency to drain coins, typically through high difficulty, sudden deaths or tempting continues. Arcade design balanced challenge against revenue: a game that ended too quickly drove players away, one that lasted too long on one coin earned little. Many home ports kept the arcade difficulty but gave unlimited continues.',
    examples: [
      'Gauntlet (1985) — buying more health with coins',
      'Teenage Mutant Ninja Turtles (arcade, 1989)',
      'Dragon\'s Lair (1983)',
    ],
  },
  {
    id: 'sprite',
    sources: [
      { title: 'Sprite (computer graphics)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sprite_(computer_graphics)' },
    ],
    term: 'Sprite',
    category: 'Hardware',
    definition: 'A small two-dimensional image that can be moved independently over a background — a character, enemy, bullet or item. Many consoles and computers of the 1980s and 1990s had hardware dedicated to drawing sprites, so the processor only had to update their positions rather than redraw them. Hardware limits on how many sprites could appear at once, or on one line, shaped how games of the era looked.',
    examples: [
      'Space Invaders (1978)',
      'Super Mario Bros. (1985)',
      'Street Fighter II (1991)',
    ],
  },
  {
    id: 'scanline',
    sources: [
      { title: 'Scan line', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Scan_line' },
    ],
    term: 'Scanline',
    category: 'Technical',
    definition: 'One horizontal line of a television picture. A CRT draws the image line by line, top to bottom, and older game hardware generated its picture in step with that beam. Many graphical tricks — changing colours, scroll positions or sprites partway down the screen — work by altering settings between scanlines, and many hardware limits, such as sprites per line, are counted per scanline.',
    examples: [
      'Atari 2600 "racing the beam"',
      'NES eight-sprites-per-line limit',
      'SNES H-blank effects',
    ],
  },
  {
    id: 'frame-rate',
    sources: [
      { title: 'Frame rate', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Frame_rate' },
    ],
    term: 'Frame rate',
    category: 'Technical',
    definition: 'How many times per second a game updates the image, measured in frames per second (fps). Most 8- and 16-bit games ran at 60 fps on NTSC televisions (50 on PAL) because their logic was tied to the display; many early 3D games ran at 30 fps or less because each frame took more work. Smooth, consistent frame rates matter most in fast action and fighting games.',
    examples: [
      'Virtua Racing (1992) — praised for its smooth polygon graphics',
      'Super Mario 64 (1996) — 30 fps',
      'PAL conversions running at 50 Hz',
    ],
  },
  {
    id: 'clipping',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Clipping',
    category: 'Technical',
    definition: 'In graphics, removing parts of objects that fall outside the visible area. In everyday use the word usually means an error in collision: a character or camera passing through a wall or floor that should be solid. "No-clip" cheats deliberately switch collision off so the player can fly through the level.',
    examples: [
      'Doom (1993) — IDCLIP cheat',
      'Early 3D cameras passing through walls',
    ],
  },
  {
    id: 'collision-detection',
    sources: [
      { title: 'Collision detection', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Collision_detection' },
    ],
    term: 'Collision detection',
    category: 'Technical',
    definition: 'The code that decides when two objects touch — a bullet hitting an enemy, a player landing on a platform. Games usually check simplified shapes such as boxes rather than exact pixels, which is why a hit can feel generous or unfair. Many famous glitches, from clipping through walls to wall jumps, come from edge cases in collision code.',
    examples: [
      'Hitboxes in fighting games',
      'Super Mario 64 (1996) — collision-based glitches',
    ],
  },
  {
    id: 'voxel',
    sources: [
      { title: 'Voxel', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Voxel' },
    ],
    term: 'Voxel',
    category: 'Technical',
    definition: 'A "volume pixel": a value on a regular three-dimensional grid. In 1990s games, voxel-style techniques were used mostly to draw detailed landscapes from height maps, producing rolling terrain that polygon hardware of the time could not match.',
    examples: [
      'Comanche: Maximum Overkill (1992)',
      'Delta Force (1998)',
      'Outcast (1999)',
    ],
  },
  {
    id: 'z-fighting',
    sources: [
      { title: 'Z-fighting', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Z-fighting' },
    ],
    term: 'Z-fighting',
    category: 'Technical',
    definition: 'A flickering artefact in 3D graphics when two surfaces sit at almost exactly the same depth, so the renderer cannot decide which one is in front and alternates between them from frame to frame. It is common where a decal or texture is laid very close over another surface.',
    examples: [
      'Coplanar surfaces in early 3D games',
    ],
  },
  {
    id: 'new-game-plus',
    sources: [
      { title: 'New Game Plus', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/New_Game_Plus' },
    ],
    term: 'New Game Plus',
    category: 'Design',
    definition: 'Starting a game again after finishing it while keeping some progress — levels, items or abilities — from the completed playthrough. Chrono Trigger popularised the name, and its New Game Plus also opened the way to many of its alternative endings.',
    examples: [
      'Chrono Trigger (1995)',
      'The Legend of Zelda (1986) — Second Quest (a related idea)',
    ],
  },
  {
    id: 'level-design-gating',
    sources: [
      { title: 'Metroidvania', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Metroidvania' },
    ],
    term: 'Gating',
    category: 'Design',
    definition: 'Blocking access to an area until the player has a particular ability, item or story event — a locked door, a gap too wide to jump, a ledge too high to reach. Gating lets designers control the order of exploration in open structures and is central to Metroid-style games, where new abilities open paths that were visible all along.',
    examples: [
      'Metroid (1986)',
      'The Legend of Zelda: A Link to the Past (1991)',
      'Super Metroid (1994)',
    ],
  },
  {
    id: 'sound-test',
    sources: [
      { title: 'Glossary of video game terms', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Glossary_of_video_game_terms' },
    ],
    term: 'Sound test',
    category: 'Culture',
    definition: 'A menu, often hidden, that lets players play a game\'s music and sound effects individually. Sound tests were common on 16-bit consoles and frequently doubled as the place to enter cheat codes — Sonic the Hedgehog 2\'s level select is unlocked by playing particular sounds in the sound test.',
    examples: [
      'Sonic the Hedgehog 2 (1992)',
    ],
  },
];
