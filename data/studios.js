'use strict';

module.exports = [
  {
    id: 'id-software',
    sources: [
      { title: 'Id Software', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Id_Software' },
    ],
    name: 'id Software',
    foundedYear: 1991,
    founders: ['John Carmack', 'John Romero', 'Tom Hall', 'Adrian Carmack'],
    location: 'Shreveport, Louisiana, USA',
    firstGame: 'Commander Keen (1990, as Softdisk employees)',
    era: '1991 – present',
    description: 'id Software was born from a mutiny at Shreveport disk-magazine publisher Softdisk, where four employees secretly built a game on company time and equipment, then fled together to found their own studio.',
    longDescription: 'In late 1990, John Carmack, John Romero, Tom Hall, and Adrian Carmack were all employed at Softdisk, a Louisiana software company that published monthly game disks for Apple II and PC. Working nights and weekends — and using Softdisk\'s equipment without authorisation — the four built a faithful clone of Super Mario Bros. 3 for PC in a single weekend to demonstrate Carmack\'s breakthrough smooth side-scrolling technique. Nintendo declined to license the technology, but the demo caught the attention of Apogee Software\'s Scott Miller, who commissioned an original game. The four delivered Commander Keen in three months while still on Softdisk\'s payroll. When their employer discovered the arrangement, they negotiated a part-time contract to continue producing Softdisk games — then departed to found id Software in February 1991, initially in Shreveport before moving to Madison, Wisconsin and then to Mesquite, Texas. Doom (1993) would go on to define the first-person shooter genre and become one of the most influential software products in PC history.',
    keyFacts: [
      'Founded after secretly building a Super Mario Bros. 3 PC clone on Softdisk\'s equipment',
      'Commander Keen (1990) was completed in three months and published by Apogee before id formally existed',
      'Doom (1993) is estimated to have been installed on more PCs than Microsoft Windows at the time',
      'John Carmack\'s engine technology — Wolfenstein 3D, Doom, Quake — underpinned dozens of licensed games',
    ],
    sections: [
      {
        title: 'The Softdisk Rebellion',
        html: '<p>The four future founders of id Software were not seeking to start a company — they were seeking a way out of a job they had outgrown. Softdisk published monthly subscription disks of games and utilities for Apple II and PC; the work was competent and steady but offered none of the creative ambition that John Carmack, in particular, had begun to pursue in his own time. His technique for smooth side-scrolling on PC hardware — previously thought impossible without dedicated graphics hardware — was the catalyst. When Scott Miller of Apogee offered to pay for a game built around it, the group had a financial path out before they had a company.</p><p>The Softdisk confrontation, when it came, was managed rather than catastrophic. The founders agreed to continue producing games for their former employer\'s Gamer\'s Edge disk on a contract basis — an obligation they met through the early id years with games they produced quickly and with diminishing enthusiasm. The real work was Wolfenstein 3D (1992) and then Doom, the first made largely in Madison, Wisconsin and the second in Mesquite, Texas. The garage-startup mythology that accrued to id Software after Doom\'s success obscured the more specific story: this was a group of talented people who saw a technical advantage, found a publisher willing to pay for it, and arranged their exit accordingly.</p>',
      },
      {
        title: 'The Engine as Product',
        html: '<p>What distinguished id Software from nearly every other game developer of the early 1990s was Carmack\'s decision to treat the engine — the underlying rendering and game-loop software — as a licensable product in its own right. Doom\'s engine was licensed to Raven Software, Rogue Entertainment, and eventually dozens of other developers, generating revenue that funded id\'s own productions and spreading the technological standard Carmack had established across the entire PC game industry. This model, in which a studio\'s technical innovation became a platform others built upon, was nearly without precedent in 1993 and became the template for middleware businesses that shaped the industry for decades.</p><p>The id Tech lineage — Wolfenstein 3D engine, Doom engine, Quake engine, and their descendants — constitutes one of the most consequential bodies of software engineering in gaming history. Games as structurally different as Half-Life (1998) and Heretic (1994) were built on id engines. Carmack\'s eventual decision to release the source code of earlier engines under open licences created a generation of modders and indie developers who learned game programming by reading his code. The studio\'s founding story — the midnight rebellion at Softdisk — is inseparable from the technological ambition that made the rebellion worth having.</p>',
      },
    ],
  },
  {
    id: 'rare',
    sources: [
      { title: 'Rare (company)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rare_(company)' },
    ],
    name: 'Rare',
    foundedYear: 1985,
    founders: ['Tim Stamper', 'Chris Stamper'],
    location: 'Twycross, Leicestershire, England',
    firstGame: 'Jetpac (1983, as Ultimate Play the Game)',
    era: '1985 – present',
    description: 'Rare was founded by brothers Tim and Chris Stamper, who taught themselves machine-code programming in a farmhouse in rural Leicestershire and built a game empire from scratch before Nintendo came to them.',
    longDescription: 'Tim and Chris Stamper grew up in the English Midlands and taught themselves assembly language programming on early home computers in the early 1980s. In 1982, operating as Ultimate Play the Game from their family home, they produced Jetpac for the ZX Spectrum — a game of such technical polish that it sold over 300,000 copies and established Ultimate as the most respected British software house of the 8-bit era. Games like Sabre Wulf, Atic Atac, and Knight Lore (which pioneered isometric 3D graphics in 1984) followed in rapid succession. The brothers renamed their company Rare Ltd in 1985 when they pivoted toward Nintendo hardware, reportedly having reverse-engineered the NES at a time when Nintendo was not licensing to British developers. Nintendo was impressed enough to give Rare an unusually generous licensing arrangement, and the studio became one of the most prolific Western developers on the NES. The farmhouse studio that produced Donkey Kong Country (1994) and GoldenEye 007 (1997) never lost the ethos of two brothers working obsessively alone.',
    keyFacts: [
      'Operated from a Leicestershire farmhouse — a rural converted-farmhouse studio for most of the 1990s',
      'Reverse-engineered NES hardware to gain Nintendo\'s attention before official licences were available',
      'Became one of Nintendo\'s most prolific Western developers on the NES',
      'Purchased by Microsoft in 2002 for $375 million — Nintendo\'s largest licensing partnership sold to a competitor',
    ],
    sections: [
      {
        title: 'Ultimate Play the Game',
        html: '<p>Before Rare existed there was Ultimate Play the Game, and before Ultimate there were just two brothers in a house in Leicestershire with a ZX Spectrum and an obsessive commitment to technical excellence. Tim and Chris Stamper were not hobbyists who stumbled into commercial success — they were methodical engineers who identified what current Spectrum games lacked and systematically provided it. Jetpac (1983) moved at a speed and smoothness that no other Spectrum game had achieved; Sabre Wulf (1984) created a scrolling jungle world with more enemies on screen simultaneously than players believed the hardware could handle. The brothers wrote their own assemblers, their own level editors, their own compression routines. They shared no code, accepted no publishing deals from others, and released no information about how any of it worked.</p><p>Knight Lore (1984) was the demonstration that the Stampers were operating at a different level from any British software house of the era. An isometric 3D game on 8-bit hardware — with a day-night cycle, object puzzles, and a cauldron mechanic — Knight Lore predated nearly every other isometric game by years. Ultimate held it back for months after completion, reportedly to avoid cannibalising sales of their existing catalogue. When it launched it was so far ahead of anything else on the platform that competitors spent years attempting to match it. The reputation built by Ultimate gave the Stampers the credibility to approach Nintendo directly.</p>',
      },
      {
        title: 'The Nintendo Partnership',
        html: '<p>The Stampers\' approach to Nintendo was characteristic of their method: rather than apply through formal channels, they reverse-engineered the Famicom hardware and produced demonstration software that proved they understood the machine at a lower level than most licensed Japanese developers. Nintendo, which had maintained extremely tight control over Western licensing, was sufficiently impressed to grant Rare a development relationship that gave them unmatched creative and commercial flexibility. The resulting NES output — RC Pro-Am, Battletoads, Rare\'s versions of several Acclaim sports titles — was technically superior to most NES software and confirmed the studio\'s standing.</p><p>The SNES era brought Rare\'s most celebrated work: Donkey Kong Country (1994) used Silicon Graphics workstations to pre-render 3D character models as SNES sprites, producing visuals that seemed impossible on the hardware and shifted the entire industry\'s aesthetic expectations for 16-bit console games. GoldenEye 007 (1997) redefined what a first-person shooter could be on a console. Banjo-Kazooie (1998) and Perfect Dark (2000) followed. For most of the 1990s the studio worked from a converted farmhouse in Twycross, a village of a few hundred people, before moving to a purpose-built campus nearby in 1999. Microsoft\'s $375 million acquisition in 2002 ended the Nintendo partnership but not the studio, which continues to operate from its Twycross base.</p>',
      },
    ],
  },
  {
    id: 'blizzard',
    sources: [
      { title: 'Blizzard Entertainment', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Blizzard_Entertainment' },
    ],
    name: 'Blizzard Entertainment',
    foundedYear: 1991,
    founders: ['Mike Morhaime', 'Frank Pearce', 'Allen Adham'],
    location: 'Irvine, California, USA',
    firstGame: 'RPM Racing (1991)',
    era: '1991 – present',
    description: 'Blizzard began as Silicon and Synapse, a UCLA-connected startup funded by a $15,000 personal loan, producing game ports for hire before the runaway success of Warcraft allowed them to chart their own course.',
    longDescription: 'Allen Adham, Mike Morhaime, and Frank Pearce met while studying at the University of California, Los Angeles, and incorporated Silicon and Synapse in February 1991. The company\'s initial model was contract development: porting existing games from one platform to another for publishers who lacked the technical expertise or time. Morhaime borrowed $15,000 from his grandmother to fund the studio\'s first months of operation; the three founders initially drew no salary, working from a rented office space and living on the contract income. Early ports for Interplay, publisher of the company\'s first games, established a reputation for clean, technically proficient work. The studio was renamed Chaos Studios briefly before settling on Blizzard Entertainment in 1994 — the same year that Warcraft: Orcs and Humans demonstrated that the team could produce original IP of genuine commercial weight. Warcraft II (1995), Diablo (1996), and StarCraft (1998) each defined or redefined a genre of PC gaming, making Blizzard one of the most consistently successful game developers in the medium\'s history.',
    keyFacts: [
      'Incorporated as Silicon and Synapse in 1991 with a $15,000 personal loan as the founding capital',
      'The first years mixed port work with original console games such as The Lost Vikings',
      'Renamed Blizzard Entertainment in 1994, the same year Warcraft launched',
      'Warcraft II, Diablo, and StarCraft were each released within three years of the name change',
    ],
    sections: [
      {
        title: 'Silicon and Synapse',
        html: '<p>The name Silicon and Synapse was chosen to signal technical ambition — silicon for hardware, synapse for the human element of game design — and the early work backed up the branding. Alongside port work, the studio made original console games for Interplay, including RPM Racing, The Lost Vikings and Rock n\' Roll Racing, earning the studio a reputation as a reliable contract developer. The three founders were not yet in a position to pursue original projects; they needed the contract revenue to keep the lights on. Allen Adham, as the company\'s president and lead designer, balanced the business reality of porting work against the creative goal of building something their own.</p><p>The transition from contract work to original development was gradual rather than sudden. The Lost Vikings and Rock n\' Roll Racing were sufficiently developed under Blizzard\'s stewardship to feel like original productions, and they sold well enough to give Adham leverage to propose original games to publishers. Warcraft: Orcs and Humans (1994) was the result: a real-time strategy game in an era when the genre was still establishing its conventions, with production values and interface design that clearly reflected a team that had spent three years developing technical discipline on other people\'s code.</p>',
      },
      {
        title: 'The Blizzard Method',
        html: '<p>What emerged from the Warcraft success as a recognisable "Blizzard method" was already present in the Silicon and Synapse days: an insistence on polish that bordered on the pathological, and a willingness to delay release until a product met internal standards regardless of external pressure. The phrase "when it\'s done," used by Blizzard publicly to deflect questions about release dates, was not a marketing posture — it was a literal description of how the studio operated, sometimes to the frustration of publishers and investors. Diablo (1996) was rebuilt partway through development after the team decided the turn-based combat they had designed was less satisfying than a real-time system; StarCraft (1998) was reworked so extensively after a mediocre showing at E3 1996 that the version that shipped bore little resemblance to the initial demonstration.</p><p>The $15,000 founding loan was repaid many times over before the decade ended. Blizzard passed through a series of owners — Davidson & Associates, CUC International, Havas and Vivendi — before the 2008 merger that created Activision Blizzard — but the Irvine, California studio retained unusual operational independence, continuing to operate under its own brand and release schedule. World of Warcraft (2004) became the most successful subscription MMO ever produced, with peak subscriber numbers above twelve million. The studio that Allen Adham started on a personal loan became one of the most valuable entertainment brands in the world.</p>',
      },
    ],
  },
  {
    id: 'bungie',
    sources: [
      { title: 'Bungie', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bungie' },
    ],
    name: 'Bungie',
    foundedYear: 1991,
    founders: ['Alex Seropian', 'Jason Jones'],
    location: 'Chicago, Illinois, USA',
    firstGame: 'Minotaur: The Labyrinths of Crete (1992)',
    era: '1991 – present',
    description: 'Bungie was founded in a Chicago apartment by University of Chicago student Alex Seropian, who self-published his first game from his dorm room and recruited programmer Jason Jones to build the company that would create Marathon and Halo.',
    longDescription: 'Alex Seropian was a University of Chicago student in 1991 when he self-financed and self-published a game called Operation Desert Storm, selling copies out of his apartment for $25 each. The experience convinced him that commercial game development was viable as a business; he incorporated Bungie Software and recruited Jason Jones, a programmer whose Macintosh game Minotaur: The Labyrinths of Crete became Bungie\'s first retail product in 1992. The two operated from a Chicago apartment on minimal capital, selling directly to Macintosh users through mail-order and early online bulletin board systems. Marathon (1994) changed everything: a first-person shooter for Macintosh with a narrative complexity — delivered through in-game terminals, absent an on-screen protagonist, unreliable — that had no equivalent in PC gaming of the era. Myth: The Fallen Lords (1997) and Halo: Combat Evolved (2001) followed from a studio that had by then relocated to Chicago\'s north side and then to Redmond, Washington after Microsoft acquired the company in 2000, acquiring with it the game that would launch the Xbox.',
    keyFacts: [
      'Alex Seropian self-published his first game from his University of Chicago apartment in 1991',
      'Marathon (1994) predated the modern FPS narrative template and ran exclusively on Macintosh',
      'Microsoft acquired Bungie in 2000 specifically to secure Halo as an Xbox launch title',
      'Bungie repurchased its independence from Microsoft in 2007; Activision published Destiny (2014)',
    ],
    sections: [
      {
        title: 'The Chicago Apartment Years',
        html: '<p>Bungie\'s founding story is unusually literal about the apartment: Seropian\'s University of Chicago accommodation was simultaneously his home, his office, and his distribution centre. Operation Desert Storm (1991) was a simplistic tank game with almost no commercial ambition behind it, but it taught Seropian the economics of self-publishing — the margins available when a developer bypassed a publisher entirely and dealt directly with customers. The Macintosh community of the early 1990s was small and technically sophisticated, with active online communities on platforms like America Online and eWorld that allowed a small developer in Chicago to reach buyers across the country without a retail presence.</p><p>Jason Jones\'s arrival changed the technical ceiling of what Bungie could produce. Jones had already written Minotaur: The Labyrinths of Crete — a networked dungeon crawler with genuine multiplayer ambition — on his own; joining Seropian gave him resources and a business partner, while Seropian gained a programmer of unusual ability. Pathways into Darkness (1993), their first collaboration, demonstrated a command of atmospheric first-person game design on the Macintosh that exceeded what most PC developers were achieving on more powerful hardware. It was a proof of concept for what Marathon would refine the following year.</p>',
      },
      {
        title: 'Marathon and the Narrative FPS',
        html: '<p>Marathon (1994) arrived a year after Doom and was compared to it constantly by reviewers who missed how different the two games were in intent. Where Doom presented action in a readable, kinetic visual language with minimal story, Marathon embedded its narrative in computer terminals scattered through its levels — long text entries from an unreliable artificial intelligence called Durandal, whose motives were ambiguous and whose relationship to the player character was complex in ways that no other FPS of the era had attempted. Players who skipped the terminals received a functional shooter; players who read them received a science fiction story of genuine sophistication. Marathon\'s fans documented and analysed the narrative for years after release, anticipating the community interpretive practices that later gathered around games like Halo and Destiny.</p><p>The move to Microsoft and then to Halo was not a creative retreat — Halo: Combat Evolved (2001) carried forward the Marathon legacy of science fiction world-building and AI characterisation, most explicitly in the character of Cortana, whose instability and wit drew directly on Durandal. But the Xbox launch context transformed Bungie from a Macintosh cult developer into a mainstream studio. The Chicago apartment years receded into corporate mythology, preserved in fan histories and occasional developer interviews. Bungie\'s eventual repurchase of its own independence in 2007, and the subsequent decade-long development of Destiny, represented a return to the self-determining posture that Seropian had established in his university accommodation in 1991.</p>',
      },
    ],
  },
  {
    id: 'bioware',
    sources: [
      { title: 'BioWare', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/BioWare' },
    ],
    name: 'BioWare',
    foundedYear: 1995,
    founders: ['Ray Muzyka', 'Greg Zeschuk', 'Augustine Yip'],
    location: 'Edmonton, Alberta, Canada',
    firstGame: 'Shattered Steel (1996)',
    era: '1995 – present',
    description: 'BioWare was founded by three medical doctors in Edmonton, Alberta, who quit medicine to make RPGs and became the most celebrated studio in the Western role-playing game tradition.',
    longDescription: 'Ray Muzyka, Greg Zeschuk, and Augustine Yip were all practising physicians in Edmonton, Alberta when they incorporated BioWare in 1995. The three had been making games as a hobby for years; the decision to found a studio was a deliberate career change from medicine, not a fallback from a failed tech career. Yip departed early in the company\'s history; Muzyka and Zeschuk built the studio on contract work before Baldur\'s Gate (1998), developed using the Advanced Dungeons and Dragons licence, established BioWare as the leading Western RPG developer. The game sold over two million copies, launched the Infinity Engine as the definitive platform for story-driven RPGs of the late 1990s, and established the studio\'s reputation for dense, character-driven writing. Neverwinter Nights (2002), Knights of the Old Republic (2003), and Mass Effect (2007) extended that reputation across multiple platforms and settings, making BioWare one of the most respected studios in narrative game design. Muzyka and Zeschuk both held medical degrees throughout their tenure; they left the company together in 2012.',
    keyFacts: [
      'All three founders held medical degrees and were practising physicians when BioWare was incorporated',
      'Baldur\'s Gate (1998) sold over two million copies and launched the Infinity Engine RPG platform',
      'Knights of the Old Republic (2003) won more than 40 game-of-the-year awards',
      'Ray Muzyka and Greg Zeschuk both left gaming entirely in 2012, citing burnout',
    ],
    sections: [
      {
        title: 'Doctors Who Made Games',
        html: '<p>The doctor-founders narrative is sometimes treated as a curious biographical footnote to BioWare\'s RPG legacy, but it shaped the studio\'s culture in substantive ways. Medicine is a field that trains practitioners in systematic problem-solving, long-form commitment to outcomes, and working within rigid structures while exercising significant individual judgment — disciplines that mapped onto game development more directly than they might appear to. Muzyka and Zeschuk ran BioWare with an unusual degree of internal process discipline and a long-term orientation unusual in a commercial game studio. The decision to pursue the Dungeons and Dragons licence for Baldur\'s Gate was a calculated bet on a known property with an established fanbase, not an improvised creative choice.</p><p>The Edmonton location — a city not previously associated with game development — shaped the studio\'s hiring and culture. Without access to the established game-industry labour pools of Los Angeles, Seattle, or Austin, BioWare recruited heavily from the University of Alberta and trained staff internally. Writers, designers, and programmers who might have been filtered out by studios in more competitive markets built careers at BioWare that they held for a decade or more. The stability of the founding team and the consistency of the studio\'s output through the 1990s and 2000s reflected an institution that thought in decades rather than product cycles.</p>',
      },
      {
        title: 'The Infinity Engine and Its Legacy',
        html: '<p>Baldur\'s Gate used a game engine developed by Bioware and licensed to Interplay\'s Black Isle Studios — the Infinity Engine — that became the platform on which the late-1990s Western RPG renaissance was built. Planescape: Torment (1999), Icewind Dale (2000), and Baldur\'s Gate II (2000) all ran on variants of the same engine, creating a visual and mechanical language that defined what a literate PC RPG looked and felt like for an entire generation of players. BioWare\'s decision to share the technology, rather than hold it as a competitive advantage, accelerated the genre\'s development and produced some of the most acclaimed games in RPG history from studios that were not BioWare.</p><p>The studio\'s transition to 3D engines and console platforms in the 2000s — with Neverwinter Nights\' Aurora Engine and then Knights of the Old Republic — maintained the writing quality and character-driven design that the Infinity Engine games had established while expanding the audience to console players who had not played Baldur\'s Gate. Mass Effect (2007) fused BioWare\'s RPG dialogue and relationship systems with third-person action gameplay in a science fiction setting of its own invention — a creative risk that became the studio\'s most commercially successful franchise. The three doctors from Edmonton had built the most sustained tradition of narrative RPG design in Western game development.</p>',
      },
    ],
  },
  {
    id: 'naughty-dog',
    sources: [
      { title: 'Naughty Dog', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Naughty_Dog' },
    ],
    name: 'Naughty Dog',
    foundedYear: 1984,
    founders: ['Andy Gavin', 'Jason Rubin'],
    location: 'Los Angeles, California, USA',
    firstGame: 'Ski Crazed (1987)',
    era: '1984 – present',
    description: 'Naughty Dog was founded by two childhood friends in high school — Andy Gavin and Jason Rubin — who began selling games from their homes as teenagers and sustained the studio through a decade of difficulty before Crash Bandicoot made them PlayStation\'s mascot.',
    longDescription: 'Andy Gavin and Jason Rubin met as schoolboys in northern Virginia, near Washington, D.C., and began making games together while still in high school, incorporating as JAM Software and then renaming to Naughty Dog in 1989. Their early games — produced on Apple II and Atari ST hardware while the two were in secondary school and then college — Gavin at Haverford and later MIT, Rubin at the University of Michigan — sold modestly through mail order and a distribution deal with Baudville. The studio survived through the late 1980s and early 1990s on a combination of contract work and original titles of limited commercial success, with Gavin and Rubin frequently working across coasts as they completed their educations. A fortuitous meeting with Universal Interactive Studios in 1994 led to a deal with Sony to produce an exclusive PlayStation game; Crash Bandicoot (1996), built on a custom 3D game engine that Gavin and Rubin wrote themselves, became one of the PlayStation\'s defining titles and transformed Naughty Dog from a struggling independent into one of Sony\'s most important first-party studios.',
    keyFacts: [
      'Gavin and Rubin incorporated their first game company as JAM Software while still in middle school',
      'The studio took the name Naughty Dog in 1989',
      'Crash Bandicoot (1996) ran on a custom engine Gavin wrote from scratch for the PlayStation hardware',
      'Sony acquired Naughty Dog outright in 2001; Rubin and Gavin both departed by 2004',
    ],
    sections: [
      {
        title: 'Two Kids from Virginia',
        html: '<p>The Naughty Dog origin story is one of the most protracted in game development: Gavin and Rubin began making games together in 1984, and did not reach mainstream commercial success until 1996 — twelve years of persistence across hardware generations, educational detours, and commercial disappointments. Their early work on Apple II was technically impressive for teenagers and caught enough attention from small publishers to generate modest revenue, but nothing that approached sustainability.</p><p>The years between the Apple II titles and Crash Bandicoot involved platform changes, distribution deals that did not deliver, and a sustained commitment from two people who were simultaneously completing university degrees. Gavin studied at Haverford and then MIT while still involved in studio operations; Rubin at the University of Michigan. Games like Rings of Power (1991) for Sega Genesis showed genuine ambition — an open-world action RPG with a large explorable map — without generating the sales that would have made the studio financially stable. The Universal Interactive deal in 1994 was the break that the studio had been working toward for a decade.</p>',
      },
      {
        title: 'The Crash Bandicoot Engine',
        html: '<p>Andy Gavin\'s decision to write a fully custom 3D engine for the PlayStation — rather than license available technology — was the technically audacious choice that made Crash Bandicoot possible as a visual product. The PlayStation\'s 3D hardware was capable but idiosyncratic; most developers worked with Sony\'s provided libraries and produced results that were technically correct but aesthetically muddy. Gavin\'s engine, developed over eighteen months, exploited the console\'s texture mapping and geometry pipeline in ways that Sony\'s own developers had not attempted, producing character animation and environmental detail that were visibly superior to most PlayStation games of 1996.</p><p>The game design was equally deliberate in its contrarianism. Where most 3D platformers of the era — Super Mario 64, Tomb Raider — used an over-the-shoulder or free-camera perspective to navigate open spaces, Gavin and Rubin designed Crash as a corridor game with the camera behind the character, reducing the 3D navigation problem to a nearly 2D one. The decision was partly pragmatic — it reduced the processing overhead of rendering a full 3D world in real time — but it produced a game that controlled with a precision that open-world 3D games of the era struggled to match. Crash Bandicoot sold over six million copies and became the game Sony used to compete directly with Nintendo\'s Mario 64 marketing.</p>',
      },
    ],
  },
  {
    id: 'valve',
    sources: [
      { title: 'Valve Corporation', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Valve_Corporation' },
    ],
    name: 'Valve',
    foundedYear: 1996,
    founders: ['Gabe Newell', 'Mike Harrington'],
    location: 'Kirkland, Washington, USA',
    firstGame: 'Half-Life (1998)',
    era: '1996 – present',
    description: 'Valve was founded by two former Microsoft employees who collectively invested over $1 million of their own savings to build a game development studio that would redefine the first-person shooter and then the entire PC games distribution industry.',
    longDescription: 'Gabe Newell spent thirteen years at Microsoft, reaching the level of executive producer and accumulating sufficient stock options to retire comfortably. Mike Harrington was similarly positioned. In 1996 both resigned to found Valve, operating initially from Newell\'s house in Kirkland, Washington. The founding investment — reported variously as $1 million to $4 million from the founders\' personal Microsoft-era savings — funded four years of development before Half-Life shipped in November 1998. The game sold over nine million copies by 2008 and won over fifty game-of-the-year awards; it demonstrated that a first-person shooter could deliver sustained narrative through environmental storytelling and continuous action without cutscenes. Half-Life 2 (2004) required Steam, which had launched in 2003 — Valve\'s digital distribution platform — which would grow to become the dominant PC game marketplace, changing how games were sold, distributed, and priced more fundamentally than any single game Valve has produced.',
    keyFacts: [
      'Newell and Harrington both left Microsoft with enough personal savings to self-fund four years of development',
      'Valve was turned down by several publishers before Sierra signed Half-Life, which shipped to universal acclaim',
      'Steam launched in 2003, was required by Half-Life 2 in 2004, and became the dominant PC games storefront',
      'Valve operates with no traditional management hierarchy — a flat organisation described in its public employee handbook',
    ],
    sections: [
      {
        title: 'Microsoft Money and the Kirkland House',
        html: '<p>The Valve founding story is unusual among game studio origin narratives in that resource scarcity was not the constraint. Newell and Harrington had money — serious money, accumulated over a decade at one of the most valuable companies in the technology industry — and could fund extended development without external investment or publisher advances. This freedom shaped Half-Life\'s production profoundly: the game was scrapped and restarted fourteen months before its eventual release because the team concluded that what they had built was not good enough. No publisher-funded studio in 1997 had the financial cushion to make that decision. Valve did.</p><p>The team initially assembled in Newell\'s house before moving to a conventional office space in Kirkland. Many of the founding employees were recruited from the game-development community rather than from Microsoft; the studio did not leverage the Microsoft network for talent so much as Newell\'s and Harrington\'s personal judgement about who was making interesting work in game development in the mid-1990s. Ken Birdwell, the engineer who managed Half-Life\'s production restart, and Ted Backman, who contributed to the design language, both came from game-development backgrounds rather than the technology industry that funded the studio.</p>',
      },
      {
        title: 'Steam and the Platform Pivot',
        html: '<p>Half-Life 2\'s development coincided with Valve\'s recognition that PC game distribution was a problem they were positioned to solve. Physical retail for PC games in 2003 involved long supply chains, physical media, and retail margins that reduced developer revenue substantially; digital distribution was nascent and fragmented. Steam launched in September 2003 as a system for automatically updating Valve\'s own games; by the time Half-Life 2 shipped in November 2004, it had expanded to include third-party games and anti-piracy authentication. The requirement that Half-Life 2 purchasers activate through Steam — controversial at launch, when internet connectivity was far from universal — established the platform\'s user base at scale on the day of release.</p><p>The subsequent growth of Steam transformed Valve\'s business model more fundamentally than any game the studio could have produced. By 2012 Steam held an estimated 70 percent of the PC digital distribution market; by 2017 game purchases through it totalled about $4.3 billion a year by Steam Spy’s estimate, with Valve taking a standard 30 percent commission. The two former Microsoft employees who invested their savings in a game studio in Kirkland had, by the second decade of the 2000s, built a platform business that generated more revenue than most publishers. Half-Life remains the founding myth; Steam is the actual commercial legacy.</p>',
      },
    ],
  },
  {
    id: 'looking-glass',
    sources: [
      { title: 'Looking Glass Studios', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Looking_Glass_Studios' },
    ],
    name: 'Looking Glass Studios',
    foundedYear: 1992,
    founders: ['Paul Neurath', 'Ned Lerner'],
    location: 'Cambridge, Massachusetts, USA',
    firstGame: 'Ultima Underworld: The Stygian Abyss (1992)',
    era: '1992 – 2000',
    description: 'Looking Glass Studios grew out of the Blue Sky Productions team at Origin Systems, where a group of developers had built a fully immersive 3D dungeon game that Origin published but did not fully understand.',
    longDescription: 'Paul Neurath founded Blue Sky Productions in Cambridge, Massachusetts in 1990, originally intending to build simulation software. The team pivoted to game development and produced Ultima Underworld: The Stygian Abyss — a fully first-person 3D dungeon with texture-mapped walls, physics, and genuine simulated systems — in close collaboration with Origin Systems, which published it in 1992. The game was technically years ahead of Doom and presented an immersive world simulation that would not be equalled in commercial game development until the late 1990s. Blue Sky renamed itself Looking Glass Technologies and then Looking Glass Studios as the team grew; alumni of the studio went on to found Irrational Games and shape projects such as Ion Storm\'s Deus Ex, while studios like Arkane built directly on its work, making Looking Glass\'s Cambridge office one of the most generative studios in game development history despite its modest commercial output and 2000 closure.',
    keyFacts: [
      'Ultima Underworld (1992) featured a fully texture-mapped 3D world in March 1992, two months before Wolfenstein 3D and more than a year and a half before Doom',
      'John Carmack and John Romero saw an early Ultima Underworld demo, and its texture mapping influenced id Software\'s Catacomb 3-D',
      'Looking Glass alumni founded Irrational Games (Ken Levine and Jonathan Chey); Arkane built directly on its design tradition',
      'The studio closed in 2000 despite critical acclaim; System Shock 2 (1999) was its final major release',
    ],
    sections: [
      {
        title: 'Before Doom, There Was Underworld',
        html: '<p>The timeline of 3D game development is frequently told as a story in which id Software\'s Wolfenstein 3D (1992) and Doom (1993) invented immersive first-person games. Looking Glass Studios\' history is a corrective to that narrative. Ultima Underworld: The Stygian Abyss shipped in March 1992, two months before Wolfenstein 3D, and presented a game world that was more technically sophisticated in almost every respect: true vertical look (you could look up and down), texture mapping on both floors and ceilings as well as walls, physics that let objects slide on inclined surfaces, and a simulated world where enemies had their own territories and behaviours. Looking Glass\'s Doug Church and Paul Neurath have both recalled John Carmack seeing an early demo of the game, and Underworld\'s texture mapping influenced id Software\'s Catacomb 3-D, the precursor to Wolfenstein 3D.</p><p>Origin Systems published Ultima Underworld but was not entirely equipped to market it. The Ultima brand carried associations with overhead-perspective RPGs; a first-person 3D dungeon was outside Origin\'s existing customer expectations. The game found its audience anyway — it sold well enough to warrant a sequel — but the commercial relationship between Blue Sky\'s technical ambitions and Origin\'s publishing infrastructure was always uneasy. The studio\'s independence, formalised when it became Looking Glass Studios, was the logical consequence of a team whose work consistently exceeded what its publishing partners could adequately represent to the market.</p>',
      },
      {
        title: 'The Studio That Trained Everyone Else',
        html: '<p>Looking Glass Studios produced a relatively small catalogue across its eight-year existence — Ultima Underworld I and II, System Shock, Thief: The Dark Project, Thief II: The Metal Age, System Shock 2 — but the studio\'s impact on game design is disproportionate to its output because of where its alumni went. Ken Levine left Looking Glass to found Irrational Games, where he directed System Shock 2 with Looking Glass and then BioShock (2007) — a direct spiritual successor to the immersive simulation games he had learned at Looking Glass. Harvey Smith, Doug Church, and Warren Spector each brought Looking Glass\'s design philosophy of systemic, player-driven problem-solving to projects at Ion Storm, Arkane, and Junction Point.</p><p>Arkane Studios — founded by Raphael Colantonio, who was profoundly influenced by Looking Glass\'s output — produced Dishonored (2012) and Prey (2017) as explicit extensions of the immersive sim tradition Looking Glass had established. The studio never cited Looking Glass as a direct parent company, but the design lineage is continuous and acknowledged. Looking Glass closed in May 2000 amid financial difficulties, two months after Thief II\'s release, having run out of the runway it needed to survive to the next project. Its games remain in print, its influence on game design remains active, and its alumni continue to produce work that demonstrates what the studio had taught them.</p>',
      },
    ],
  },
  {
    id: 'black-isle',
    sources: [
      { title: 'Black Isle Studios', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Black_Isle_Studios' },
    ],
    name: 'Black Isle Studios',
    foundedYear: 1996,
    founders: ['Feargus Urquhart'],
    location: 'Irvine, California, USA',
    firstGame: 'Fallout (1997)',
    era: '1996 – 2003',
    description: 'Black Isle Studios was Interplay\'s internal RPG division, carved out as a semi-autonomous label under Feargus Urquhart, which produced Fallout, Planescape: Torment, and the Baldur\'s Gate series in a creative explosion that lasted less than a decade.',
    longDescription: 'Black Isle was not an independent studio but an internal division of Interplay Productions, formalised in 1996 under producer Feargus Urquhart to focus Interplay\'s RPG development efforts. Urquhart had been at Interplay since 1994 and convinced the company\'s leadership that a dedicated RPG team with its own brand identity would be more commercially effective than distributing RPG projects across the studio. The arrangement was unusual: Black Isle had significant creative autonomy, a distinct name used in game marketing, and a culture separate from Interplay\'s other divisions. The division\'s output between 1997 and 2002 — Fallout, Fallout 2, Baldur\'s Gate I and II (developed by BioWare and produced by Black Isle), Icewind Dale, and Planescape: Torment — constitutes the most concentrated body of acclaimed Western RPG work in the medium\'s history. Interplay\'s financial deterioration closed Black Isle in December 2003; Urquhart and several senior staff had already left that summer to found Obsidian Entertainment.',
    keyFacts: [
      'Formally a division of Interplay, not an independent studio — Black Isle had no separate legal existence',
      'Fallout (1997) was inherited from a cancelled GURPS licence project and redesigned by Urquhart\'s team',
      'Planescape: Torment (1999) has more written words than most novels and is frequently cited as the best-written RPG ever made',
      'Urquhart and senior staff founded Obsidian Entertainment in mid-2003, months before Black Isle closed',
    ],
    sections: [
      {
        title: 'The Interplay RPG Division',
        html: '<p>Black Isle\'s semi-autonomous structure within Interplay gave it a creative latitude that fully independent studios of the late 1990s — dependent on publisher advances and approval — often lacked. Interplay\'s founder Brian Fargo had built the company on RPGs, and his confidence in Urquhart\'s team meant that projects like Planescape: Torment — which took as its central mechanic the repeated death and resurrection of the player character, and which prioritised written dialogue over combat — were approved and completed despite their obvious commercial risk. No external publisher would have funded Torment\'s three-year development on the terms that Interplay provided internally.</p><p>The division\'s name and branding were Urquhart\'s deliberate choice. "Black Isle" signalled a separate identity — a place apart, with its own character — rather than a product line. Games shipped as "Black Isle Studios presents" on their title screens, and the marketing treated the label as a brand that players should seek out rather than a division of a larger company. This was prescient: when Interplay\'s financial situation deteriorated in 2002 and 2003, the Black Isle brand had enough independent recognition that Urquhart\'s team could recruit under it and transition to a new entity with a pre-existing audience.</p>',
      },
      {
        title: 'Fallout and the Obsidian Continuity',
        html: '<p>Fallout began not at Black Isle but in a different form entirely: Interplay had licensed the GURPS tabletop role-playing system from Steve Jackson Games to build a post-apocalyptic RPG, and development proceeded under that licence until creative differences ended the arrangement. The project became Fallout with its own internal attribute system — SPECIAL — and a tonal shift toward dark comedy and 1950s retrofuturism that was not in the original design documents. Urquhart\'s team inherited a partial product and shaped it into a game with a distinctive voice and structural design — a large open world with multiple solutions to most problems and a defined time pressure that could be ignored — that was unlike anything in the RPG landscape of 1997.</p><p>Fallout 2 (1998), Baldur\'s Gate II (2000), and Icewind Dale (2000) followed in rapid succession, each demonstrating the division\'s consistency of craft across different settings and tones. The closure of Black Isle in December 2003 — announced abruptly, with employees learning about it through news articles rather than internal communication — ended the division\'s output but not its lineage. Obsidian Entertainment, founded months earlier in 2003, included Urquhart, Chris Avellone (the primary writer of Planescape: Torment), and most of the Black Isle senior design staff. Obsidian\'s subsequent output — Fallout: New Vegas (2010), Pillars of Eternity (2015) — continues the design tradition that Urquhart\'s division established in Irvine between 1997 and 2003.</p>',
      },
    ],
  },
  {
    id: 'bullfrog',
    sources: [
      { title: 'Bullfrog Productions', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bullfrog_Productions' },
    ],
    name: 'Bullfrog Productions',
    foundedYear: 1987,
    founders: ['Peter Molyneux', 'Les Edgar'],
    location: 'Guildford, Surrey, England',
    firstGame: 'Druid II: Enlightenment (1987)',
    era: '1987 – 2001',
    description: 'Bullfrog Productions was founded in a garage in Guildford by Peter Molyneux and his business partner Les Edgar, growing from a database software company into the creator of Populous, Theme Park, and Dungeon Keeper.',
    longDescription: 'Peter Molyneux and Les Edgar founded Bullfrog Productions in 1987, initially intending to sell database software for small businesses. The company was operating from a garage in Guildford, Surrey — a location that became part of the founding myth — and generating so little revenue that Molyneux has described the early years as genuinely desperate. A chance contact with Commodore led to a deal to bundle a game with Commodore hardware; Molyneux, who had no game development experience, produced a game called Populous by working eighteen-hour days for six months. Populous (1989) invented the god game genre, sold four million copies, and transformed Bullfrog from a failing database company into one of the most creative studios in British game development. Theme Park (1994) and Dungeon Keeper (1997) followed, each pioneering a genre that no one else had attempted, before Electronic Arts\' acquisition of the studio and Molyneux\'s departure to found Lionhead in 1997 closed the most inventive chapter of Bullfrog\'s history.',
    keyFacts: [
      'Bullfrog\'s founding business was database software — game development began as an accident of necessity',
      'Populous (1989) invented the god game genre and sold four million copies from a Guildford garage origin',
      'Electronic Arts acquired Bullfrog in 1995; Molyneux left in 1997 to found Lionhead Studios',
      'Dungeon Keeper (1997) was the last major Bullfrog game before EA absorbed the studio entirely',
    ],
    sections: [
      {
        title: 'The Garage That Invented God Games',
        html: '<p>Peter Molyneux tells the story of Populous\'s development with consistent self-deprecation: he did not know how to make a game, had never shipped a game, and produced Populous in a state of continuous improvisation while the deadline approached. The core mechanic — players alter terrain to guide followers who build and reproduce autonomously — emerged from experimentation rather than design intention. Molyneux has said that the moment he realised he had a game rather than a technology demonstration was when he found himself playing it instead of developing it: the emergent behaviour of the followers, the satisfaction of raising land and watching a settlement grow, produced a feedback loop he had not planned and could not stop experiencing.</p><p>Commodore\'s distribution arrangement gave Populous an audience that a Guildford garage startup could not otherwise have reached. Electronic Arts picked up worldwide publishing rights after seeing the game at a trade show, and the resulting sales — four million copies by 1990, unprecedented for a European-developed title — made Bullfrog instantly solvent and expanded the team from a handful of people to a proper studio. Molyneux\'s reputation as a designer who invented genres rather than refined them was established with Populous and sustained through Theme Park, Theme Hospital, and Dungeon Keeper, each of which created a commercial category where none had existed.</p>',
      },
      {
        title: 'The EA Acquisition and Molyneux\'s Exit',
        html: '<p>Electronic Arts\' acquisition of Bullfrog in 1995 was part of a wider EA buying spree that also took in Origin Systems (1992) and Maxis (1997). The terms gave EA ownership of the studio while allowing Molyneux and the existing team creative autonomy, at least initially. Dungeon Keeper (1997) — a game in which players built dungeons, hired monsters, and defended against heroic invaders — was produced under EA ownership and represented Bullfrog\'s most mechanically sophisticated work. It also represented the end of the studio\'s founding creative direction: Molyneux left for Lionhead immediately after Dungeon Keeper\'s completion, taking much of the senior design team with him.</p><p>The Bullfrog that continued after Molyneux\'s departure produced Theme Park World (1999) and several sequels before Electronic Arts wound down the label in 2001, absorbing its remaining staff into EA UK. The garage-to-acquisition arc — from database software company to genre pioneer to EA property in fourteen years — is a template for how British game studios of the era were absorbed into the American publishing system that consolidated the industry in the late 1990s. Molyneux\'s Lionhead, which produced Black and White (2001) and Fable (2004), extended the god game tradition he had begun in Guildford into the following decade.</p>',
      },
    ],
  },
  {
    id: 'westwood',
    sources: [
      { title: 'Westwood Studios', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Westwood_Studios' },
    ],
    name: 'Westwood Studios',
    foundedYear: 1985,
    founders: ['Brett Sperry', 'Louis Castle'],
    location: 'Las Vegas, Nevada, USA',
    firstGame: 'Battletech: The Crescent Hawks\' Inception (1988)',
    era: '1985 – 2003',
    description: 'Westwood Studios was founded in Las Vegas in 1985 by Brett Sperry and Louis Castle, who began with contract work out of a garage and grew into the studio that defined the real-time strategy genre with Dune II and built the Command and Conquer franchise.',
    longDescription: 'Brett Sperry and Louis Castle founded Westwood Associates — the studio\'s original name — in Las Vegas in 1985, working at first out of a garage. The initial years involved contract development for other publishers, including Virgin Games and Electronic Arts, which allowed the studio to develop technical competence while generating revenue. Dune II: The Building of a Dynasty (1992), developed for Virgin Interactive, defined the conventions of the real-time strategy genre — resource collection, base building, unit production, map control — that Command and Conquer (1995) and Warcraft II (1995) subsequently popularised. Electronic Arts acquired Westwood in 1998; the studio was closed in 2003 after the disappointing performance of Command and Conquer: Renegade.',
    keyFacts: [
      'Founded in Las Vegas in 1985 by Brett Sperry and Louis Castle, starting out of a garage',
      'Dune II (1992) established the real-time strategy genre\'s fundamental conventions that Warcraft and StarCraft inherited',
      'Command and Conquer (1995) sold three million copies and defined the genre for a generation of PC players',
      'EA acquired Westwood in 1998 and closed it in 2003 — fifteen years after its first published game',
    ],
    sections: [
      {
        title: 'Starting Out in Las Vegas',
        html: '<p>Las Vegas was not, in the 1980s, a city associated with game development — it was associated with hospitality, gambling, and entertainment of a very different kind. The Westwood origin story\'s Las Vegas setting is incidental to the founding narrative but revealing about the period: game development in the mid-1980s had no geographic centre of gravity in the United States in the way that Silicon Valley was developing one for the hardware and software industries more broadly. A developer in Las Vegas with a computer and a phone line had roughly the same access to the tools of game development as one in Los Angeles or Boston. Sperry and Castle used that access with unusual tenacity.</p><p>The early contract work — developing games for other publishers, porting titles, doing the less glamorous technical labour that studios with proprietary IP hired out — built the programming and design skills that Dune II would require. Virgin Interactive\'s commission of a Dune game gave Westwood the license and the budget to produce something more ambitious than its contract output; Sperry and Castle\'s decision to make a strategy game rather than an adventure game based on the Dune property was a creative choice that the license terms permitted but did not dictate. The resulting design — which Castle and Sperry have described as emerging from frustration with the state of strategy games in 1991 — established conventions that the entire subsequent RTS genre built upon.</p>',
      },
      {
        title: 'Dune II and the RTS Template',
        html: '<p>Dune II: The Building of a Dynasty (1992) is credited as the first real-time strategy game not because it was the first game with real-time elements and strategic content — Stonkers (1983) and Herzog Zwei (1989) both predate it — but because it assembled the specific combination of mechanics that all subsequent RTS games would treat as foundational. Harvestable resources that funded unit production; a base construction system with building prerequisites; multiple distinct factions with different unit rosters; territory control through map revealed by line-of-sight and obscured by fog of war — each of these elements existed in incomplete form in earlier games, but Dune II combined all of them in a design that was both coherent and immediately legible to new players.</p><p>The game was a modest commercial success but an enormous design influence: Blizzard\'s Warcraft: Orcs and Humans (1994) was explicitly developed as "Dune II in a fantasy setting," and Westwood\'s own Command and Conquer (1995) refined the template to produce the best-selling RTS of the 1990s. C&C\'s live-action full-motion video cutscenes, its two-sided campaign structure (GDI vs. Brotherhood of Nod), and its Frank Klepacki soundtrack gave the RTS genre a cinematic quality that Dune II had not attempted and that competitors struggled to match. Electronic Arts\' acquisition of the studio that had invented the genre, and subsequent closure of it five years later, is one of the recurring patterns in game industry history: the purchase and dissolution of the creative entity that had generated the value being acquired.</p>',
      },
    ],
  },
  {
    id: 'double-fine',
    sources: [
      { title: 'Double Fine', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Double_Fine' },
    ],
    name: 'Double Fine Productions',
    foundedYear: 2000,
    founders: ['Tim Schafer'],
    location: 'San Francisco, California, USA',
    firstGame: 'Psychonauts (2005)',
    era: '2000 – present',
    description: 'Double Fine was founded by Tim Schafer after he left LucasArts, where he had spent eleven years writing and directing Maniac Mansion 2, Monkey Island 2, Day of the Tentacle, Full Throttle, and Grim Fandango.',
    longDescription: 'Tim Schafer joined LucasArts in 1989 as a programmer and tester, working his way to lead designer and then project lead on a series of acclaimed point-and-click adventure games that established his reputation as the most distinctive voice in the genre. Grim Fandango (1998), his final LucasArts project, was critically celebrated but commercially disappointing in a market that had largely moved on from adventure games; the experience of spending four years on a project that the publisher could not adequately market or distribute contributed to Schafer\'s departure in 2000. He founded Double Fine Productions with a small team of former LucasArts colleagues in San Francisco, securing a publishing deal with Microsoft for Psychonauts (2005) — a 3D platformer set inside characters\' psyches, with writing so characteristically inventive that it attracted a devoted following despite modest initial sales. Double Fine pioneered the game development Kickstarter model in 2012, raising $3.3 million for Broken Age (2014) and demonstrating that an audience for adventure games existed independently of publisher interest in funding them.',
    keyFacts: [
      'Schafer joined LucasArts in 1989 as a tester, worked up to lead designer over eleven years',
      'Grim Fandango (1998) won numerous awards but sold poorly — a commercial disappointment that prompted Schafer\'s departure',
      'Psychonauts (2005) sold only 400,000 copies initially but built a cult following that sustained a sequel fifteen years later',
      'Double Fine\'s 2012 Kickstarter passed $1 million within a day and raised $3.3 million in total — the first major game crowdfunding success',
    ],
    sections: [
      {
        title: 'Eleven Years at LucasArts',
        html: '<p>Tim Schafer\'s career at LucasArts from 1989 to 2000 is the most productive run of adventure game writing in the medium\'s history. Beginning as a programmer and tester on Maniac Mansion, he quickly moved into writing roles, co-writing Monkey Island 2: LeChuck\'s Revenge (1991) with Ron Gilbert and Dave Grossman. Day of the Tentacle (1993), which he co-directed with Grossman, is routinely cited as the funniest and most perfectly structured adventure game ever made. Full Throttle (1995) demonstrated that his humour could coexist with genuine menace and a rougher, more cinematic aesthetic than the Monkey Island games. Each project showed a writer who was developing his craft rather than repeating his successes.</p><p>Grim Fandango (1998) was Schafer\'s attempt to make a game that deserved comparison with the literary and film traditions it referenced — film noir, Mexican Day of the Dead iconography, Raymond Chandler dialogue. The game achieved that comparison on its own terms: its writing, characterisation, and visual design are genuinely distinctive in a way that few games of any era have matched. But LucasArts\' shift away from adventure games toward Star Wars properties, and the commercial performance that made that shift seem prudent, left Schafer without the institutional support for the kind of project he wanted to make next. His departure in 2000 was a resignation rather than a dismissal, but it amounted to the same outcome for LucasArts\' adventure game output: it ended.</p>',
      },
      {
        title: 'Psychonauts and the Kickstarter Decade',
        html: '<p>Double Fine\'s founding in a San Francisco office was funded by the Microsoft publishing deal for Psychonauts, which gave Schafer the budget and the time — three years — to build a 3D platformer on his own terms. Psychonauts was, like Grim Fandango before it, a critical success and a commercial underperformer: it sold around 400,000 copies across all platforms, not enough for Microsoft to consider the relationship worth continuing but enough to establish a devoted audience that kept the game in active discussion for years. The cult status that accrued to Psychonauts between 2005 and 2012 — driven by digital distribution making it accessible to players who had missed the initial release — eventually justified a sequel: Psychonauts 2 (2021), funded by a Fig campaign and Microsoft\'s acquisition of Double Fine in 2019.</p><p>The 2012 Kickstarter for Broken Age was the moment that changed Double Fine\'s public identity from a beloved mid-size studio into a model for an alternative game funding structure. The campaign\'s first day — $1 million in eight hours, $3.3 million total against a $400,000 goal — demonstrated to the entire industry that audiences would fund games directly, without a publisher\'s intermediation, if the creator had sufficient trust and the pitch was compelling. Double Fine produced Broken Age (2014) in two parts with the campaign funding; the game was received warmly without replicating the commercial scale of the Kickstarter campaign itself. But the model Schafer\'s studio demonstrated in 2012 enabled dozens of subsequent campaigns — Torment: Tides of Numenera, Bloodstained, Yooka-Laylee — that would not have been funded under the traditional publishing system.</p>',
      },
    ],
  },
  {
    id: 'treasure',
    sources: [
      { title: 'Treasure (company)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Treasure_(company)' },
    ],
    name: 'Treasure',
    foundedYear: 1992,
    founders: ['Masato Maegawa'],
    location: 'Tokyo, Japan',
    firstGame: 'Gunstar Heroes (1993)',
    era: '16-bit / 32-bit',
    description: 'Founded by Konami veterans exhausted by endless sequels, Treasure built a reputation as the finest action-game studio in the world — small, uncompromising, and technically fearless.',
    longDescription: 'Treasure was founded on 19 June 1992, its name chosen from the ambition of becoming a "treasure" to the industry. Its founder and president, Masato Maegawa, had learned programming in junior high school, studied it in college, and joined Konami on graduation. There he and the colleagues who would follow him worked on an extraordinary run of games: the arcade titles The Simpsons (1991) and Bucky O\'Hare (1992), and on the Super NES, Super Castlevania IV (1991), Contra III: The Alien Wars (1992), and Axelay (1992).\n\nThe break came from frustration. In 1991 Maegawa and several Konami colleagues began planning an original game — the project that would become Gunstar Heroes — and Konami rejected the concept. The team had grown increasingly weary of the company\'s reliance on sequels to established franchises like Castlevania and Teenage Mutant Ninja Turtles, and the rejection crystallised their decision to leave. Just over ten people founded Treasure with the explicit purpose of making original games.\n\nTheir first act was a statement of principle. Although nearly all the staff had built their careers on the Super NES at Konami, they chose to develop Gunstar Heroes (1993) for the Sega Genesis, because the Genesis\'s Motorola 68000 processor was necessary for the visual density and speed they wanted. It was a decision made on purely technical grounds, in defiance of their own experience, and it produced one of the most explosively inventive action games ever made.\n\nWhat followed was a catalogue of remarkable consistency and restlessness: Dynamite Headdy, Alien Soldier, Guardian Heroes, Mischief Makers, Sin and Punishment, and — most revered of all — the shoot-\'em-ups Radiant Silvergun (1998) and Ikaruga (2001), games of such depth and difficulty that they remain benchmarks of the genre. Treasure never grew large, never chased mass-market trends, and never abandoned its founding premise. It is the definitive example of a small studio surviving on craft alone.',
    keyFacts: [
      'Founded 19 June 1992 by Konami veterans, with just over ten staff',
      'The founders left after Konami rejected the concept that became Gunstar Heroes',
      'They were frustrated by Konami\'s growing reliance on sequels to Castlevania and TMNT',
      'Chose the Genesis over the SNES for Gunstar Heroes purely because its 68000 CPU suited the design',
    ],
    sections: [
      {
        title: 'Leaving Konami',
        html: '<p>Treasure exists because Konami said no. In 1991 Masato Maegawa and several colleagues — veterans of Super Castlevania IV, Contra III, and Axelay — proposed an original game and were turned down, at a moment when the team was already chafing at the company\'s dependence on sequels to Castlevania, Teenage Mutant Ninja Turtles, and other established properties. The rejected concept became Gunstar Heroes, and rather than abandon it, the group left to found their own studio in June 1992 with a little over ten people. The name they chose reflected the ambition: to be a treasure to an industry they felt was becoming complacent.</p>',
      },
      {
        title: 'Technical Fearlessness',
        html: '<p>Treasure\'s defining trait was a willingness to follow the technology rather than the safe path. Despite the fact that nearly all its staff had built their careers making Super NES games at Konami, the studio developed Gunstar Heroes for the Sega Genesis, because that machine\'s Motorola 68000 processor was the one capable of the visual density and speed the design demanded. That instinct — to choose whatever hardware would let the idea work, and to push it further than anyone thought reasonable — ran through everything that followed, from Alien Soldier and Guardian Heroes to the revered shoot-\'em-ups Radiant Silvergun and Ikaruga. Treasure stayed small, stayed original, and became one of the most respected studios in the medium on craft alone.</p>',
      },
    ],
  },
  {
    id: 'dma-design',
    sources: [
      { title: 'Rockstar North', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rockstar_North' },
    ],
    name: 'DMA Design',
    foundedYear: 1988,
    founders: ['David Jones', 'Russell Kay', 'Steve Hammond', 'Mike Dailly'],
    location: 'Dundee, Scotland',
    firstGame: 'Menace (1988)',
    era: '16-bit / 32-bit',
    description: 'A Dundee bedroom studio that made Lemmings, then invented the modern open-world game with Grand Theft Auto — and became Rockstar North.',
    longDescription: 'DMA Design began with a redundancy cheque. David Jones lost his job at the Timex factory in Dundee in 1987 and used the severance pay to buy an Amiga 1000, on which he developed the shoot-\'em-up Menace alongside friends Russell Kay, Steve Hammond, and Mike Dailly. The company was founded in 1988 in Jones\'s hometown of Dundee, and Menace, released that October under a six-game publishing deal with Psygnosis, sold 20,000 copies, earning Jones about £15,000 at 75p a copy — enough to prove the venture was real.\n\nThe studio\'s first phenomenon arrived in 1991. Lemmings was an ingenious puzzle game whose streams of suicidally oblivious creatures had to be guided to safety by assigning them specialised roles, and it sold 55,000 copies on its first day on the Amiga alone. Psygnosis pushed DMA hard to capitalise, and the studio produced Oh No! More Lemmings (1991), Lemmings 2: The Tribes (1993), and All New World of Lemmings (1994) as the franchise was ported to more than thirty platforms and sold millions.\n\nThe second phenomenon was larger still, and stranger in origin. The project began in 1995 as Race\'n\'Chase, a cops-and-robbers driving game, and grew into a "living city" in which the player played the criminal. The result was Grand Theft Auto, an enormously successful and enormously controversial title that spawned one of the biggest franchises in entertainment, and whose third instalment would go on to define the 3D open-world genre for the entire industry.\n\nSuccess made DMA an acquisition target. The studio was bought by Gremlin Interactive, beginning a chain of ownership changes that eventually delivered it into the hands of Take-Two, whereupon it was renamed Rockstar North — the studio it remains today. Few developers have created two franchises as culturally significant as Lemmings and Grand Theft Auto, and fewer still have done it from a bedroom in Dundee.',
    keyFacts: [
      'Founded 1988 in Dundee after David Jones bought an Amiga with Timex redundancy pay',
      'Debut game Menace (1988) sold 20,000 copies under a six-game Psygnosis deal',
      'Lemmings (1991) sold 55,000 copies on its first day on the Amiga',
      'Acquired by Gremlin Interactive and eventually renamed Rockstar North',
    ],
    sections: [
      {
        title: 'From Redundancy to Lemmings',
        html: '<p>The studio\'s origin is almost absurdly humble: David Jones was made redundant from Dundee\'s Timex factory in 1987 and spent the severance on an Amiga 1000, using it to build the shoot-\'em-up Menace with three friends. That game earned him a six-title deal with Psygnosis and £20,000, and DMA Design was in business. Four years later came Lemmings, a puzzle game of such immediate, universal appeal that it moved 55,000 copies on its first day on the Amiga and went on to reach more than thirty platforms and an estimated 15 million sales. For a bedroom studio in Scotland, it was an extraordinary arrival.</p>',
      },
      {
        title: 'Inventing Grand Theft Auto',
        html: '<p>DMA\'s second act reshaped the entire medium. The project began in 1995 as Race\'n\'Chase, a cops-and-robbers driving game, and was reworked into something far more ambitious — a "living city" in which the player played the criminal. Grand Theft Auto arrived as a top-down crime game, a commercial success and a lightning rod for controversy, and its 2001 sequel GTA III would drag the series into three dimensions and define the open-world genre for everyone who followed. The studio was acquired by Gremlin Interactive and, through a chain of ownership changes, became Rockstar North — meaning the team that made Lemmings also made the biggest entertainment franchise on earth.</p>',
      },
    ],
  },
  {
    id: 'sega-am2',
    sources: [
      { title: 'Sega AM2', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sega_AM2' },
    ],
    name: 'Sega AM2',
    foundedYear: 1984,
    founders: ['Yu Suzuki'],
    location: 'Tokyo, Japan',
    firstGame: 'Hang-On (1985)',
    era: '16-bit / 32-bit / 128-bit',
    description: 'Yu Suzuki\'s division drove Sega\'s arcade dominance for eighteen years — inventing the Super Scaler pseudo-3D game, then the polygonal 3D fighter, and finally the open-world epic Shenmue.',
    longDescription: 'Sega AM2 — Sega AM Research & Development No. 2 — was the arcade division led by Yu Suzuki, who headed it for eighteen years and in doing so produced perhaps the most consequential run of arcade games any single team has managed. Suzuki was the department\'s first manager, and its efforts culminated first in Hang-On (1985), a motorcycle racer played on a full-sized bike the player physically leaned into.\n\nThrough the mid-to-late 1980s, AM2 defined the Super Scaler era. Using custom sprite-scaling hardware, Suzuki\'s team produced games that simulated three-dimensional space without any polygons at all: the racers Hang-On, Out Run (1986), and Power Drift, and the rail shooters Space Harrier and After Burner. These were paired with hydraulic motion cabinets that tilted, rolled, and rotated the player in sync with the action — machines so physically spectacular that they turned the arcade into an experience a living room could not begin to imitate.\n\nThe second transformation was to true 3D. AM2\'s Virtua Racing (1992) brought real-time polygons to arcades, and Virtua Fighter (1993) established the 3D fighting game as a genre, with Virtua Fighter 2 (1994) running on Sega Model 2 hardware at 57.5 frames per second with motion-captured, texture-mapped fighters. Daytona USA followed. In the space of a decade, one division had defined two entirely different technological eras of arcade gaming.\n\nSuzuki\'s final ambition was the largest. Wanting to create something far longer and more detailed than an arcade game could contain, he conceived Shenmue as a multi-part epic — an enormously expensive, extraordinarily detailed open-world adventure for the Dreamcast that pushed the boundaries of what a game could simulate and became one of the medium\'s great beautiful failures. Suzuki left AM2 on 1 October 2003 to start a new studio, and Hiroshi Kataoka took charge. The division\'s legacy is written across the whole history of the arcade.',
    keyFacts: [
      'Led by Yu Suzuki for eighteen years, beginning with Hang-On (1985)',
      'Defined the Super Scaler era with Out Run, Space Harrier, and After Burner',
      'Pioneered polygonal 3D arcade gaming with Virtua Racing and Virtua Fighter',
      'Suzuki left AM2 on 1 October 2003; Hiroshi Kataoka succeeded him',
    ],
    sections: [
      {
        title: 'The Super Scaler Era',
        html: '<p>Before polygons, AM2 faked three dimensions better than anyone. Using custom sprite-scaling hardware, Yu Suzuki\'s team produced Hang-On, Out Run, Space Harrier, After Burner, and Power Drift — games that conjured convincing depth and speed entirely from scaled and rotated 2D sprites. Crucially, Suzuki paired them with cabinets that moved: full-sized motorcycles to lean, hydraulic cockpits that rolled and rotated in sync with the on-screen jet. The point was not merely graphical but physical, and it established AM2\'s governing conviction that the arcade\'s advantage over the home lay in experiences a living room could never reproduce.</p>',
      },
      {
        title: 'From Virtua Fighter to Shenmue',
        html: '<p>AM2 then reinvented itself for the polygon age. Virtua Racing (1992) brought real-time 3D to arcades, and Virtua Fighter (1993) created the 3D fighting game outright, with its Model 2 sequel rendering motion-captured, texture-mapped fighters at 57.5 frames per second. Having defined two technological eras, Suzuki pursued a third ambition: Shenmue, conceived as a multi-part epic and built as an obsessively detailed open world for the Dreamcast, simulating a Japanese town down to the contents of its drawers. Ruinously expensive and commercially disappointing, it nonetheless remains one of the medium\'s most influential works — and a fitting final statement from the division that spent eighteen years refusing to make ordinary games.</p>',
      },
    ],
  },
  {
    id: 'ensemble-studios',
    sources: [
      { title: 'Ensemble Studios', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ensemble_Studios' },
    ],
    name: 'Ensemble Studios',
    foundedYear: 1994,
    founders: [
      'Tony Goodman',
      'Rick Goodman',
      'John Boog-Scott',
    ],
    location: 'Dallas, Texas, USA',
    firstGame: 'Age of Empires (1997)',
    era: '1994 – 2009',
    description: 'Ensemble Studios grew out of a Dallas IT consultancy and built Age of Empires, the series that made historical real-time strategy a mainstream genre — then was bought by Microsoft for $100 million and closed eight years later.',
    longDescription: 'Tony Goodman founded Ensemble Studios in 1994 as an offshoot of Ensemble Corporation, the information-technology consulting firm he had started in Dallas in 1991; the game studio was formally incorporated in February 1996 with his brother Rick Goodman and John Boog-Scott as co-founders, borrowing the consultancy\'s name. In 1997 Goodman sold the consulting business and released Age of Empires through Microsoft. The gamble paid immediately: the game passed one million units by the end of its release year and roughly three million over its lifetime, establishing a formula — real-time strategy grounded in actual history, with a gentler learning curve than the genre\'s Command & Conquer-descended norm — that a large mainstream audience had been waiting for. Age of Empires II: The Age of Kings (1999) refined it into what many still regard as the genre\'s high-water mark. After six years and 8.5 million units sold, Microsoft acquired Ensemble outright in 2001 for $100 million. The studio stayed in its original Dallas high-rise until Microsoft relocated it to Plano in 2008, and it was announced for closure the same year, shutting down on 29 January 2009 following the release of Halo Wars. Goodman and a group of Ensemble veterans founded Robot Entertainment weeks later.',
    keyFacts: [
      'Grew out of Ensemble Corporation, Tony Goodman\'s Dallas IT consultancy founded in 1991',
      'Age of Empires (1997) sold over one million units in its first year and roughly three million lifetime',
      'Microsoft acquired the studio for $100 million in 2001 after 8.5 million units sold',
      'Closed on 29 January 2009, after the release of Halo Wars',
      'Goodman and Ensemble veterans founded Robot Entertainment in February 2009',
    ],
    sections: [
      {
        title: 'History as a Design Advantage',
        html: '<p>The real-time strategy genre Ensemble entered in 1997 was dominated by science fiction and near-future warfare — Dune II and Command & Conquer had set the template, and Warcraft had claimed fantasy. Age of Empires\' decision to build on actual human history was not merely a theme swap. It gave players a scaffold of intuition they already possessed: everyone understands that you gather food before you build an army, that stone walls beat wooden ones, that advancing an age should unlock better things. Where rival RTS games had to teach their fictions from scratch, Ensemble could lean on what a player already knew about the world.</p><p>That intuitive on-ramp is a substantial part of why Age of Empires reached audiences the genre had not previously touched. The series was approachable without being shallow, and its historical grounding gave it an educational sheen that made it welcome in places a game about space marines was not. Age of Empires II: The Age of Kings (1999) perfected the formula, and its enduring competitive community — still active decades later — is the clearest testament to how well the underlying design held up.</p>',
      },
      {
        title: 'Bought, Then Closed',
        html: '<p>Microsoft had published Ensemble from the beginning, and in 2001 it converted that relationship into ownership, paying $100 million for a studio whose games had moved 8.5 million units in six years. For a time the arrangement worked: the Age of Mythology spin-off and Age of Empires III followed, and Ensemble remained in the Dallas high-rise where it had always been. But by 2008 Microsoft had moved the studio to Plano and announced it would be shut down once Halo Wars — a real-time strategy game built on someone else\'s franchise rather than Ensemble\'s own — was delivered. The studio closed on 29 January 2009.</p><p>The sequence is a familiar one in the industry: a studio\'s independence is bought with a large cheque, its subsequent projects drift toward the parent\'s priorities, and closure arrives regardless of the work\'s quality. What distinguishes Ensemble is what happened next. Rather than scatter, Tony Goodman and a core of veterans founded Robot Entertainment within weeks, and the Age of Empires games themselves have outlived the company that made them — still played, still patched, still sold, thirty years on from a Dallas consulting firm\'s decision to make a game about history.</p>',
      },
    ],
  },
  {
    id: 'core-design',
    sources: [
      { title: 'Core Design', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Core_Design' },
    ],
    name: 'Core Design',
    foundedYear: 1988,
    founders: [
      'Jeremy Heath-Smith',
      'Simon Phipps',
      'Chris Shrigley',
      'Andy Green',
      'Rob Toone',
      'Terry Lloyd',
      'Dave Pridmore',
      'Kevin Norburn',
      'Greg Holmes',
    ],
    location: 'Derby, England',
    firstGame: 'Rick Dangerous (1989)',
    era: '1988 – 2006',
    description: 'Core Design was a Derby studio of Gremlin Graphics refugees that spent eight years making solid British games before Tomb Raider and Lara Croft turned it, briefly, into the most famous developer in the country.',
    longDescription: 'Core Design was founded on 13 May 1988 by a group of nine — most of them former Gremlin Graphics employees — in Derby, England, initially under the name Megabrite before rebranding that October. Through the late 1980s and early 1990s it built a reputation as a dependable British developer across the Amiga, Atari ST, and Mega Drive, with titles like Rick Dangerous and Chuck Rock. Everything changed in 1996. Toby Gard, who had joined in 1994 and became lead graphic artist, conceived the original design for Tomb Raider — including Lara Croft — and the game he built with Paul Douglas became a global phenomenon and one of the defining PlayStation titles. Lara Croft escaped the medium entirely, appearing on magazine covers, in advertising, and eventually in film. Gard left Core in 1997, unhappy with the direction the character was taking, and the studio was left to sustain an annualised sequel schedule set by parent company Eidos, which had acquired Core\'s owner CentreGold in 1996. The pace told: by the time of Tomb Raider: The Angel of Darkness (2003) the series\' reputation had eroded badly. In May 2006 Eidos sold Core\'s assets and staff to Rebellion Developments, keeping the Core brand and the Tomb Raider intellectual property for itself. The Derby studio, as Rebellion Derby, closed on 17 March 2010.',
    keyFacts: [
      'Founded 13 May 1988 in Derby by nine people, most of them ex-Gremlin Graphics; briefly named Megabrite',
      'Toby Gard joined in 1994 and conceived Tomb Raider and Lara Croft as lead graphic artist',
      'Gard left in 1997, shortly after Tomb Raider made the studio internationally famous',
      'Owner CentreGold was acquired by Eidos Interactive in 1996',
      'Eidos sold Core\'s assets and staff to Rebellion in 2006 but kept the Core brand and Tomb Raider IP',
    ],
    sections: [
      {
        title: 'Eight Years Before Lara',
        html: '<p>The Core Design that made Tomb Raider had already existed for eight years, and the studio\'s pre-1996 output explains a great deal about how it managed the game at all. Founded by Gremlin Graphics veterans who knew the British bedroom-to-boxed-product pipeline intimately, Core spent the late 1980s and early 1990s producing competent, commercially viable games across the Amiga, Atari ST, and Mega Drive — Rick Dangerous, Chuck Rock, and a long list of licensed and original titles. This was not a studio of visionaries waiting for a breakthrough; it was a working developer with real shipping discipline.</p><p>That grounding mattered. When Toby Gard\'s concept for a 3D archaeological adventure arrived, Core had the production capability to actually build it on unfamiliar hardware to a deadline — something a great many more ambitious studios of the era conspicuously lacked. Tomb Raider was a creative leap, but it was executed by people who had shipped a decade of games first.</p>',
      },
      {
        title: 'The Cost of an Icon',
        html: '<p>Lara Croft made Core Design famous and then made it unable to do anything else. Tomb Raider\'s success under Eidos ownership produced an expectation of a new entry every year — a schedule that gave a studio of Core\'s size no room to rebuild systems, rethink the formula, or rest. Toby Gard, the character\'s creator, left in 1997 after a single game, uncomfortable with how Lara was being marketed. The sequels arrived on time and sold, but the creative fatigue was visible by the turn of the decade, and Tomb Raider: The Angel of Darkness (2003) shipped in a state that damaged the franchise badly enough that Eidos handed the series to Crystal Dynamics.</p><p>The ending is bleakly instructive. In 2006 Eidos sold Core\'s people and assets to Rebellion while retaining the Core name and the Tomb Raider IP — the studio was separated from both its identity and the character it had created. Rebellion Derby closed in March 2010. Core Design spent eight years as a solid British developer, produced one of the most recognisable characters in entertainment, and was dismantled within a decade of doing so.</p>',
      },
    ],
  },
  {
    id: 'neversoft',
    sources: [
      { title: 'Neversoft', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Neversoft' },
    ],
    name: 'Neversoft',
    foundedYear: 1994,
    founders: [
      'Joel Jewett',
      'Mick West',
      'Chris Ward',
    ],
    location: 'Woodland Hills, California, USA',
    firstGame: 'Skeleton Warriors (1996)',
    era: '1994 – 2014',
    description: 'Neversoft was weeks from running out of money when Activision handed it a failing project — a rescue that led to Tony Hawk\'s Pro Skater and one of the most successful franchises of the PlayStation era.',
    longDescription: 'Neversoft was founded in July 1994 by three employees of the collapsing Malibu Interactive: Joel Jewett, a Montana-born certified public accountant who headed development there; Mick West, a programmer fresh off BattleTech: A Game of Armored Combat for the Genesis; and artist Chris Ward. Early work came through Playmates Toys, including the 1996 licensed platformer Skeleton Warriors, but by January 1998 the studio was nearly out of money. The reprieve came from Activision, which was looking for someone to salvage Apocalypse, a troubled internal project. Technology Neversoft had developed for an unreleased game called Big Guns proved ideal for the job, and Activision — impressed — put the studio on Apocalypse. By May 1998 that work was going well enough that the publisher asked Neversoft to prototype a skateboarding game. The prototype impressed, and the result shipped in 1999 as Tony Hawk\'s Pro Skater: a critical and commercial phenomenon whose two-minute runs, combo scoring, and licensed punk-and-hip-hop soundtrack defined an entire strain of PlayStation-era arcade sports. Activision acquired the studio outright in October 1999, months after the game\'s release.',
    keyFacts: [
      'Founded in July 1994 by three employees of the shrinking Malibu Interactive',
      'Joel Jewett was a certified public accountant heading development at Malibu Interactive',
      'Nearly ran out of money in January 1998 before Activision brought it in to rescue Apocalypse',
      'Tony Hawk\'s Pro Skater (1999) began as a prototype Activision requested in May 1998',
      'Activision acquired Neversoft in October 1999, shortly after the game\'s release',
    ],
    sections: [
      {
        title: 'Rescued by a Rescue Job',
        html: '<p>Neversoft\'s survival hinged on an unglamorous piece of work. In January 1998 the studio was a few weeks from insolvency, having spent four years on licensed contract projects that never broke it out of the low-margin work-for-hire tier. Activision, meanwhile, had a problem: Apocalypse, an internal project, was failing. The engine technology Neversoft had built for an unshipped game of its own, Big Guns, happened to suit exactly what Apocalypse needed, and that technical coincidence bought the studio a lifeline.</p><p>The important part is what the lifeline bought. Delivering on Apocalypse gave Neversoft credibility with a major publisher at precisely the moment that publisher was looking for someone to try a skateboarding game — an idea that had no obvious home and no proven audience. A studio that had gone under in early 1998 would never have received the call in May.</p>',
      },
      {
        title: 'Two Minutes at a Time',
        html: '<p>Tony Hawk\'s Pro Skater succeeded by ignoring simulation entirely. Real skateboarding is slow, repetitive, and mostly failure; Neversoft built something structured like an arcade game — a two-minute timer, a list of objectives, a combo system that rewarded chaining tricks into implausible scoring runs, and levels designed as playgrounds rather than replicas. The result was a game about flow and mastery that happened to be dressed as a sports title, and its short-session loop was ideally matched to how people actually played consoles in 1999.</p><p>The soundtrack did work of its own. Licensed punk and hip-hop tracks gave the game a cultural identity that reached well past skateboarding\'s existing audience, and for a large number of players Pro Skater functioned as a music discovery engine as much as a game. That combination — arcade design discipline plus a soundtrack that defined a subculture for a generation — turned a rescue-job studio into the maker of one of the PlayStation era\'s defining franchises, and led to Activision buying it outright before the year was out.</p>',
      },
    ],
  },
  {
    id: 'cinemaware',
    name: 'Cinemaware',
    foundedYear: 1986,
    founders: [
      'Bob Jacob',
      'Phyllis Jacob',
    ],
    location: 'Westlake Village, California, USA',
    firstGame: 'Defender of the Crown (1986)',
    era: '1986 – 1991',
    description: 'Cinemaware sold computer games as movies you could play — swashbucklers, gangster pictures, 1950s creature features — and built them for the Amiga, the one home machine that could make the pitch look true.',
    longDescription: 'Bob Jacob was a film buff, and Cinemaware was his theory of what computer games were for. Founded with his wife Phyllis in January 1986, initially under the name Master Designer Software, the company set out to make games that borrowed the genres, pacing and visual ambition of Hollywood pictures, prioritising spectacle, strong graphics and ease of play over depth of simulation. Its first release, Defender of the Crown in 1986, was a medieval strategy game built around jousts, sieges and swordfights that looked unlike anything else on a home computer, and it launched first on the Commodore Amiga. That choice was the company\'s method: its games generally debuted on the most graphically powerful home computers of the era — the Amiga, Apple IIGS and Atari ST — before being scaled down for everything else. The catalogue that followed ran through the film genres one at a time: The King of Chicago (1987) was a gangster picture, Rocket Ranger (1988) a Saturday-morning serial, It Came from the Desert (1989) a 1950s giant-ant B-movie, and Wings (1990) a First World War flying drama, alongside a TV Sports line covering football, basketball, baseball, boxing and hockey. Cinemaware went bankrupt in 1991, hit by falling sales in an economic downturn and by piracy on the Amiga so pervasive that the company threatened more than once to stop publishing for it. The name was bought in 1999 and revived in 2000 to remaster the old catalogue.',
    keyFacts: [
      'Founded in January 1986 by Bob and Phyllis Jacob, originally as Master Designer Software',
      'Defender of the Crown (1986), its first game, debuted on the Commodore Amiga',
      'Deliberately launched titles on the Amiga, Apple IIGS and Atari ST, the most graphically capable computers of the time',
      'Each major release borrowed a film genre: swashbuckler, gangster picture, serial, creature feature, war drama',
      'Went bankrupt in 1991 after falling sales and heavy Amiga piracy; the trademark was bought in 1999 and revived in 2000',
    ],
    sections: [
      {
        title: 'The Interactive Movie Before CD-ROM',
        html: '<p>"Interactive movie" later came to mean full-motion video on CD-ROM, and it mostly meant disappointment. Cinemaware got there first with floppy disks and pixel art, and its version worked better because it never tried to be a film. It took the <em>grammar</em> of cinema — the establishing shot, the close-up, the cut to the villain, a score that swelled at the right moment — and wrapped it around short, legible pieces of play: a joust, a sword duel, a dogfight, a fistfight in a speakeasy.</p><p>The weakness was the same thing seen from the other side. The individual scenes were often thin as games. What Cinemaware sold was presentation, and presentation depended on the Amiga\'s graphics and sound. When the ports arrived on weaker machines, what remained was a simple game with the spectacle removed.</p>',
      },
      {
        title: 'The Amiga Problem',
        html: '<p>Cinemaware\'s identity was tied to the Amiga more closely than almost any American publisher\'s, and that bond was both its making and part of its undoing. The machine gave its games a showcase no rival computer could match. It also had one of the most active software piracy scenes of the era, and the company repeatedly threatened to stop publishing Amiga games because of how easily they were copied. Combined with falling sales during the economic downturn at the turn of the decade, it was enough to push Cinemaware into bankruptcy in 1991.</p>',
      },
    ],
    sources: [
      { title: 'Cinemaware', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cinemaware' },
      { title: 'The Replay Interviews: Bob Jacob', publisher: 'Game Developer', url: 'https://www.gamedeveloper.com/business/the-replay-interviews-bob-jacob' },
    ],
  },
  {
    id: 'toaplan',
    name: 'Toaplan',
    foundedYear: 1984,
    founders: [
      'Former staff of Orca and Crux, including Masahiro Yuge and Tatsuya Uemura',
    ],
    location: 'Tokyo, Japan',
    firstGame: 'Jongō (1984)',
    era: '1984 – 1994',
    description: 'A decade of arcade shooters from a small Tokyo studio that taught the genre much of its modern vocabulary — and whose collapse in 1994 seeded the companies that carried it forward.',
    longDescription: 'Toaplan\'s game division was formed in 1984 by a group of developers who had come from Orca and Crux, two small arcade makers, including the composers Masahiro Yuge and Tatsuya Uemura. Its first arcade game was Jongō in 1984, but the studio found its identity a year later with Tiger-Heli (1985), a vertically scrolling helicopter shooter and the company\'s first success in the genre it would come to define. Across the following decade Toaplan produced a run of shoot \'em ups that are still studied: Twin Cobra (1987), Truxton (1988), Zero Wing (1989) and Batsugun (1993), among others. The studio is widely regarded as one of the most influential Japanese developers of scrolling shooters, and Batsugun in particular pointed toward the dense, pattern-heavy style later called "bullet hell". Toaplan declared bankruptcy on 31 March 1994. Its end was also a dispersal: before and after the closure its staff went on to form or join Eighting, Tamsoft, Cave, Gazelle and Takumi, so that much of the late-1990s Japanese arcade shooter scene is Toaplan\'s alumni. Masahiro Yuge later formed Tatsujin, which holds the rights to nearly all of Toaplan\'s games and was acquired by Embracer Group in 2022.',
    keyFacts: [
      'The game division was formed in 1984 by former Orca and Crux staff, including composers Masahiro Yuge and Tatsuya Uemura',
      'Tiger-Heli (1985) was its first shoot \'em up and first hit',
      'Key titles include Twin Cobra (1987), Truxton (1988), Zero Wing (1989) and Batsugun (1993)',
      'Declared bankruptcy on 31 March 1994',
      'Staff went on to Eighting, Tamsoft, Cave, Gazelle and Takumi; the rights are now held by Tatsujin, acquired by Embracer Group in 2022',
    ],
    sections: [
      {
        title: 'Zero Wing, Twice Remembered',
        html: '<p>Zero Wing is a competent 1989 horizontal shooter that would be a footnote if not for the opening of its European Mega Drive release, whose English translation produced the line "All your base are belong to us." A decade later that line became one of the internet\'s first great memes, and for millions of people it is the only thing they know about Toaplan.</p><p>That is a strange fate for a studio whose real legacy is craft. Toaplan\'s shooters were built around readable enemy patterns, a tight relationship between risk and scoring, and a steady escalation of pressure — the grammar every later arcade shooter inherited.</p>',
      },
      {
        title: 'The Studio That Became a Scene',
        html: '<p>Toaplan\'s bankruptcy in 1994 did not end its style of game; it distributed it. Cave, founded by former Toaplan staff, built on Batsugun\'s dense bullet patterns with DonPachi and became the defining bullet-hell developer of the next two decades. Other alumni formed or joined Eighting, Tamsoft, Gazelle and Takumi. Few studios so small have had so much of an entire genre traced back to them.</p>',
      },
    ],
    sources: [
      { title: 'Toaplan', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Toaplan' },
    ],
  },
  {
    id: 'technos-japan',
    name: 'Technōs Japan',
    foundedYear: 1981,
    founders: [
      'Kunio Taki',
      'Takashi Hanya',
      'Takeo Hagiwara',
    ],
    location: 'Nakano, Tokyo, Japan',
    firstGame: 'Minky Monkey (1982)',
    era: '1981 – 1996',
    description: 'Three Data East veterans started it in a one-room apartment. Within six years it had invented the modern beat \'em up with Renegade and perfected it with Double Dragon.',
    longDescription: 'Technōs Japan was founded in 1981 by three staff members of Data East — Kunio Taki, Takashi Hanya and Takeo Hagiwara — and began operating out of a single-room apartment in Nakano, Tokyo. Its early arcade games, starting with Minky Monkey in 1982 and followed by titles including Zeroize, Eggs and Tag Team Wrestling in 1983, gave little hint of what was coming. The breakthrough was Renegade in 1986, released in Japan as Nekketsu Kōha Kunio-kun: a side-scrolling fight about a high-school student taking on gangs of thugs, which established the core of the beat \'em up — a walking brawler facing groups of enemies in street-level scenery. A year later Double Dragon took that idea and added what made the genre: two players fighting side by side, weapons picked up from the ground, and a scrolling street to fight along. It was a worldwide hit and the template for a decade of imitators. The Kunio-kun line became a franchise of its own, reaching Western players as River City Ransom and Super Dodge Ball, and the studio followed with games such as The Combatribes. Technōs\' final games were made for the Neo Geo, among them a Double Dragon fighting game based on the film, Voltage Fighter Gowcaizer, and a Neo Geo Super Dodge Ball. By 1996 the company had declared bankruptcy. Its properties passed to Million Co., Ltd, a licensing company formed to buy them, and in June 2015 Arc System Works acquired the whole Technōs catalogue.',
    keyFacts: [
      'Founded in 1981 by three former Data East staff: Kunio Taki, Takashi Hanya and Takeo Hagiwara',
      'Started in a single-room apartment in Nakano, Tokyo',
      'Renegade (1986), known in Japan as Nekketsu Kōha Kunio-kun, laid down the beat \'em up formula',
      'Double Dragon (1987) was a worldwide success and defined the co-operative side-scrolling brawler',
      'Declared bankruptcy by 1996; its IP went to Million Co., Ltd, and then to Arc System Works in June 2015',
    ],
    sections: [
      {
        title: 'From Kunio to Billy Lee',
        html: '<p>Technōs\' two great games are one idea developed twice. Renegade put a single fighter against gangs in a confined street, and the pleasure lay in crowd control — keeping enemies from surrounding you. Double Dragon added a second player, a scrolling stage and weapons that could be taken from enemies and turned on them, and in doing so gave the genre its enduring shape. Final Fight, Streets of Rage and the licensed brawlers of the early 1990s all follow the layout it set.</p><p>The Kunio-kun side of the company went in a different direction, turning its schoolboy hero into a recurring character across sports games, brawlers and the open-ended River City Ransom, a beat \'em up with shops, stats and a town to explore that was years ahead of its genre.</p>',
      },
    ],
    sources: [
      { title: 'Technōs Japan', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Techn%C5%8Ds_Japan' },
    ],
  },
  {
    id: 'hal-laboratory',
    name: 'HAL Laboratory',
    foundedYear: 1980,
    founders: [
      'Mitsuhiro Ikeda',
    ],
    location: 'Tokyo, Japan',
    firstGame: 'Computer software and peripherals (early 1980s)',
    era: '1980 – present',
    description: 'A Tokyo studio that began by making computer peripherals, nearly went bankrupt in the early 1990s, and was saved by Nintendo on condition that a young programmer named Satoru Iwata ran it. Its next game was Kirby\'s Dream Land.',
    longDescription: 'HAL Laboratory was founded on 21 February 1980 in Kanda, Tokyo, with Mitsuhiro Ikeda as its first president. Its early business was hardware and utilities — the company made peripherals including a universal remote and cables for electronic organisers — before it turned increasingly to games. The origin of its name is told two ways: Satoru Iwata said in 2005 that it came from the computer in 2001: A Space Odyssey, and in 2012 that each letter put the company "one step ahead of IBM".\n\nIwata, a gifted programmer, became central to HAL\'s game work on Nintendo\'s systems. By the early 1990s, however, the company was in serious trouble. The protracted development of the Famicom adventure game Metal Slader Glory contributed to debts of about ¥1.5 billion, and HAL was on the verge of bankruptcy. Nintendo agreed to rescue it on the condition that Iwata be appointed president.\n\nHis first release in that role, in 1992, was Kirby\'s Dream Land for the Game Boy, designed by Masahiro Sakurai. Kirby became HAL\'s signature series, and the studio went on to co-develop the Mother games and to create Super Smash Bros., first released in 1999. Iwata himself joined Nintendo in 2000 and became its president in 2002. HAL remains an independent company closely tied to Nintendo, with offices in Tokyo and Yamanashi.',
    keyFacts: [
      'Founded on 21 February 1980 in Kanda, Tokyo; Mitsuhiro Ikeda was its first president',
      'Began with hardware peripherals before concentrating on games',
      'Fell about ¥1.5 billion into debt after the long development of Metal Slader Glory',
      'Nintendo\'s rescue required Satoru Iwata to become president',
      'Created Kirby (1992) and Super Smash Bros. (1999); co-developed the Mother series',
    ],
    sections: [
      {
        title: 'Two Explanations for a Name',
        html: '<p>Iwata gave different accounts of the company name in different interviews — the menacing computer of 2001: A Space Odyssey, or a play on staying one letter ahead of IBM. Both are good stories, and HAL has never needed to choose between them.</p>',
      },
    ],
    sources: [
      { title: 'HAL Laboratory', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/HAL_Laboratory' },
    ],
  },
  {
    id: 'intelligent-systems',
    name: 'Intelligent Systems',
    foundedYear: 1986,
    founders: [
      'Toru Narihiro',
    ],
    location: 'Kyoto, Japan',
    firstGame: 'Ports and support work for Nintendo (1980s)',
    era: '1986 – present',
    description: 'Nintendo\'s behind-the-scenes programming unit that became a creator in its own right with Famicom Wars and Fire Emblem, then added Paper Mario, WarioWare and Panel de Pon.',
    longDescription: 'Intelligent Systems began in 1983 as Iwasaki Giken, a division of another company, and was established as a separate company by Toru Narihiro in December 1986. For its first years it served as an auxiliary programming team for Nintendo, porting software and building development tools. Its early credits include work on Mario Bros., Wild Gunman, Duck Hunt, Hogan\'s Alley, Donkey Kong 3, Devil World, Wrecking Crew and Metroid.\n\nThe studio moved into designing its own games at the end of the decade. Famicom Wars (1988) began the turn-based strategy series later known in the West as Advance Wars. Fire Emblem: Shadow Dragon and the Blade of Light (1990) was the first game for which Intelligent Systems led both design and graphics; it founded a tactical RPG series known for permanent character death. The company also made the competitive puzzle game Panel de Pon, Paper Mario for the Nintendo 64 in 2000, and later the WarioWare games.\n\nIntelligent Systems is independent but works almost exclusively with Nintendo. It moved into Nintendo\'s Kyoto Research Center in 2003 and in 2013 relocated near Nintendo\'s new headquarters in Kyoto.',
    keyFacts: [
      'Originated in 1983 as Iwasaki Giken; established as Intelligent Systems by Toru Narihiro in December 1986',
      'Began as a porting and tools team for Nintendo, working on games including Duck Hunt and Metroid',
      'Created the Famicom Wars / Advance Wars series in 1988',
      'Fire Emblem (1990) was the first game it led in both design and graphics',
      'Also developed Panel de Pon, Paper Mario and WarioWare',
    ],
    sections: [
      {
        title: 'From Support Team to Series Creator',
        html: '<p>Many Nintendo games of the mid-1980s passed through Intelligent Systems\' hands without its name being widely known. Its shift into original design produced two strategy series — Wars and Fire Emblem — that defined Nintendo\'s presence in a genre it otherwise rarely touched.</p>',
      },
    ],
    sources: [
      { title: 'Intelligent Systems', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Intelligent_Systems' },
    ],
  },
  {
    id: 'sensible-software',
    name: 'Sensible Software',
    foundedYear: 1986,
    founders: [
      'Jon Hare',
      'Chris Yates',
    ],
    location: 'Chelmsford, England',
    firstGame: 'Parallax (1986)',
    era: '1986 – 1999',
    description: 'Jon Hare and Chris Yates made Wizball, Mega-Lo-Mania, Sensible Soccer and Cannon Fodder — seven British number-one hits — before selling the company to Codemasters in 1999.',
    longDescription: 'Jon Hare and Chris Yates founded Sensible Software in March 1986, after a short spell working at LT Software in Basildon, and based it in Chelmsford. Their first games were for 8-bit machines: Parallax (1986) on the Commodore 64 and then Wizball (1987), an inventive shooter about restoring colour to a grey world that Zzap!64 later voted Game of the Decade. They also produced the Shoot-\'Em-Up Construction Kit (1987), which let players build their own shooters.\n\nOn the 16-bit computers Sensible became one of Britain\'s most popular developers. Mega-Lo-Mania (1991) was a compact real-time strategy game spanning eras of technology. Sensible Soccer (1992) presented football from a high, zoomed-out view with tiny players, fast passing and aftertouch on the ball, and became a fixture of the Amiga. Cannon Fodder (1993) applied a similar small-sprite style to a military strategy-action game with a satirical anti-war tone. Sensible World of Soccer (1994) expanded the football game with a vast database of real clubs and players and was later entered into Stanford University\'s Game Canon in 2006.\n\nThe studio spent heavily on an ambitious adventure, Sex \'n\' Drugs \'n\' Rock \'n\' Roll, which was abandoned after its publisher, GT Interactive, dropped it. Sensible Software was sold to Codemasters in 1999, ending its run in June that year, having produced seven number-one hit games.',
    keyFacts: [
      'Founded in March 1986 by Jon Hare and Chris Yates; based in Chelmsford',
      'Wizball (1987) was later voted Game of the Decade by Zzap!64',
      'Created Mega-Lo-Mania, Sensible Soccer and Cannon Fodder',
      'Sensible World of Soccer entered Stanford University\'s Game Canon in 2006',
      'Sold to Codemasters in 1999 after seven number-one hit games',
    ],
    sections: [
      {
        title: 'Small Sprites, Big Games',
        html: '<p>Sensible\'s best-known games share a look: tiny characters seen from far above, readable at a glance and quick to control. It let Sensible Soccer show much of the pitch at once and let Cannon Fodder move squads across wide maps — design decisions driven as much by playability as by the limits of the hardware.</p>',
      },
    ],
    sources: [
      { title: 'Sensible Software', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sensible_Software' },
    ],
  },
  {
    id: 'team17',
    name: 'Team17',
    foundedYear: 1990,
    founders: [
      'Michael Robinson',
      'Martyn Brown',
      'Debbie Bestwick',
      'Andreas Tadic',
      'Rico Holmes',
      'Peter Tuleby',
    ],
    location: 'Wakefield, England',
    firstGame: 'Full Contact (1991)',
    era: '1990 – present',
    description: 'Formed in 1990 by merging a British Amiga publisher with a Swedish development team, Team17 dominated the Amiga charts and then found a decades-long franchise in Worms.',
    longDescription: 'Team17 was created on 7 December 1990 by merging 17-Bit Software, a British publisher, with Team 7, a Swedish developer. Its co-founders included Michael Robinson, Martyn Brown and Debbie Bestwick, alongside Andreas Tadic, Rico Holmes and Peter Tuleby, and the company was based in Wakefield in West Yorkshire.\n\nIts first game, the fighting game Full Contact (1991), went straight to number one in the British charts, and the studio quickly became the leading name on the Amiga. Alien Breed, Project-X, Superfrog and Body Blows followed. By 1993, by Team17\'s own account, 90 percent of its games had reached the top of the charts and its products together accounted for half of all Amiga game sales.\n\nThe Amiga\'s decline might have ended the company, but Team17 had one more idea to sign. Programmer Andy Davidson had built an artillery game prototype in 1994 and showed it at a trade show; Team17 picked it up, retitled it Worms, and released it in 1995. Projected to sell around 60,000 copies, it shipped millions within its first year and became one of the longest-running series in British games. Team17 later became a publisher of independent games, floated on the Alternative Investment Market in May 2018 at a valuation of about £230 million, and in January 2025 rebranded its group as Everplay.',
    keyFacts: [
      'Formed on 7 December 1990 by merging 17-Bit Software with the Swedish developer Team 7',
      'Debut game Full Contact (1991) reached number one in the UK charts',
      'By 1993 its games accounted for half of all Amiga game sales',
      'Worms, created by Andy Davidson, was projected to sell 60,000 copies and shipped millions in its first year',
      'Listed on AIM in May 2018; the group rebranded as Everplay in January 2025',
    ],
    sections: [
      {
        title: 'The Amiga\'s House Studio',
        html: '<p>Few developers have been as closely tied to one machine as Team17 was to the Amiga in the early 1990s. Its run of chart-topping action games defined the platform\'s late commercial period — and Worms, a modest artillery game from an outside programmer, carried the company past the Amiga\'s collapse.</p>',
      },
    ],
    sources: [
      { title: 'Team17', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Team17' },
    ],
  },
  {
    id: 'factor-5',
    name: 'Factor 5',
    foundedYear: 1987,
    founders: [
      'Julian Eggebrecht',
      'Four other former Rainbow Arts staff',
    ],
    location: 'Cologne, Germany; later San Rafael, California',
    firstGame: 'Katakis (1988)',
    era: '1987 – 2009',
    description: 'Five former Rainbow Arts staff founded it in Cologne; it made Turrican II on the Amiga, moved to California to work with LucasArts, and pushed Nintendo hardware further than almost anyone with Rogue Squadron.',
    longDescription: 'Factor 5 was founded in Cologne in 1987 by five former employees of the German publisher Rainbow Arts, among them Julian Eggebrecht. Its early work was on the Amiga: Katakis (1988), the Amiga version of R-Type (1989), the Amiga Turrican (1990), Masterblazer (1990) and Turrican II: The Final Fight (1991), which became one of the best-regarded action games on the machine. The studio developed a reputation for technical skill, particularly in sound and graphics programming.\n\nTo work more closely with American partners such as LucasArts, Factor 5 set up a US company in San Rafael, California, in May 1996, and the core German team moved there later that year. The partnership produced Star Wars: Rogue Squadron (1998) for the Nintendo 64 and Star Wars Rogue Squadron II: Rogue Leader (2001), a GameCube launch title widely praised as one of the most technically impressive games of its generation. Factor 5 also built MusyX, an audio toolset and compression technology used on Nintendo platforms.\n\nIts later PlayStation 3 game, Lair (2007), was poorly received. The US company closed in May 2009 after the collapse of Brash Entertainment, the publisher behind its next project, and the original German company was liquidated in January 2011.',
    keyFacts: [
      'Founded in Cologne in 1987 by five former Rainbow Arts employees, including Julian Eggebrecht',
      'Made Amiga games including Katakis, R-Type and Turrican II: The Final Fight',
      'Opened a US company in San Rafael, California, in May 1996 to work with LucasArts',
      'Developed Star Wars: Rogue Squadron (1998) and Rogue Leader (2001)',
      'Created the MusyX audio tools for Nintendo platforms; closed its US company in May 2009',
    ],
    sections: [
      {
        title: 'Technical Showcase Studio',
        html: '<p>Factor 5\'s reputation rested on getting more from hardware than other developers did, from Amiga shooters to Rogue Leader on the GameCube. That strength made it a natural partner for Nintendo and LucasArts — and its fate shows how quickly even a skilled studio could be undone when a publisher failed.</p>',
      },
    ],
    sources: [
      { title: 'Factor 5', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Factor_5' },
    ],
  },
  {
    id: 'game-arts',
    name: 'Game Arts',
    foundedYear: 1985,
    founders: [
      'Yoichi Miyaji',
      'Takeshi Miyaji',
    ],
    location: 'Tokyo, Japan',
    firstGame: 'Thexder (1985)',
    era: '1985 – present',
    description: 'Two brothers founded it in 1985; it made the computer hits Thexder and Silpheed, then the Lunar and Grandia RPGs that gave Sega\'s CD and Saturn hardware some of their best-loved games.',
    longDescription: 'Brothers Yoichi and Takeshi Miyaji founded Game Arts on 2 March 1985 as a computer software company. Its first game, Thexder, released that year for the MSX and PC-88, was a fast side-scrolling action game starring a robot that could transform into a jet, and it became a major hit on Japanese computers. Silpheed (1986), a polygon-styled space shooter, followed.\n\nIn the West, Game Arts is best known for role-playing games. Lunar: The Silver Star (1992) on Sega\'s Mega-CD used the CD format for animated cut-scenes and vocal songs and became one of the add-on\'s defining titles, followed by Lunar: Eternal Blue. Grandia (1997), which debuted on the Sega Saturn, was praised for its lively battle system and sense of adventure and began another long-running series. The company also developed the Gungriffon series of mech combat games.\n\nGungHo Online Entertainment acquired Game Arts in 2005. Some of its staff later helped with the early development of Nintendo\'s Super Smash Bros. Brawl.',
    keyFacts: [
      'Founded on 2 March 1985 by brothers Yoichi and Takeshi Miyaji',
      'First game: Thexder (1985), for the MSX and PC-88',
      'Created the Lunar series, beginning with Lunar: The Silver Star (1992) on the Mega-CD',
      'Grandia debuted on the Sega Saturn in 1997',
      'Acquired by GungHo Online Entertainment in 2005',
    ],
    sections: [
      {
        title: 'Making the Most of the CD',
        html: '<p>Lunar arrived when CD-ROM consoles were often used for little more than video clips and CD audio. Game Arts used the space to add animated scenes and songs to a traditional RPG, showing how the format could enrich a game rather than replace it.</p>',
      },
    ],
    sources: [
      { title: 'Game Arts', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Game_Arts' },
    ],
  },
  {
    id: 'nazca',
    name: 'Nazca Corporation',
    foundedYear: 1994,
    founders: [
      'Takashi Nishiyama',
      'Kazuma Kujo',
      'Yoshihiko Kodo',
    ],
    location: 'Japan',
    firstGame: 'Neo Turf Masters (1996)',
    era: '1994 – 2001',
    description: 'A small team of former Irem staff that made just two games for SNK\'s Neo Geo — a golf game and Metal Slug — and was bought by SNK on the strength of them.',
    longDescription: 'Nazca was founded in May 1994 by a group of employees who left the arcade manufacturer Irem. Among them were Takashi Nishiyama, Kazuma Kujo and Yoshihiko Kodo, a former Irem executive who became Nazca\'s president. At Irem the team had worked on arcade action games including In the Hunt, GunForce II, Undercover Cops and Armed Police Unit Gallop, and that experience with detailed, hand-drawn sprite work carried directly into their new studio.\n\nNazca developed for SNK\'s Neo Geo and released two games in 1996. Neo Turf Masters was a polished arcade golf game. Metal Slug was the one that made the studio\'s name: a run-and-gun shooter built from enormously detailed pixel animation, with soldiers, tanks and explosions animated in a cartoon-like style and full of small jokes, it became one of the most celebrated 2D action games ever made.\n\nImpressed by the success of both titles, SNK formally acquired Nazca in October 1996, and the team continued working on the Metal Slug series within SNK. It disbanded after SNK filed for bankruptcy in 2001, but Metal Slug outlived it and remains one of the Neo Geo\'s signature series.',
    keyFacts: [
      'Founded in May 1994 by former Irem staff',
      'The team had previously worked on In the Hunt and GunForce II at Irem',
      'Released Neo Turf Masters and Metal Slug for the Neo Geo in 1996',
      'Acquired by SNK in October 1996',
      'Disbanded after SNK\'s 2001 bankruptcy',
    ],
    sections: [
      {
        title: 'Two Games, One Legacy',
        html: '<p>Few studios are remembered for so short a list of releases. Nazca\'s reputation rests almost entirely on Metal Slug, whose animation set a standard for 2D sprite work at the very moment the industry was abandoning 2D for polygons.</p>',
      },
    ],
    sources: [
      { title: 'Nazca Corporation', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nazca_Corporation' },
    ],
  },
  {
    id: 'sonic-team',
    name: 'Sonic Team',
    foundedYear: 1990,
    founders: [
      'Yuji Naka',
      'Naoto Ohshima',
      'Hirokazu Yasuhara',
    ],
    location: 'Tokyo, Japan',
    firstGame: 'Sonic the Hedgehog (1991)',
    era: '1990 – present',
    description: 'The Sega team that created Sonic the Hedgehog, took the character\'s name as its own in 1991, and went on to make NiGHTS into Dreams, Sonic Adventure and Phantasy Star Online.',
    longDescription: 'Sonic Team began in 1990 as a group inside Sega built around three people: programmer Yuji Naka, artist Naoto Ohshima and level designer Hirokazu Yasuhara. Their first game was Sonic the Hedgehog, released in 1991, and the team took the name Sonic Team with its release. The game gave Sega the fast, modern mascot it needed for the Mega Drive and turned the company into a serious rival to Nintendo.\n\nThrough the 1990s the team moved beyond Sonic. NiGHTS into Dreams (1996) was an original Saturn game built around flight and dream imagery. Sonic Adventure (1998) moved the series into 3D on the Dreamcast, and Phantasy Star Online (2000) brought online role-playing to consoles, letting Dreamcast players team up over the internet.\n\nIn 2000 Sega reorganised its development divisions into separate companies, and the team became Sonic Team Ltd., with Yuji Naka as chief executive. After Sammy Corporation acquired Sega in 2004, the studio was folded back into the company as an internal division, and it continues to develop the Sonic series.',
    keyFacts: [
      'Formed in 1990 around Yuji Naka, Naoto Ohshima and Hirokazu Yasuhara',
      'Took the name Sonic Team with the release of Sonic the Hedgehog in 1991',
      'Created NiGHTS into Dreams (1996) and Sonic Adventure (1998)',
      'Brought online console RPGs to the Dreamcast with Phantasy Star Online (2000)',
      'Became Sonic Team Ltd. in 2000 and was reintegrated into Sega after the 2004 Sammy merger',
    ],
    sections: [
      {
        title: 'Named After Its First Hit',
        html: '<p>Most studios name their games; Sonic Team was named by one. The team\'s identity has been tied to the character ever since, even as it built very different games — a flying dream adventure, an online RPG — around the same core of Sega designers.</p>',
      },
    ],
    sources: [
      { title: 'Sonic Team', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sonic_Team' },
    ],
  },
  {
    id: 'westone',
    name: 'Westone',
    foundedYear: 1986,
    founders: [
      'Ryuichi Nishizawa',
      'Michishito Ishizuka',
    ],
    location: 'Japan',
    firstGame: 'Wonder Boy (1986)',
    era: '1986 – 2014',
    description: 'The studio behind Wonder Boy and Monster World, named after its two founders — "Nishi" (west) and "Ishi" (stone) — and closely tied to Sega throughout its life.',
    longDescription: 'Ryuichi Nishizawa and Michishito Ishizuka founded the company in May 1986 under the name Escape. Worried that the name made them sound unreliable, they renamed it Westone, combining the meanings of their surnames: "nishi" (west) and "ishi" (stone). It became Westone Bit Entertainment in April 2000.\n\nWestone is best known for the Wonder Boy and Monster World series, which began with the arcade platformer Wonder Boy in 1986. The series grew from straightforward platforming into action role-playing, with equipment, shops and open exploration. Wonder Boy III: The Dragon\'s Trap (1989) for the Master System, in which a curse transforms the hero into different animals with different abilities, is the best-regarded entry, and Monster World IV (1994) brought the series to a colourful 16-bit close.\n\nWestone worked closely with Sega, which published most of its games. The company went bankrupt and entered liquidation on 1 October 2014, and the rights to its games passed to LAT Corporation. The Dragon\'s Trap returned in 2017 as a remake by the French studio Lizardcube.',
    keyFacts: [
      'Founded in May 1986 as Escape by Ryuichi Nishizawa and Michishito Ishizuka',
      'Renamed Westone after "nishi" (west) and "ishi" (stone) from the founders\' names',
      'Created the Wonder Boy and Monster World series, starting with Wonder Boy (1986)',
      'Most of its games were published by Sega',
      'Went bankrupt and entered liquidation on 1 October 2014',
    ],
    sections: [
      {
        title: 'From Platformer to Adventure',
        html: '<p>Westone\'s series evolved unusually far from where it started. Wonder Boy was a simple run-and-jump arcade game; within a few years its sequels had become open action-adventures with shops, equipment and transformations — an early example of a platformer growing into what would later be called a Metroidvania.</p>',
      },
    ],
    sources: [
      { title: 'Westone Bit Entertainment', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Westone_Bit_Entertainment' },
    ],
  },
];
