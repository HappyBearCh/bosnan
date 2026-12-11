'use strict'; module.exports = [
  {
    id: 'somari',
    sources: [
      { title: 'Somari', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Somari' },
    ],
    title: 'Somari: The Famicom Sonic Clone',
    baseGame: 'Sonic the Hedgehog',
    platform: 'Famicom',
    year: 1994,
    region: 'Asia',
    type: 'Unlicensed Port',
    era: '1990s',
    description: 'Somari is an unlicensed Famicom port of Sega\'s Sonic the Hedgehog, developed by Hummer Team and distributed across Asian markets. It replaces Sonic with a Mario-like character while retaining most of the original level structure.',
    longDescription: 'Released in 1994 by the prolific pirate developer Hummer Team, Somari attempted to bring Sonic the Hedgehog\'s gameplay to the Nintendo Famicom hardware that Sega\'s console never officially supported. The protagonist is a curious hybrid — wearing Mario\'s cap and bearing his likeness — hence the portmanteau name. Despite severe hardware limitations, Hummer Team managed a surprisingly faithful recreation of Green Hill Zone and several other stages. The cartridge circulated widely through Hong Kong and mainland Chinese toy markets, becoming one of the most recognizable bootlegs of the era.',
    keyFacts: [
      'Developed by Hummer Team, a prolific Taiwanese pirate studio',
      'The player character visually resembles Mario wearing Sonic-style shoes',
      'Several Sonic levels were faithfully recreated despite the Famicom\'s inferior hardware',
      'Multiple regional variants exist with slightly different title screens'
    ],
    notableFor: 'Being one of the most technically impressive unlicensed Famicom ports, blending two of gaming\'s biggest mascots.',
    sections: [
      {
        title: 'Development and Distribution',
        html: '<p>Hummer Team was among the most technically capable of the Taiwanese pirate cartridge houses, and Somari represents one of their more ambitious projects. The team reverse-engineered Sonic\'s physics and level data, then painstakingly adapted them to the Famicom\'s more limited 6502-based hardware.</p><p>Distribution happened primarily through the informal toy and electronics markets of Hong Kong, Shenzhen, and Taiwan, where unlicensed cartridges sat openly alongside legitimate software. The cartridge label design varied between print runs, and some versions carried fictitious publisher names to deflect scrutiny.</p><p>Despite having no advertising budget or retail backing, Somari achieved widespread recognition among pirate-game collectors and retro enthusiasts, eventually becoming a prized oddity in Western collections as the internet allowed these markets to be documented.</p>'
      },
      {
        title: 'Legacy and Collector Interest',
        html: '<p>Somari occupies a unique space in gaming history as a symbol of the grey-market creativity that thrived outside official licensing structures. It demonstrated that dedicated teams could produce credible conversions of seemingly impossible ports, even if the results were legally questionable.</p><p>Retro gaming communities have analysed Somari\'s code extensively, noting the clever tricks Hummer Team used to simulate Sonic\'s momentum-based movement on inferior hardware. YouTube videos showcasing the game regularly attract hundreds of thousands of views, introducing the cartridge to new generations of curious gamers.</p><p>Original cartridges in good condition now command modest premiums among collectors, and the game has been featured in documentaries about pirate gaming culture in Asia.</p>'
      }
    ]
  },
  {
    id: '52-in-1-multicart',
    sources: [
      { title: 'Multicart', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Multicart' },
    ],
    title: '52-in-1: The Asian Pirate Multicart Phenomenon',
    baseGame: 'Various',
    platform: 'Famicom',
    year: 1992,
    region: 'Asia',
    type: 'Pirate Compilation',
    era: '1990s',
    description: 'Pirate multicarts bundling dozens of Famicom games onto a single cartridge were ubiquitous across Asian markets throughout the late 1980s and 1990s. The 52-in-1 format was among the most common, offering titles ranging from legitimate hits to renamed duplicates.',
    longDescription: 'Multicarts emerged as a pragmatic solution for cost-conscious consumers in markets where official cartridges were expensive or unavailable. A single 52-in-1 cartridge could provide a family with dozens of gaming sessions for a fraction of the cost of one licensed game. Manufacturers padded game counts by including multiple versions of the same game with minor modifications, or by listing the same ROM twice under different names. Despite their deceptive marketing, these cartridges genuinely democratised gaming across much of Asia, Southeast Asia, and parts of Eastern Europe. The hardware itself was often surprisingly well-made, with cartridges designed to be indistinguishable from official releases at a glance.',
    keyFacts: [
      'Game counts were routinely inflated by duplicating ROMs with minor palette changes',
      'Multicarts were manufactured in China, Hong Kong, and Taiwan primarily',
      'They circulated widely in Southeast Asia, South America, and Eastern Europe',
      'Some multicarts included original homebrew titles alongside pirated hits'
    ],
    notableFor: 'Democratizing video game access for millions of players in markets underserved by official distribution.',
    sections: [
      {
        title: 'How Multicarts Were Made',
        html: '<p>Pirate multicart manufacturers sourced ROM dumps of popular Famicom titles and consolidated them onto custom multi-game boards using bank-switching hardware. A simple menu system — typically a scrolling list or grid — allowed players to select their game, at which point the board would map the correct ROM bank into the processor\'s address space.</p><p>The game counts advertised on packaging were almost always exaggerated. A "52-in-1" might contain 20 to 30 unique games padded with alternate versions, palette swaps, or simply the same ROM listed twice. Consumers were generally aware of this practice but accepted it as part of the grey market\'s nature.</p><p>Quality control varied enormously. Some manufacturers used durable PCBs and quality connectors, while others cut corners that led to unreliable contacts and frequent game crashes.</p>'
      },
      {
        title: 'Cultural and Economic Impact',
        html: '<p>In countries where official Nintendo distribution was absent or prohibitively expensive, multicarts were often the primary way children accessed video games. Entire generations of gamers in Vietnam, Indonesia, and parts of South America grew up with these cartridges as their main gaming experience.</p><p>The multicart trade supported a shadow economy of small-scale distributors, market-stall vendors, and backroom duplicators. Local entrepreneurs would purchase bulk cartridges from Chinese manufacturers and resell them through informal networks, creating employment and a genuine consumer electronics ecosystem outside official channels.</p><p>Retro gaming historians now treat these artifacts as important cultural objects, documenting the ways informal markets filled gaps left by official distribution systems.</p>'
      }
    ]
  },
  {
    id: 'tengen-tetris',
    sources: [
      { title: 'Tetris (Tengen)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tetris_(Tengen)' },
    ],
    title: 'Tengen Tetris: The Unlicensed NES Version',
    baseGame: 'Tetris',
    platform: 'NES',
    year: 1989,
    region: 'North America',
    type: 'Unlicensed Port',
    era: '1980s',
    description: 'Tengen released an unlicensed version of Tetris for the NES in 1989, having reverse-engineered Nintendo\'s lockout chip after obtaining what they believed was a legitimate license from the Tetris rights holders. Nintendo won a legal injunction and the cartridge was recalled after only a few weeks on shelves.',
    longDescription: 'The story of Tengen\'s Tetris is one of the most dramatic licensing disputes in gaming history. Tengen, Atari Games\' console division, believed they had secured rights to publish Tetris through a deal with Mirrorsoft, only to discover Nintendo held the key home console rights exclusively. Rather than accept Nintendo\'s licensing terms — which they viewed as anticompetitive — Tengen reverse-engineered the 10NES lockout chip and released their version anyway. The Tengen cartridge was arguably superior to Nintendo\'s own version, featuring two-player simultaneous play and a wider variety of game modes. Nintendo\'s lawyers moved swiftly and Tengen\'s Tetris was pulled from shelves within weeks, making surviving cartridges relatively rare and highly sought by collectors today.',
    keyFacts: [
      'Tengen reverse-engineered Nintendo\'s 10NES lockout chip to release without a license',
      'The game featured two-player simultaneous co-op, absent from Nintendo\'s official version',
      'A legal injunction forced the cartridge off shelves after roughly a month of availability',
      'Surviving copies regularly sell for over $100 in collector markets'
    ],
    notableFor: 'Being at the centre of one of gaming\'s most consequential intellectual property battles, and for being arguably better than the licensed alternative.',
    sections: [
      {
        title: 'The Licensing Dispute',
        html: '<p>The rights to Tetris were notoriously tangled. Soviet software agency ELORG held the original rights, and a web of sublicensing deals involving Mirrorsoft, Spectrum HoloByte, and Bullet-Proof Software created genuine ambiguity about who could publish what on which platforms.</p><p>Tengen\'s parent company Atari Games genuinely believed their deal with Mirrorsoft granted them rights to the NES version. They were wrong — Nintendo had secured exclusive home console rights directly from ELORG — but the dispute required expensive litigation to resolve. The court sided firmly with Nintendo.</p><p>The case had lasting consequences for how the games industry handled licensing, and the tangled Tetris rights situation became a cautionary tale taught in entertainment law courses for decades afterward.</p>'
      },
      {
        title: 'Collector Value and Legacy',
        html: '<p>Because Tengen\'s Tetris was pulled so rapidly, authentic cartridges are significantly rarer than most NES titles. The black cartridge design — Tengen used distinctive oval-shaped black carts — makes it immediately recognizable, and collectors actively seek complete-in-box examples that can fetch substantial prices at auction.</p><p>The game\'s two-player simultaneous mode has been praised by retrospective reviewers as genuinely innovative, and many consider Tengen\'s version the superior Tetris experience despite its illegal status. Nintendo\'s official NES Tetris had no two-player mode at all.</p><p>The episode is frequently cited in discussions about platform holder power, third-party relations, and the ethics of reverse engineering — debates that remain relevant in modern gaming contexts.</p>'
      }
    ]
  },
  {
    id: 'action-52',
    sources: [
      { title: 'Action 52', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Action_52' },
    ],
    title: 'Action 52: The $199 Unlicensed NES Disappointment',
    baseGame: 'Original',
    platform: 'NES',
    year: 1991,
    region: 'North America',
    type: 'Unlicensed Original',
    era: '1990s',
    description: 'Action 52 was an unlicensed NES cartridge developed by Active Enterprises containing 52 original games, sold at the audacious price of $199. Nearly all games were severely buggy, unfinished, or simply unplayable, making it one of the most infamous releases in gaming history.',
    longDescription: 'Active Enterprises marketed Action 52 with extraordinary confidence, promising parents they could buy 52 games for the price of a few. The reality was a collection of shovelware so buggy that many entries crashed within seconds of play, lacked collision detection, or featured placeholder graphics that were never replaced. Active Enterprises even offered a $104,000 prize for beating one of its games, Ooze — a prize never awarded, because the game could not be completed. The cartridge bypassed Nintendo\'s licensing requirements entirely and was sold through mail order and small independent retailers. Active Enterprises also released a Sega Genesis version. The whole enterprise has since become a beloved artifact of gaming failure culture.',
    keyFacts: [
      'Sold for $199 at launch, more expensive than most legitimate game cartridges',
      'A $104,000 prize for completing Ooze was never claimed',
      'Many of the 52 games crash or freeze within moments of starting',
      'A Genesis version was also produced with similarly dismal quality'
    ],
    notableFor: 'Being one of the most spectacularly failed commercial gaming products ever released, and inspiring a cottage industry of YouTube content and fan projects.',
    sections: [
      {
        title: 'The Games and Their (Many) Flaws',
        html: '<p>Active Enterprises\' in-house development team, working under severe time and resource constraints, produced 52 game concepts that ranged from barely functional to completely broken. Common issues included missing enemy collision, infinite loops, games that ended immediately upon starting, and audio that looped a single grating sound effect indefinitely.</p><p>Cheetahmen, intended as Action 52\'s flagship franchise, was itself so buggy that legitimate completion was essentially impossible. Active Enterprises produced a sequel, Cheetahmen II, which was left unfinished and never officially released — though manufactured cartridges were discovered in a warehouse years later and sold to collectors.</p><p>Retrospective analysis has found evidence of genuine creative ambition buried under the technical incompetence, suggesting that with more time and skill the team might have produced something marginally playable.</p>'
      },
      {
        title: 'Cultural Legacy and Fan Revival',
        html: '<p>Action 52 became one of the first gaming products to achieve widespread notoriety through early internet gaming forums and later YouTube review channels. The Angry Video Game Nerd\'s episode on the cartridge introduced it to a massive modern audience, cementing its status as a monument to gaming failure.</p><p>Fan communities have since produced Action 52 Owns, a collaborative homebrew project where independent developers remade each of the original 52 games as they should have been. This community response transformed a bad product into a creative catalyst.</p><p>Surviving original cartridges remain common enough that prices stay modest, though sealed retail copies have commanded collector premiums. The cartridge serves as a recurring reference point in discussions about quality control, consumer protection, and the risks of the unlicensed software market.</p>'
      }
    ]
  },
  {
    id: 'wisdom-tree-bible-games',
    sources: [
      { title: 'Wisdom Tree', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Wisdom_Tree' },
    ],
    title: 'Wisdom Tree: Unlicensed NES Bible Games',
    baseGame: 'Original',
    platform: 'NES',
    year: 1991,
    region: 'North America',
    type: 'Unlicensed Original',
    era: '1990s',
    description: 'Wisdom Tree was a publisher that released a series of Christian-themed video games for the NES without Nintendo\'s licensing approval, distributing them through Christian bookstores and church networks rather than mainstream retail channels.',
    longDescription: 'Wisdom Tree emerged from the ashes of Color Dreams, a prior unlicensed NES publisher, pivoting to explicitly religious content after discovering that Christian retailers were willing to carry their products outside the Nintendo licensing framework. Titles like Bible Adventures, Spiritual Warfare, and Exodus: Journey to the Promised Land retold biblical stories through side-scrolling and adventure gameplay. The games were marketed directly to Christian families as wholesome alternatives to violent mainstream gaming. Because they bypassed Nintendo\'s standard retail channel entirely, Nintendo had little practical recourse despite the technical violation of their licensing requirements. The games reached a surprisingly large audience through church gift shops and Christian mail-order catalogues throughout the early 1990s.',
    keyFacts: [
      'Distributed exclusively through Christian bookstores and church networks, bypassing Nintendo retail entirely',
      'Wisdom Tree evolved directly from Color Dreams, an earlier unlicensed NES publisher',
      'Bible Adventures was among the best-selling titles, featuring Noah, Moses, and David stories',
      'The company later released PC and Super Nintendo versions of their catalogue'
    ],
    notableFor: 'Demonstrating that unlicensed software could succeed commercially by targeting a niche audience through alternative distribution channels.',
    sections: [
      {
        title: 'From Color Dreams to Wisdom Tree',
        html: '<p>Color Dreams had established the technical groundwork for defeating Nintendo\'s 10NES lockout chip, publishing a small library of secular unlicensed games with limited success through grey-market retail channels. When the company recognised the potential of the Christian market, it reinvented itself as Wisdom Tree with a focused content strategy.</p><p>The pivot proved commercially shrewd. Christian bookstores, which operated entirely outside Nintendo\'s retailer agreements, had no contractual reason to refuse the cartridges. Church communities actively sought out the games as gifts for children, creating an effective word-of-mouth distribution network that required minimal advertising spend.</p><p>Wisdom Tree\'s games were generally modest in technical quality but competent by unlicensed standards, and their explicit moral framing made them attractive to parents concerned about violent gaming content.</p>'
      },
      {
        title: 'Games and Reception',
        html: '<p>Bible Adventures collected three separate biblical platformer segments — Baby Moses, Noah\'s Ark, and David and Goliath — into a single cartridge. Players carried animals to an ark or navigated ancient Egypt in serviceable if unremarkable side-scrolling gameplay. The game became Wisdom Tree\'s best-known title and is still remembered fondly by players who received it as children.</p><p>Spiritual Warfare took a more action-oriented approach, casting players as an angelic warrior battling demonic forces through city environments in a Zelda-like top-down format. Its more sophisticated design made it a cult favourite among retro collectors regardless of religious affiliation.</p><p>Wisdom Tree titles are now widely available as ROM dumps and on reproduction cartridges, occupying an unusual niche as simultaneously unlicensed products and genuine cultural artifacts of early-1990s American Christian consumer culture.</p>'
      }
    ]
  },
  {
    id: 'cheetahmen-ii',
    sources: [
      { title: 'Action 52', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Action_52' },
    ],
    title: 'Cheetahmen II: The Unreleased Warehouse Find',
    baseGame: 'Original',
    platform: 'NES',
    year: 1992,
    region: 'North America',
    type: 'Unlicensed Original',
    era: '1990s',
    description: 'Cheetahmen II was an unfinished sequel to the Cheetahmen game from Action 52, left unreleased after Active Enterprises collapsed. Manufactured cartridges were discovered in a warehouse in the early 2000s and sold to collectors, creating an unusual situation where an unreleased game entered the collector market.',
    longDescription: 'Active Enterprises had ambitious plans to turn Cheetahmen into a multimedia franchise complete with cartoons and merchandise, but the company\'s financial collapse left the sequel incomplete and warehoused. When a large batch of cartridges was discovered years later, they were sold in lots to collectors, technically making Cheetahmen II one of the rarest commercially distributed NES games despite never having had an official release. The game is famously broken — certain levels are completely impassable due to programming errors — but fan communities have produced patched versions that correct the most egregious bugs. The Cheetahmen property has achieved ironic cult status far exceeding anything its creators intended.',
    keyFacts: [
      'Never officially released; cartridges were found in a storage warehouse years after Active Enterprises folded',
      'The game contains a game-breaking bug that makes certain levels impossible to complete',
      'Fan patches correcting the major bugs have been produced and are freely available',
      'The Cheetahmen characters were intended to anchor an entire multimedia franchise'
    ],
    notableFor: 'Being an officially unreleased game that nonetheless entered collector markets through a genuine warehouse discovery.',
    sections: [
      {
        title: 'Discovery and Sale',
        html: '<p>The precise circumstances of the Cheetahmen II cartridge discovery have become somewhat legendary in retro gaming circles. A large quantity of finished but unshipped cartridges were found in a storage facility, and their owner chose to sell them to collectors rather than dispose of them. This created the paradoxical situation of a brand-new, never-released NES game entering the collector market decades after the fact.</p><p>Because the cartridges were genuine manufactured products rather than reproductions, they occupy an ambiguous space in collector authenticity discussions. They are simultaneously the most authentic possible version of the game and technically unauthorised releases that bypassed any normal distribution process.</p><p>The initial lots sold briskly to collectors who recognised the historical curiosity, and prices for the cartridges have remained elevated relative to most unlicensed NES titles.</p>'
      },
      {
        title: 'Fan Community Response',
        html: '<p>The Cheetahmen II fan community, small but dedicated, undertook detailed reverse engineering of the game\'s code to identify and patch the bugs that prevented completion. These patches were released freely and demonstrated both the technical capability of retro gaming communities and the affection — however ironic — that existed for even deeply flawed gaming artifacts.</p><p>The broader Cheetahmen phenomenon, including both Action 52 and Cheetahmen II, has been extensively documented by retro gaming YouTubers and podcasters. The characters themselves — three cheetah brothers — have been the subject of fan art and even new fan-made games.</p><p>Active Enterprises\' ambitious failure serves as a recurring case study in the consequences of releasing unfinished software at premium prices, a lesson that remains relevant as modern crowdfunded games occasionally repeat similar patterns.</p>'
      }
    ]
  },
  {
    id: 'polystation',
    sources: [
      { title: 'Polystation', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Polystation' },
    ],
    title: 'Polystation: The PlayStation Clone Console',
    baseGame: 'Original',
    platform: 'Famicom',
    year: 1997,
    region: 'Asia',
    type: 'Clone Console',
    era: '1990s',
    description: 'The Polystation was a Famicom clone console designed to mimic the external appearance of Sony\'s PlayStation, fooling uninformed buyers into purchasing what was effectively an aging 8-bit machine in a modern-looking shell. It was manufactured in China and distributed widely across Asia and South America.',
    longDescription: 'The Polystation represented a particularly audacious category of consumer deception: hardware designed to be mistaken for a competitor\'s product. Its chassis was molded to closely resemble the original PlayStation, complete with similar button layouts and colour scheme, but inside was straightforward Famicom-compatible hardware capable of running nothing more sophisticated than NES-era software. Manufacturers sold it at prices significantly below the real PlayStation, targeting cost-conscious parents who might not recognise the difference. The console typically came bundled with a multicart containing dozens of Famicom games. Numerous regional variants existed under different names — the "Polystation" name was most common in Asia, while other markets saw "Game Station" and similar branding.',
    keyFacts: [
      'External design deliberately imitated the Sony PlayStation to mislead consumers',
      'Internal hardware was standard Famicom-compatible technology from the late 1980s',
      'Sold at a fraction of the PlayStation\'s price, targeting uninformed buyers',
      'Dozens of regional variants existed under different brand names across multiple continents'
    ],
    notableFor: 'Epitomizing the clone console market\'s willingness to deceive consumers through imitative industrial design.',
    sections: [
      {
        title: 'Design and Deception',
        html: '<p>The Polystation\'s designers put genuine effort into mimicking the PlayStation\'s distinctive exterior while keeping internal components as cheap as possible. The result was a convincing facsimile from across a store aisle but an obvious fraud upon closer inspection — the controller ports accepted Famicom-style plugs rather than PlayStation controllers, and the disc tray was either non-functional or absent entirely.</p><p>Marketing materials often used deliberately ambiguous language, presenting the console as a gaming machine without explicitly claiming compatibility with PlayStation software. This legal grey area protected manufacturers from the most straightforward trademark claims.</p>'
      },
      {
        title: 'Market and Variants',
        html: '<p>The Polystation became a template that other manufacturers copied freely, resulting in an ecosystem of PlayStation-mimicking Famicom clones with overlapping designs and varying brand names. Some versions introduced minor innovations such as built-in game libraries or slightly improved audio hardware, but all were fundamentally the same decade-old architecture.</p><p>In South America, where PlayStation distribution was limited and expensive, PlayStation-shaped Famicom clones found particularly large markets. Brazilian consumers encountered versions marketed under local brand names with regional multicart selections tailored to familiar titles.</p><p>Today the Polystation is a beloved artifact of late-1990s gaming culture, frequently featured in YouTube videos showcasing gaming oddities. Its combination of shameless imitation and cheerful obsolescence makes it an ideal subject for retrospective content.</p>'
      }
    ]
  },
  {
    id: 'street-fighter-vi-gba',
    title: 'Street Fighter VI (GBA): The Bootleg Fighting Game',
    baseGame: 'Street Fighter II',
    platform: 'Game Boy Advance',
    year: 2004,
    region: 'Asia',
    type: 'Unlicensed Port',
    era: '1990s',
    description: 'A bootleg Game Boy Advance cartridge appeared in Asian markets bearing the title Street Fighter VI — a game that did not exist — containing a degraded and unauthorised port of Street Fighter II content with modified sprites and menu graphics.',
    longDescription: 'The bootleg Street Fighter VI GBA cartridge exemplified the pirate game industry\'s practice of applying fictitious sequel numbers to unauthorised ports of existing games. By labelling a modified Street Fighter II port as "VI" rather than "II," manufacturers could sell the cartridge as a novel product to consumers unfamiliar with official release chronology. The game itself was a technically compromised port that dropped frames, simplified animations, and altered character sprites to avoid direct comparison with Capcom\'s legitimate releases. Despite its many flaws, the cartridge circulated widely enough to become a recognised item in GBA bootleg collecting circles. Similar fake-sequel tactics were applied to many other franchises by Asian pirate cartridge producers throughout the 2000s.',
    keyFacts: [
      'Named Street Fighter VI despite no legitimate game of that title existing at the time',
      'Content was a degraded unauthorised port of Street Fighter II gameplay',
      'Sprites and menus were modified to obscure their origin and avoid direct detection',
      'The fake-sequel naming tactic was common across many pirate GBA releases'
    ],
    notableFor: 'Demonstrating pirate publishers\' use of fictitious sequel numbers as a marketing and obfuscation tactic.',
    sections: [
      {
        title: 'Production and Distribution',
        html: '<p>Producing a GBA bootleg required more technical sophistication than earlier Famicom piracy due to the GBA\'s more complex cartridge architecture and the need to pass basic hardware authentication checks. Chinese pirate manufacturers developed specialised tooling for GBA cartridge production, enabling a wave of unlicensed releases throughout the handheld\'s commercial lifespan.</p><p>Street Fighter VI was one of many fighting game ports to appear in this ecosystem. The cartridges were distributed through the same informal market networks as Famicom-era bootlegs, appearing in toy markets and small electronics shops across China, Hong Kong, and neighboring countries.</p><p>Quality varied between print runs, with some cartridges suffering from save battery issues or connector problems that caused frequent crashes. The counterfeit cartridge shells were often convincingly similar to legitimate GBA releases in appearance.</p>'
      },
      {
        title: 'The Fake Sequel Phenomenon',
        html: '<p>The practice of labelling pirate ports with fictitious high sequel numbers served multiple purposes simultaneously. It implied the buyer was getting a recent, relevant entry in a popular franchise. It created plausible deniability for sellers, who could claim to be selling a new game rather than admitting to piracy. And it confused consumers enough to create uncertainty about whether they might be missing a real release.</p><p>Researchers documenting Asian GBA bootlegs have catalogued dozens of games using this tactic across franchises including Mario, Sonic, Pokémon, and various fighting game series. Fake "Street Fighter V" and "Street Fighter VI" cartridges appeared years before Capcom released games with those titles.</p><p>The phenomenon illustrates how pirate publishers operated with sophisticated understanding of their market — consumers who wanted prestige franchise content but had limited access to official retail channels or information to verify authenticity.</p>'
      }
    ]
  },
  {
    id: 'color-dreams-unlicensed',
    sources: [
      { title: 'Color Dreams', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Color_Dreams' },
    ],
    title: 'Color Dreams: Early Unlicensed NES Publishing',
    baseGame: 'Original',
    platform: 'NES',
    year: 1989,
    region: 'North America',
    type: 'Unlicensed Original',
    era: '1980s',
    description: 'Color Dreams was one of the first companies to crack Nintendo\'s 10NES lockout chip and publish games for the NES without a license, releasing a library of mostly mediocre original titles through independent retail channels from 1989 onward.',
    longDescription: 'Color Dreams\' engineers found a way to defeat Nintendo\'s CIC lockout chip, opening the NES platform to unauthorised publishing. The company released roughly a dozen original games across genres including action, puzzle, and adventure, though most received poor reviews due to limited development resources. Their games were sold through small independent retailers and mail order, avoiding the major chain stores that adhered to Nintendo\'s authorised retailer policies. Color Dreams\' significance lies less in their actual game quality than in pioneering the technical and commercial infrastructure for unlicensed NES publishing that other companies, including their own rebranded successor Wisdom Tree, would later use. The company operated openly and even engaged with gaming press, a boldness unusual for unlicensed publishers.',
    keyFacts: [
      'One of the first companies to defeat the NES 10NES lockout chip through reverse engineering',
      'Released approximately 12 original titles across multiple genres',
      'Sold through independent retailers and mail order, avoiding Nintendo-authorised stores',
      'The company later rebranded as Wisdom Tree to focus on Christian-themed games'
    ],
    notableFor: 'Pioneering the technical approach to unlicensed NES publishing that enabled an entire ecosystem of subsequent unauthorised releases.',
    sections: [
      {
        title: 'Breaking Nintendo\'s Lock',
        html: '<p>Nintendo\'s 10NES chip created an authentication handshake between cartridge and console that was designed to prevent unauthorised software from running. Rather than clone the chip, Color Dreams\' engineers devised a circuit that \'stunned\' the console\'s lockout chip with voltage spikes so that it never blocked the cartridge.</p><p>The achievement was technically notable and legally ambiguous. Nintendo argued the reverse engineering violated their intellectual property; Color Dreams contended they had a right to produce compatible products. This debate would be litigated repeatedly in various forms throughout the late 1980s and 1990s as other companies entered the unlicensed market.</p><p>Color Dreams operated somewhat openly, a calculated risk that seemed to bet Nintendo would find legal action against a small publisher more trouble than it was worth. The bet largely paid off — Color Dreams was never the subject of major Nintendo litigation.</p>'
      },
      {
        title: 'Legacy and Successor',
        html: '<p>Color Dreams\' game library is generally remembered as competent rather than impressive, with titles like Raid 2020 and Metal Fighter receiving middling contemporary reviews. The games were functional and occasionally showed creative spark, but resource constraints prevented them from competing with licensed Nintendo titles in quality.</p><p>The company\'s more lasting contribution was demonstrating the viability of unlicensed NES publishing as a business model. Their technical solutions and distribution strategies were adopted and refined by subsequent publishers, most directly by their own successor identity as Wisdom Tree.</p><p>Retro collectors seek Color Dreams cartridges more for historical significance than gameplay quality, and complete libraries of their releases are prized by NES historians who view the company as an important chapter in the console\'s unofficial ecosystem.</p>'
      }
    ]
  },
  {
    id: 'tectoy-master-system-brazil',
    sources: [
      { title: 'Tectoy', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tectoy' },
    ],
    title: 'TecToy: Brazil\'s Official Sega Licensee That Kept Going',
    baseGame: 'Various',
    platform: 'Sega Master System',
    year: 1989,
    region: 'South America',
    type: 'Unlicensed Port',
    era: '1980s',
    description: 'TecToy was Sega\'s licensed distributor in Brazil, but after Sega discontinued Western support for the Master System, TecToy continued manufacturing and selling the console and new software independently for years, producing localised ports and original games without ongoing Sega involvement.',
    longDescription: 'TecToy\'s relationship with the Brazilian market represents one of gaming\'s most unusual scenarios: a licensed partner that outlasted its licensor\'s interest in a market and effectively became an independent operator. After Sega shifted global focus to the Mega Drive and later platforms, TecToy continued selling Master System hardware and software in Brazil, where the console maintained genuine popularity long after it had been discontinued elsewhere. TecToy produced localised Portuguese versions of games, created original titles tailored to Brazilian audiences, and even manufactured their own hardware variants. By the mid-1990s, the Master System remained a viable commercial platform in Brazil largely because of TecToy\'s continued investment. The company has continued releasing Master System hardware in various forms into the 2020s.',
    keyFacts: [
      'TecToy was originally a legitimate Sega licensee, not a pirate operation',
      'Continued Master System production and software development after Sega abandoned Western markets',
      'Created Brazil-exclusive games and Portuguese localisations not available elsewhere',
      'Has released new Master System hardware variants as recently as the 2020s'
    ],
    notableFor: 'Sustaining a major gaming platform for over a decade beyond its global discontinuation through sheer market commitment.',
    sections: [
      {
        title: 'The Brazilian Master System Phenomenon',
        html: '<p>Brazil\'s gaming market in the late 1980s and 1990s was shaped by high import tariffs and limited official distribution. TecToy\'s decision to manufacture Master System hardware domestically made it significantly more affordable than imported alternatives, giving Sega\'s 8-bit console a market penetration in Brazil that it never achieved elsewhere in the world at that stage of its life cycle.</p><p>The Master System\'s Brazilian popularity created a self-sustaining market. With millions of consoles in homes, demand for software remained strong even as the platform aged. TecToy responded with a steady output of games, some licensed from Sega\'s back catalogue, others acquired from third parties, and some developed in-house.</p><p>This created a situation where Brazilian children in the mid-1990s were playing an 8-bit console as a primary gaming device while their counterparts in North America and Europe had moved to 16-bit or 32-bit platforms.</p>'
      },
      {
        title: 'Original Content and Hardware',
        html: '<p>TecToy\'s most notable original contribution was a series of localised games adapted for Brazilian audiences, including a Turma da Mônica game based on a beloved Brazilian comic strip. These titles represent genuine domestic game development on a platform that its original manufacturer had ceased to support.</p><p>Hardware variants produced by TecToy ranged from straightforward cosmetic redesigns to more significant modifications including built-in game libraries and altered controller configurations. Some later TecToy Master System models included technology and features Sega had never offered on the original hardware.</p><p>The TecToy story challenges simple narratives about the global games industry, demonstrating how regional market conditions could sustain platforms and create genuine local gaming cultures that diverged substantially from the mainstream international timeline.</p>'
      }
    ]
  },
  {
    id: 'famiclone-pirate-hardware',
    sources: [
      { title: 'Nintendo Entertainment System hardware clone', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Nintendo_Entertainment_System_hardware_clone' },
    ],
    title: 'Famiclones: The Global Pirate Hardware Ecosystem',
    baseGame: 'Various',
    platform: 'Famicom',
    year: 1988,
    region: 'Global',
    type: 'Clone Console',
    era: '1980s',
    description: 'Famiclones were unlicensed hardware clones of Nintendo\'s Famicom that proliferated across Asia, Eastern Europe, South America, and Africa from the late 1980s onward, bringing NES-era gaming to millions of consumers outside Nintendo\'s official distribution network.',
    longDescription: 'The Famiclone ecosystem emerged as Nintendo\'s patents on the Famicom\'s core technology expired or were simply ignored in markets where enforcement was impractical. Chinese manufacturers produced circuit boards that replicated the Famicom\'s functionality at dramatically lower cost, packaging them in housings that ranged from obvious imitations of the original hardware to entirely original designs. Brands like Dendy in Russia, Pegasus in Poland, and dozens of local variants brought 8-bit gaming to regions where official Nintendo distribution was absent or prohibitively expensive. In some markets, the Famiclone was the only game console most consumers had ever seen. The diversity of hardware designs and regional branding created a rich ecosystem of variant machines, each adapted to local preferences and supply chains.',
    keyFacts: [
      'Dendy became so synonymous with gaming in Russia that many players used "Dendy" as a generic term for video games',
      'Manufacturers in China produced clone boards at a small fraction of Nintendo\'s manufacturing cost',
      'Famiclones reached markets across Asia, Eastern Europe, South America, Africa, and the Middle East',
      'Some Famiclone variants introduced features Nintendo\'s original hardware lacked, such as built-in games'
    ],
    notableFor: 'Expanding NES-era gaming to hundreds of millions of additional players across regions underserved by official Nintendo distribution.',
    sections: [
      {
        title: 'Regional Variations',
        html: '<p>The Dendy console, produced for the Soviet and post-Soviet market, became so culturally dominant in Russia that it functioned as a generic term for gaming consoles — much as "Xerox" or "Hoover" became generic terms in other consumer categories. Dendy advertising portrayed the console as a premium product, and Russian children of the early 1990s grew up in a gaming culture shaped almost entirely by Famicom-era software.</p><p>In India, the Samurai and similar Famiclone brands served comparable functions, introducing gaming to a generation through unauthorised but widely available hardware. Middle Eastern markets saw their own regional brands. Africa had yet more local variants. Each regional ecosystem developed its own software selection based on which game ROMs were locally available to burn onto multicart boards.</p><p>This geographic fragmentation means that gaming nostalgia varies dramatically by region — a Russian player\'s formative games were shaped by a completely different software library than a Brazilian or Indian player\'s, even though all were playing the same underlying hardware.</p>'
      },
      {
        title: 'Technical Design and Quality',
        html: '<p>Early Famiclones used discrete components to replicate the Famicom\'s CPU and PPU functionality, requiring skilled engineering and resulting in occasional compatibility issues with certain cartridge types. Later manufacturers integrated custom ASIC chips that combined multiple Famicom functions onto a single die, dramatically reducing costs and improving reliability.</p><p>Hardware quality varied enormously across manufacturers and price points. Budget Famiclones suffered from poor connector quality, weak audio output, and variable video signal quality. Premium variants used better components and sometimes added features like wireless controllers, built-in AV output, or redesigned casings for improved ergonomics.</p><p>The manufacturing knowledge developed for Famiclones transferred directly to the clone console ecosystems that followed, with many of the same Chinese factories later producing PlayStation, Game Boy, and eventually more modern clone hardware.</p>'
      }
    ]
  },
  {
    id: 'codemasters-unlicensed-nes',
    sources: [
      { title: 'Codemasters', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Codemasters' },
    ],
    title: 'Codemasters: The British Unlicensed NES Publisher',
    baseGame: 'Original',
    platform: 'NES',
    year: 1990,
    region: 'Europe',
    type: 'Unlicensed Original',
    era: '1990s',
    description: 'Codemasters, the British game developer known for budget software, published several NES games without Nintendo\'s official license through their Camerica distribution label, releasing titles including the Dizzy series and Big Nose the Caveman through North American and European retail channels.',
    longDescription: 'Codemasters had built a reputation in European home computer markets for high-value budget games, and their expansion into NES publishing followed a similar philosophy. Rather than pay Nintendo\'s licensing fees and submit to their strict content approval process, Codemasters partnered with Camerica — a Canadian distribution company — to bring their games to NES consumers through the unlicensed route. Their approach differed from most unlicensed publishers in several key respects: the games were genuinely original productions of reasonable quality, they were sold through legitimate retail chains in some markets, and the company operated openly about their unlicensed status. Codemasters even publicised their cartridge technology as proof of technical competence. Several of their NES titles remain fondly remembered, particularly the Dizzy series.',
    keyFacts: [
      'Distributed in North America through Camerica, a Canadian company specialised in unlicensed NES distribution',
      'Games were sold through some mainstream retailers, unusual for unlicensed NES software',
      'The Dizzy egg series, popular in European home computer markets, received NES adaptations',
      'Codemasters openly marketed their unlicensed status as evidence of technical achievement'
    ],
    notableFor: 'Proving that unlicensed NES games could reach mainstream retail and maintain genuine quality standards.',
    sections: [
      {
        title: 'The Camerica Partnership',
        html: '<p>Camerica provided the North American distribution infrastructure that Codemasters lacked, specialising in placing unlicensed cartridges into retail channels that official Nintendo licensing agreements did not cover. The partnership allowed Codemasters to reach consumers through toy stores and independent game shops that were willing to stock non-licensed product.</p><p>The arrangement was legally complex but commercially effective. Codemasters\' games were not counterfeits or pirated content — they were original productions sold under genuine company branding — which gave retailers more confidence in stocking them than they might have had with Asian pirate multicarts.</p><p>Camerica also developed their own Game Genie distribution relationship, bringing the popular cheat device to market in a move that generated significant Nintendo opposition and eventually its own legal proceedings.</p>'
      },
      {
        title: 'Games and Quality',
        html: '<p>The Dizzy series, featuring an anthropomorphic egg navigating adventure game puzzles, was Codemasters\' flagship property and had established a devoted following on Amstrad, Spectrum, and Commodore platforms. The NES adaptations preserved the puzzle-adventure format and brought the character to console audiences who had missed the earlier versions.</p><p>Other Codemasters NES releases included Aladdin Deck Enhancer-compatible titles and sports games. The Aladdin Deck Enhancer was a peripheral designed to reduce cartridge size and cost — an innovative if ultimately unsuccessful hardware concept that demonstrated Codemasters\' willingness to invest in platform infrastructure.</p><p>Contemporary reviews of Codemasters\' NES games were generally positive by unlicensed standards, noting the higher production values compared to typical unauthorised releases. The games are now collected as much for their unusual publishing history as for their gameplay.</p>'
      }
    ]
  },
  {
    id: 'street-fighter-ii-rainbow-edition',
    sources: [
      { title: 'Street Fighter II’: Rainbow Edition', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Street_Fighter_II%27%3A_Rainbow_Edition' },
    ],
    title: 'Street Fighter II: Rainbow Edition',
    baseGame: 'Street Fighter II: Champion Edition',
    platform: 'Arcade',
    year: 1992,
    region: 'Taiwan / worldwide',
    type: 'Arcade Hack',
    era: '16-bit',
    description: 'The most notorious bootleg arcade game ever made — an unauthorised hack of Champion Edition with homing fireballs, mid-air specials, and mid-match character swapping, whose ideas were good enough that Capcom copied them into an official release.',
    longDescription: 'Street Fighter II: Rainbow Edition was an unauthorised hack of Capcom\'s 1992 Street Fighter II: Champion Edition, produced by the Taiwanese hacking outfit Hung Hsi Enterprise. It circulated widely in arcades on modified boards and became the world\'s most notorious bootleg arcade game — a version of Street Fighter II so gleefully unbalanced that it barely resembled a serious fighting game, yet so entertaining that players sought it out deliberately.\n\nThe hack\'s modifications were extravagant. Gameplay ran dramatically faster than the official release. Ryu and Ken could fire Hadoukens five times in rapid succession. Projectiles homed in on opponents rather than travelling in straight lines. Special moves that had always been ground-bound could be executed in mid-air. Most absurdly of all, a player could change their character mid-match simply by pressing the start button, swapping fighters in the middle of a round. The result was chaotic, ridiculous, and enormously fun in a way the carefully balanced original never attempted to be.\n\nWhat elevates Rainbow Edition beyond a mere curiosity is its extraordinary influence on the official series. The bootleg became so popular in Japan that Capcom\'s own designers played it. They recognised it as thoroughly broken — but they also recognised that some of its modifications, particularly the accelerated gameplay speed and the ability to perform special moves in the air, were genuinely good ideas that made the game more exciting. Rather than merely suppressing the hack, Capcom absorbed its best concepts.\n\nJust nine months after Champion Edition\'s release, Capcom shipped Street Fighter II\' Turbo: Hyper Fighting, which incorporated the faster gameplay and air attacks that Rainbow Edition had pioneered. Rainbow Edition is widely credited as the reason Capcom developed Turbo so rapidly, making it one of the very few instances in gaming history where a pirate hack directly shaped the design of the official product it had stolen from. It stands as a remarkable case of unauthorised modification feeding back into the mainstream and permanently altering one of the most important fighting game series ever made.',
    keyFacts: [
      'An unauthorised hack of Champion Edition by Taiwan\'s Hung Hsi Enterprise',
      'Featured homing projectiles, five rapid Hadoukens, mid-air specials, and mid-match character swapping',
      'Capcom\'s own designers played it and recognised some of its ideas as genuinely good',
      'Directly prompted Street Fighter II\' Turbo: Hyper Fighting, released just nine months later',
    ],
    notableFor: 'Being the rare bootleg whose ideas were so good that Capcom folded them into an official sequel, making it one of the most influential pirate hacks in gaming history.',
    sections: [
      {
        title: 'Gloriously Broken',
        html: '<p>Rainbow Edition took Capcom\'s meticulously tuned fighting game and detonated it. Speed was cranked far beyond the original, Ryu and Ken could unleash five Hadoukens in quick succession, fireballs curved to chase their targets, moves that had been strictly grounded could suddenly be thrown in mid-air, and — most surreally — a player could change characters mid-match with a press of the start button. Nothing about it was balanced, and that was precisely the appeal: arcade-goers sought out Rainbow boards specifically because the chaos was so entertaining. It was Street Fighter II reimagined as pure spectacle, and its notoriety spread across the world.</p>',
      },
      {
        title: 'The Bootleg That Changed the Official Game',
        html: '<p>What makes Rainbow Edition genuinely historic is that Capcom paid attention. The hack grew so popular in Japan that Capcom\'s own designers played it, and while they saw a game thoroughly out of balance, they also spotted real ideas worth keeping — chiefly the faster pace and the ability to perform special moves in the air. Nine months after Champion Edition, Capcom released Street Fighter II\' Turbo: Hyper Fighting, incorporating exactly those innovations, and Rainbow Edition is widely credited as the reason Turbo arrived so quickly. It is one of the only cases in gaming where an illegal hack directly shaped the evolution of the franchise it had pirated.</p>',
      },
    ]
  },
  {
    id: 'super-mario-world-famicom',
    sources: [
      { title: 'List of unofficial Mario media', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_unofficial_Mario_media' },
    ],
    title: 'Super Mario World (Famicom)',
    baseGame: 'Super Mario World',
    platform: 'Famicom / NES',
    year: 1995,
    region: 'Taiwan / China',
    type: 'Unlicensed Port',
    era: '8-bit',
    description: 'A remarkably faithful unlicensed port of the SNES classic squeezed onto Famicom hardware by Taiwanese pirate studio Hummer Team — preserving the cape, Yoshi, and the overworld map on a console that should not have been able to run it.',
    longDescription: 'Super Mario World for the Famicom is a bootleg port of Nintendo\'s Super Nintendo launch title, developed by Hummer Team — a prolific Taiwanese pirate developer — and released by J.Y. Company in 1995. It is among the best-known examples of an unlicensed downport, and it earns its reputation not through novelty but through genuine technical achievement: cramming a 16-bit flagship onto 8-bit hardware while retaining a surprising proportion of what made the original work.\n\nThe conversion preserved far more than anyone might expect. The Fire Flower and the signature Cape power-ups both survive, as does Yoshi, the overworld map that structures the game\'s progression, and even relatively subtle mechanics like the more powerful Spin Jump and the ability to throw held items upward. Graphics and music were taken from the SNES original and redrawn and downgraded to fit the Famicom\'s far more limited PPU and APU respectively, resulting in a smaller selection of music tracks that are nonetheless recognisable renditions of the originals. A two-player mode is included, with the second player controlling Luigi via the same controller as player one.\n\nThe port is not without the tell-tale flaws of Hummer Team\'s work. Mario\'s physics behave strangely: as in Somari, the studio\'s notorious Sonic-on-NES bootleg, a jump taken at full speed causes Mario to abruptly decelerate to a walking pace in mid-air, making him awkward to control in precisely the situations where momentum matters most. This quirk is a signature of Hummer Team\'s platform games and betrays the underlying engine\'s limitations, undermining the precision that made the genuine Super Mario World feel so good.\n\nStill, the port stands as a testament to the ingenuity of the unlicensed development scene. Hummer Team\'s programmers were working without documentation, tooling, or legal cover, reverse-engineering both the source material and the target hardware to produce something that a legitimate studio would likely have deemed impossible. The result is a fascinating artifact — a game that no one should have been able to make, distributed through channels that no one should have been using, preserving a shadow version of one of the greatest platformers ever designed.',
    keyFacts: [
      'Developed by Taiwanese pirate studio Hummer Team, published by J.Y. Company in 1995',
      'Retained the Cape and Fire Flower power-ups, Yoshi, and the overworld map',
      'Graphics and music were redrawn and downgraded for the Famicom\'s PPU and APU',
      'Suffers Hummer Team\'s trademark physics flaw: Mario abruptly slows mid-air after a full-speed jump',
    ],
    notableFor: 'Being one of the most technically impressive unlicensed downports ever made, squeezing a 16-bit flagship onto 8-bit hardware with startling fidelity.',
    sections: [
      {
        title: 'An Impossible Conversion',
        html: '<p>Porting Super Mario World from the SNES to the Famicom meant discarding an entire generation of hardware capability, yet Hummer Team retained a remarkable share of the original. The Cape and Fire Flower survived, Yoshi remained rideable, the overworld map still structured progression, and even fine details like the Spin Jump\'s extra power and upward item throws made the transition. Graphics and music were painstakingly redrawn and downgraded to fit the Famicom\'s limited PPU and APU, yielding fewer tracks but recognisable arrangements. That a pirate studio working without documentation or tools achieved this at all is a genuine feat of reverse engineering.</p>',
      },
      {
        title: 'The Hummer Team Signature',
        html: '<p>For all its fidelity, the port carries the distinctive flaw of its makers. Mario\'s physics misbehave in a way familiar to anyone who has played Somari, Hummer Team\'s infamous Sonic-on-Famicom bootleg: jumping at full speed causes him to abruptly decelerate to a walking pace in mid-air, robbing the player of the momentum that Super Mario World\'s level design depends upon. This quirk recurs across Hummer Team\'s platformers, exposing the shared engine beneath them and undercutting the precision that made Nintendo\'s original such a masterpiece of feel. It is the clearest reminder that, however impressive the conversion, it remains a shadow of the real thing.</p>',
      },
    ]
  },
  {
    id: 'pokemon-diamond-jade',
    sources: [
      { title: 'Pokémon Diamond and Jade', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pok%C3%A9mon_Diamond_and_Jade' },
    ],
    title: 'Pokémon Diamond & Jade',
    baseGame: 'Keitai Denjū Telefang',
    platform: 'Game Boy Color',
    year: 2001,
    region: 'China',
    type: 'Rebranded Hack',
    era: '8-bit handheld',
    description: 'Chinese pirates rebranded the Japanese monster-collecting game Telefang as fake Pokémon titles, producing legendarily incomprehensible Engrish, anti-piracy sabotage that broke saving, and a generation of children who bought them thinking they were rare Pokémon games.',
    longDescription: 'Pokémon Diamond and Pokémon Jade are bootleg hacks of Keitai Denjū Telefang, a pair of Game Boy Color monster-collecting games that had been released only in Japan — Pokémon Diamond being a rebranded hack of Telefang\'s Power Version and Pokémon Jade of its Speed Version. Chinese pirates recognised that Telefang\'s creature-catching premise superficially resembled Pokémon, slapped Pokémon branding onto the cartridges, and sold them internationally, where they were widely mistaken for legitimate, obscure entries in Nintendo\'s franchise.\n\nThe bootlegs are most infamous for their translation, which is one of the great disasters in the history of localisation. Evidence suggests the text was first translated from Japanese into Chinese and then from Chinese into English, compounding errors at every stage and carrying the mistakes of the intermediate translation into the final product. The result is a game whose dialogue is largely grammatically intact yet almost entirely incomprehensible in context, littered with bizarre non-sequiturs and even occasional profanity. Lines from the games have become beloved internet curiosities precisely because they read as an alien parody of English.\n\nThe cartridges were also plagued by serious technical failures. Most copies simply cannot load a saved game — a defect that turns out not to be a bug at all, but the consequence of anti-piracy protection built into the original Telefang, which the hackers failed to fully defeat. The games were further riddled with genuine bugs and game-breaking glitches entirely absent from legitimate releases, making them not merely strange but frequently unplayable.\n\nThe deception was remarkably effective and long-lived. For years these cartridges circulated on auction sites such as eBay masquerading as rare Pokémon games, and countless children received them as gifts from relatives who had no way of knowing the difference. Today Pokémon Diamond and Jade are celebrated as perhaps the most famous bootleg games ever made — objects of genuine affection in retro circles, valued not despite their broken translation and sabotaged saves but precisely because of them, as monuments to the strange creativity of the piracy underground.',
    keyFacts: [
      'Rebranded hacks of the Japan-only Game Boy Color game Keitai Denjū Telefang',
      'Text was translated Japanese → Chinese → English, producing legendary incomprehensible Engrish',
      'Most copies cannot load saves — a result of Telefang\'s anti-piracy protection, not a bug',
      'Widely sold on eBay as "rare Pokémon games," deceiving countless buyers',
    ],
    notableFor: 'Being perhaps the most famous bootleg games ever made, beloved for a translation so broken it became an internet legend.',
    sections: [
      {
        title: 'A Translation Through Two Languages',
        html: '<p>The bootlegs\' infamous script appears to have passed through Chinese on its way from Japanese to English, and each hop compounded the damage. The result is dialogue that is often grammatically well-formed yet completely meaningless in context — a stream of confident, fluent-sounding nonsense punctuated by bizarre word choices and the occasional profanity. Unlike a merely clumsy translation, Telefang\'s reads like a dispatch from a parallel reality, and its lines have been quoted, screenshotted, and celebrated online for decades. It is the definitive example of what happens when localisation is performed with no reference to the source material and no editorial oversight whatsoever.</p>',
      },
      {
        title: 'Sabotaged by Anti-Piracy',
        html: '<p>Beyond the language, the cartridges suffered a crippling technical flaw: most cannot load a saved game at all. This is not incompetence in the ordinary sense but the residue of anti-piracy protection built into the original Telefang, which the hackers never fully disabled — the game\'s own defences quietly punishing the pirates. Combined with an assortment of genuine glitches absent from legitimate releases, this made the games frequently unplayable. Yet the deception worked for years, with the cartridges passed off as rare Pokémon titles on auction sites and gifted to unsuspecting children, cementing Diamond and Jade as the most notorious bootlegs in gaming.</p>',
      },
    ]
  },
  {
    id: 'hong-kong-97',
    sources: [
      { title: 'Hong Kong 97 (video game)', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hong_Kong_97_(video_game)' },
    ],
    title: 'Hong Kong 97',
    baseGame: 'Original (unlicensed)',
    platform: 'Super Famicom',
    year: 1995,
    region: 'Japan',
    type: 'Unlicensed Original',
    era: '1990s',
    description: 'A game journalist made a Super Famicom shoot-\'em-up in a week, put Jackie Chan\'s face on it from a film poster, scored it with a stolen LaserDisc track, and sold about thirty copies.',
    longDescription: 'Hong Kong 97 was written by the Japanese games journalist Kowloon Kurosawa and released in 1995 for the Super Famicom, unlicensed, on floppy disk. Kurosawa has said it was intended as satire of the games industry, which is either a defence or an aggravating factor depending on the reader. He made it in seven days with a friend, and since he could not really program, an Enix employee did the actual coding in two days.\n\nEverything in it is stolen or arbitrary. The premise concerns the 1997 handover of Hong Kong from the United Kingdom to China. The player character is a sprite of Jackie Chan, lifted from a poster for the 1984 martial arts film Wheels on Meals. The music is a single looping audio clip of "I Love Beijing Tiananmen", taken from a second-hand LaserDisc Kurosawa bought on Shanghai Street. Because game backup devices were illegal in Japan at the time, he could not advertise it openly: he wrote articles about it under pseudonyms for underground gaming magazines and ran a mail-order service, selling it for ¥2,000–¥2,500. It sold roughly thirty copies. He had printed several hundred inserts, which he later threw away.',
    keyFacts: [
      'Written in seven days by games journalist Kowloon Kurosawa, with an Enix employee coding it in two',
      'The player sprite is Jackie Chan, lifted from a poster for the 1984 film Wheels on Meals',
      'The music is a looped clip of "I Love Beijing Tiananmen" from a second-hand LaserDisc',
      'Advertised via pseudonymous articles in underground magazines because backup devices were illegal in Japan',
      'Sold approximately thirty copies; Kurosawa binned the several hundred surplus inserts he had printed',
    ],
    notableFor: 'Routinely named one of the worst video games ever made, and beloved for it',
    sections: [
      {
        title: 'Satire, or the Excuse of Satire',
        html: '<p>Kurosawa\'s claim that the game was a deliberate satire of the industry is doing a great deal of work, and it is worth taking seriously without taking it entirely at face value. The game is genuinely, structurally hostile: the difficulty is nonsensical, the death animation is a photograph of a mushroom cloud, the single music track loops with a relentlessness that becomes a physical experience, and the whole thing is assembled from copyright infringements. That is either a very pointed comment on what commercial games of the era were made of, or it is what happens when a person with no programming ability makes a game in a week.</p><p>The honest answer is probably that both are true. Hong Kong 97 works as satire precisely because it was made with total indifference to whether it worked at all, and the indifference is the argument. It is the rare bad game that could not have been improved without being destroyed.</p>',
      },
      {
        title: 'Thirty Copies to a Global Cult',
        html: '<p>Almost nobody played Hong Kong 97 in 1995. Its entire cultural existence is a product of emulation: the ROM circulated, and the game found audiences in Japan, Thailand and Taiwan, and then in the West after it became the subject of an Angry Video Game Nerd episode. It is now vastly more famous than any of the legitimate Super Famicom releases it was made alongside.</p><p>Kurosawa eventually made his peace with it, putting the game up as a free download from his personal website in 2023 — an unusually graceful ending for a work whose original commercial performance was thirty sales and a bin full of unused inserts.</p>',
      },
    ]
  },
  {
    id: 'pokemon-vietnamese-crystal',
    sources: [
      { title: 'Pokémon Gold and Silver', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pok%C3%A9mon_Gold_and_Silver' },
    ],
    title: 'Pokémon Vietnamese Crystal',
    baseGame: 'Pokémon Crystal',
    platform: 'Game Boy Color',
    year: 2001,
    region: 'Asia (grey market)',
    type: 'Bootleg Translation',
    era: '2000s',
    description: 'A pirated Pokémon Crystal run through Japanese to Chinese to English by two different people, producing a script so broken it became one of gaming\'s most quoted texts.',
    longDescription: 'Pokémon Vietnamese Crystal is a bootleg cartridge of Pokémon Crystal whose English script was produced by a chain of translations rather than a translation. The original Japanese was rendered into Chinese by one of the bootleggers, almost certainly a native Chinese speaker; that Chinese text was then rendered into English by a different member of the team, with no reference back to the original. The compounding of two lossy passes destroyed the script comprehensively.\n\nThe result is famous. "Pocket Monsters" survived the first hop into Chinese and emerged from the second as "elf", so the word Pokémon simply does not appear anywhere in the game — the player is instead invited into "elf\'s world", told to "go to the elf\'s world", and greeted by a professor who introduces himself with the line "EVERYONE CALL ME ELF MONSTER". Nearly every line of dialogue in the game is similarly disassembled, rendering a sixty-hour RPG close to incomprehensible while remaining fully playable. The bootleg\'s name is a slight misnomer: it acquired the "Vietnamese" label because the specific copy that made it famous was bought in Vietnam and donated to an ExtraLives charity marathon run by Monotone Tim. A Let\'s Play by DeliciousCinnamon then turned it into a permanent internet fixture.',
    keyFacts: [
      'The script passed from Japanese to Chinese to English via two different translators, compounding the damage',
      '"Pokémon" became "elf" — Professor Oak introduces himself with "EVERYONE CALL ME ELF MONSTER"',
      'Despite the mangled text the game remains fully playable from start to finish',
      'Named "Vietnamese" only because the famous copy was purchased in Vietnam for a charity marathon',
      'Popularised by a Let\'s Play from DeliciousCinnamon, which turned it into an enduring meme',
    ],
    notableFor: 'The most quoted bad translation in video game history',
    sections: [
      {
        title: 'How a Script Dies',
        html: '<p>The specific failure here is instructive, because it is not simply carelessness. A single bad translation produces awkward English. Two chained bad translations produce something qualitatively different: errors introduced in the first pass are treated as source material by the second, which then compounds them into constructions that bear no recoverable relationship to the original. "Pocket Monsters" → a Chinese rendering → "elf" is a chain in which every individual step is defensible and the endpoint is nonsense.</p><p>Because the bootleggers were working without any access to the original Japanese during the second pass, there was no mechanism anywhere in the process for catching the drift. The result is a text that reads like a dream transcript — grammatically shaped, tonally confident, and semantically unmoored — which is precisely why it is funny rather than merely bad.</p>',
      },
      {
        title: 'Preservation by Accident',
        html: '<p>Vietnamese Crystal occupies an odd place in the historical record. It is an illegal product, made for profit, of no artistic intent whatsoever, and it is now better documented than a great many legitimate commercial games of its era — with wikis, transcripts, video archives and a stable position in internet folklore.</p><p>What it preserves is something no official release does: the texture of the enormous grey-market Pokémon economy of the early 2000s, in which cartridges of dubious provenance circulated across Asia and beyond, and children played versions of games that Nintendo neither made nor knew about. The broken script is the joke. The cartridge itself is the historical document.</p>',
      },
    ]
  },
  {
    id: 'squirrel-king-super-mario-world-genesis',
    sources: [
      { title: 'List of unofficial Mario media', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_unofficial_Mario_media' },
    ],
    title: 'Super Mario World (Genesis)',
    baseGame: 'Squirrel King (itself a Chip \'n Dale clone)',
    platform: 'Sega Genesis / Mega Drive',
    year: 1994,
    region: 'China / Taiwan',
    type: 'Bootleg Hack',
    era: '1990s',
    description: 'Mario on a Sega console — achieved by hacking a bootleg Chip \'n Dale game and dropping in stolen Super Mario All-Stars graphics, with the can-can playing on the menu.',
    longDescription: 'This is a bootleg of a bootleg. The base is Squirrel King, an unlicensed Genesis platformer loosely modelled on Chip \'n Dale: Rescue Rangers, probably connected to the Taiwanese developer Gamtec. Unknown hands then hacked Squirrel King, replaced Chip and Dale with Mario and Luigi, and released it as 超級瑪莉兄弟 — Super Mario Bros. — putting Nintendo\'s mascot on Sega hardware, which is roughly the most transgressive thing a 1994 cartridge could do.\n\nThe construction is a study in mixed provenance. The level graphics were lifted from the Super Mario All-Stars rendition of Super Mario Bros. on the SNES. The Mario, Luigi and enemy sprites, by contrast, are entirely original work by the bootleggers, and are not good. The first two acts were replaced with levels drawn from Super Mario Bros. and The Lost Levels, each capped with Bowser as a boss. Two new music tracks were added: the Super Mario Bros. overworld theme, and — for the main menu, for no reason anyone has ever established — the "Infernal Galop" from Offenbach\'s Orpheus in the Underworld, better known as the can-can.',
    keyFacts: [
      'A hack of Squirrel King, which was itself an unlicensed Genesis clone of Chip \'n Dale: Rescue Rangers',
      'Level graphics were stolen from the SNES Super Mario All-Stars version of Super Mario Bros.',
      'The Mario, Luigi and enemy sprites are original work by the bootleggers rather than lifted art',
      'The first two acts are rebuilt from Super Mario Bros. and The Lost Levels, each ending with Bowser',
      'The main menu plays Offenbach\'s can-can — the "Infernal Galop" from Orpheus in the Underworld',
    ],
    notableFor: 'Putting Mario on a Sega Genesis, via a chain of theft two links long',
    sections: [
      {
        title: 'The Economics of Stealing From Thieves',
        html: '<p>The reason this cartridge exists in this particular shape is purely economic. Building a Genesis platformer from scratch is expensive; hacking one that already exists is nearly free. Squirrel King was available, already unlicensed, already running, and already a platformer with a two-character premise — so replacing its two rodents with two plumbers was the shortest possible path to the one thing that would actually sell a cartridge in a Chinese street market in 1994, which was Mario\'s face on the box.</p><p>The graphical strategy follows the same logic. Backgrounds and tiles were lifted wholesale from Super Mario All-Stars because copying them was cheap and they looked authentic. The character sprites had to be drawn from scratch, because Mario\'s SNES sprites would not fit the Genesis palette or the borrowed engine\'s animation frames — and drawing them was the one place the bootleggers had to actually produce something, which is exactly where the cartridge visibly falls apart.</p>',
      },
      {
        title: 'A Document of the Grey Market',
        html: '<p>Bootlegs like this are the reason large parts of the world\'s childhood gaming memories do not match any official release history. In markets where neither Nintendo nor Sega maintained a real distribution presence, the console you owned and the games you played were determined by what the local market could source and modify — and a Genesis with a Mario cartridge in it was not a contradiction, it was Tuesday.</p><p>The bootleg is also a small monument to Nintendo\'s brand power. Nobody hacked Squirrel King to insert a different squirrel. The entire value of the exercise came from the two characters the pirates could not legally have, and were therefore prepared to build a whole cartridge around stealing.</p>',
      },
    ]
  },
  {
    id: 'kart-fighter',
    sources: [
      { title: 'Kart Fighter', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kart_Fighter' },
    ],
    title: 'Kart Fighter: Street Fighter With the Mario Kart Cast',
    baseGame: 'Super Mario Kart (characters) / Street Fighter II (engine)',
    platform: 'Famicom',
    year: 1993,
    region: 'Asia',
    type: 'Unlicensed Fighting Game',
    era: '1990s',
    description: 'An unlicensed Famicom fighting game that took the eight racers from Super Mario Kart and dropped them into a Street Fighter II-style one-on-one brawler, complete with special moves and projectiles — and was good enough that reviewers rated it above some licensed games.',
    longDescription: 'Kart Fighter was produced by the prolific Taiwanese pirate studio known as Hummer Team (also credited as Gouder) and published by Ge De Industry, with sources placing its release in the early-to-mid 1990s — most commonly around 1993, though the exact date is not firmly documented. The concept was a mash-up of two things Nintendo had never combined: it took the roster of the 1992 Super Famicom hit Super Mario Kart — Mario, Luigi, Peach, Bowser, Koopa, Toad, Donkey Kong Jr., and Yoshi — and put them into a one-on-one fighting game built on an engine derived from Street Fighter II.\n\nEach character had punches, kicks, and special moves including projectiles and charge attacks, and the game supported single-player against an AI with five difficulty levels or two-player versus. This was an ambitious thing to attempt on the Famicom, whose hardware was a generation behind the Super Famicom the characters came from and never intended for the large sprites and layered animation of a competitive fighter. That Hummer Team pulled it off at a playable standard was itself notable.\n\nKart Fighter earned a reputation as one of the better unlicensed Famicom games precisely because it did not feel broken. Retrospective coverage praised its originality, its music, and its relative lack of bugs — a low bar for pirate software, which was frequently unfinished or barely functional, but one Kart Fighter cleared comfortably. Several writers judged it to meet or exceed the quality of licensed Famicom fighters such as Teenage Mutant Ninja Turtles: Tournament Fighters, and one outlet described it flatly as fairly advanced for a pirate NES game.\n\nThe game endures as a favourite example of the pirate scene\'s stranger creativity. It exists only because a team with no licence and no oversight could ask a question Nintendo never would — what if the Mario Kart drivers fought each other? — and then had the technical competence to answer it well. Kart Fighter is regularly cited in surveys of unlicensed games as evidence that the bootleg world occasionally produced work that stood on its own merits rather than purely on novelty or infringement.',
    keyFacts: [
      'Made by Hummer Team / Gouder and published by Ge De Industry; commonly dated around 1993',
      'Puts the eight Super Mario Kart racers into a Street Fighter II-derived one-on-one fighter',
      'Five AI difficulty levels plus two-player versus, with projectiles and charge special moves',
      'Reviewers rated it above some licensed Famicom fighters like TMNT: Tournament Fighters',
    ],
    notableFor: 'Being one of the most competent unlicensed Famicom games — a genuinely playable fighter starring a roster Nintendo never authorised for combat.',
    sections: [
      {
        title: 'A Question Nintendo Would Never Ask',
        html: '<p>Kart Fighter exists because its makers had no reason not to make it. A licensed studio could never have shipped the Super Mario Kart cast in a Street Fighter clone; the idea would die in legal review before it reached a designer. Hummer Team, operating outside licensing entirely, could simply build it. The result is a snapshot of the pirate scene\'s odd freedom: the same lack of authorisation that made the game illegal also made it possible, and the studio spent that freedom not on a cynical cash-in but on a competent, complete fighting game with a full roster, multiple difficulty settings, and working special moves.</p>'
      },
      {
        title: 'Better Than It Had Any Right to Be',
        html: '<p>Most pirate Famicom games are remembered, if at all, for being broken. Kart Fighter is remembered for the opposite reason. Retrospective coverage consistently notes its stability, its music, and its playability, and more than one writer has placed it alongside or above licensed fighters of the same era on the same hardware. That verdict is what gives the game its lasting interest: it complicates the easy assumption that unlicensed automatically meant shoddy. On the Famicom, at least once, a team with no rights and no oversight produced a fighting game people still boot up to enjoy rather than to laugh at.</p>'
      },
    ],
  },
  {
    id: '7-grand-dad',
    sources: [
      { title: 'List of unofficial Mario media', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_unofficial_Mario_media' },
    ],
    title: '7 Grand Dad: The Bootleg That Became a Meme',
    baseGame: 'The Flintstones: The Rescue of Dino & Hoppy',
    platform: 'Famicom',
    year: 1993,
    region: 'Asia',
    type: 'Bootleg Hack',
    era: '1990s',
    description: 'A crude hack that grafted a Mario sprite onto a Flintstones platformer and scrubbed the copyrights — obscure for two decades until a Twitch streamer found it in a multicart in 2014 and turned it into one of the internet\'s most enduring gaming memes.',
    longDescription: 'The Flintstones: The Rescue of Dino & Hoppy was a legitimate 1992 platformer by Taito. 7 Grand Dad, also called Primitive Mario VII, is an unlicensed hack of it, produced by a Taiwanese pirate publisher (credited to J.Y. Company). The exact date of the hack is not firmly recorded, but it circulated on pirate Famicom multicarts in the early-to-mid 1990s. The modifications were exactly the kind pirate publishers made to launder a stolen game: the title screen logo was fully replaced, and every copyright line — Taito, Hanna-Barbera, Nintendo — was stripped or garbled so the cartridge could be sold as an original product.\n\nWhat makes 7 Grand Dad distinctive rather than just another laundered platformer is the sprite work. The title screen carries a prominent Mario figure, and in the game Fred Flintstone\'s head is replaced with Mario\'s, taken from Super Mario Bros. 3. That Mario is not Nintendo\'s exact Mario, though. Both images trace back to Dian Shi Ma Li, an unlicensed Taiwanese Famicom gambling game from around 1989 whose off-model Mario lookalike — a figure fans later nicknamed "Grand Dad" or "Fortran" — had already been recycled across the Taiwanese pirate ecosystem. 7 Grand Dad is thus a bootleg built partly from the assets of an earlier bootleg.\n\nThe game was effectively unknown outside collector circles for roughly two decades. Its second life began in 2014, when the Twitch streamer Vargskelethor — Joel of the Vinesauce channel — encountered it while playing through a bootleg "Mario 7-in-1" multicart on stream, and the absurd title screen and off-model Mario became an instant running joke among his viewers. From there it spread, most durably through the SiIvaGunner music channel, which made "Grand Dad" a recurring motif and cemented the game\'s place in internet culture.\n\n7 Grand Dad is a case study in how the historical record of bootleg games gets written. The cartridge was commercially trivial and technically unremarkable — a copyright-scrubbed reskin of a Taito game — and would almost certainly have remained a footnote known only to pirate-hardware specialists. Instead a single streamer\'s chance encounter turned it into one of the most recognised bootleg games in the world, a reminder that a bootleg\'s eventual fame often has nothing to do with the qualities of the bootleg itself.',
    keyFacts: [
      'An unlicensed hack of Taito\'s 1992 The Flintstones: The Rescue of Dino & Hoppy',
      'Replaces Fred Flintstone\'s head with a Mario sprite and strips all original copyright text',
      'Its off-model "Grand Dad" Mario derives from the ~1989 gambling bootleg Dian Shi Ma Li',
      'Made internet-famous in 2014 by Vinesauce Joel and later the SiIvaGunner channel',
    ],
    notableFor: 'Being an obscure copyright-scrubbed platformer hack that a 2014 Twitch stream transformed into one of the internet\'s most enduring gaming memes.',
    sections: [
      {
        title: 'Laundering a Stolen Game',
        html: '<p>Mechanically, 7 Grand Dad is a demonstration of standard pirate practice. To sell a stolen game as an original, a bootleg publisher had to remove the fingerprints of the real owners — so the Flintstones logo was replaced, and the Taito, Hanna-Barbera, and Nintendo copyright notices were scrubbed or scrambled. The Mario sprite grafted over Fred Flintstone served the same commercial goal: dressing a licensed platformer in the most recognisable mascot in games, without the licence, to make a familiar-looking product for buyers who might never know the difference. Nothing about the process was unusual for the era; thousands of Famicom bootlegs did the same.</p>'
      },
      {
        title: 'Fame by Accident',
        html: '<p>What separates 7 Grand Dad from those thousands is pure chance. For twenty years it was a nonentity. Then, in 2014, Vinesauce\'s Joel happened to load it from a bootleg multicart on a live stream, and its title screen and off-model Mario struck his audience as so absurd that it became a joke that would not die — carried onward by the SiIvaGunner channel until "Grand Dad" was a fixture of internet gaming culture. The game itself never changed. Its transformation from footnote to legend was entirely a matter of who found it and when, which is how a large share of bootleg history actually gets made: not by the cartridges that were best or worst, but by the ones somebody happened to point a camera at.</p>'
      },
    ],
  },
  {
    id: 'dian-shi-ma-li',
    sources: [
      { title: 'List of unofficial Mario media', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/List_of_unofficial_Mario_media' },
    ],
    title: 'Dian Shi Ma Li: The Gambling Bootleg That Spawned a Genre',
    baseGame: 'Xiao Ma Li arcade gambling machines',
    platform: 'Famicom',
    year: 1989,
    region: 'Taiwan',
    type: 'Unlicensed Gambling Game',
    era: '1980s',
    description: 'A 1989 Taiwan-only Famicom adaptation of local slot-machine gambling, fronted by an off-model Mario with an "F" on his cap — the game that seeded a whole genre of Taiwanese Famicom gambling bootlegs and, decades later, the "Grand Dad" meme.',
    longDescription: 'Dian Shi Ma Li (電視瑪琍, roughly "TV Mari", officially titled Big TV Mary Bar in English) is a 1989 Famicom game adapting the Taiwanese "Xiao Ma Li" slot-machine gambling machines to the home console. It carried a spurious "Namco Corporation" publisher credit and was likely built by a team connected to Bit Corporation, judging by its resemblance to that company\'s work. The game technically stayed exclusive to Taiwan, though stray copies reportedly reached Australia and Brazil through the informal channels that moved pirate cartridges around the world.\n\nThe gameplay is straightforward casino simulation: the player accumulates credits by betting on which of nine symbols a slot reel will land on, using a control scheme that demanded ten inputs across two controllers — one button per symbol plus a start/re-bet button. It is not an action game or a platformer; it is a video slot machine, made for a market where such gambling games had a ready audience and where the Famicom\'s low cost made a home version commercially attractive.\n\nDian Shi Ma Li\'s lasting significance is twofold. First, it was a template. It established a durable genre of Taiwanese Famicom gambling games — countless similar slot and card titles followed the same model — that formed a distinct and long-lived corner of the unlicensed software world. Second, it contributed a character to internet folklore. The game is fronted by a Mario lookalike with an "F" on his cap and the broken-English exhortation "Push Start To Rich," and unused tiles in the game contain the word "Fortran," assumed to be either the character\'s or the development team\'s name. Fans came to call this off-model Mario "Fortran" or, later, "Grand Dad."\n\nThat sprite outlived the game that introduced it. It was recycled across the Taiwanese pirate ecosystem and turned up years later in the notorious 7 Grand Dad hack, whose 2014 rediscovery made the figure internet-famous. Dian Shi Ma Li is therefore doubly a point of origin — for a genre of gambling bootlegs that ran for years, and for one of the most widely recognised mascot ripoffs in gaming, a knock-off Mario who began life advertising a Taiwanese slot machine and ended up a meme.',
    keyFacts: [
      'A 1989 Famicom adaptation of Taiwanese "Xiao Ma Li" slot-machine gambling; exclusive to Taiwan',
      'Carried a fake "Namco" credit; likely built by a team linked to Bit Corporation',
      'Betting used ten inputs across two controllers — one per symbol plus start/re-bet',
      'Its off-model "F"-capped Mario ("Fortran"/"Grand Dad") later fuelled the 7 Grand Dad meme',
    ],
    notableFor: 'Seeding the genre of Taiwanese Famicom gambling bootlegs and originating the off-model "Grand Dad" Mario later made famous by the 7 Grand Dad meme.',
    sections: [
      {
        title: 'A Slot Machine for the Living Room',
        html: '<p>Dian Shi Ma Li is not the kind of game that usually gets remembered, because it is barely a game in the conventional sense — it is a video slot machine ported to a home console. But that is precisely what made it commercially sensible in Taiwan in 1989. There was an existing appetite for "Xiao Ma Li" gambling machines, and the Famicom was cheap and ubiquitous, so an unlicensed studio adapted one to the other. The ten-input betting scheme spread across two controllers is a reminder that this was a faithful gambling interface first and a console game second.</p>'
      },
      {
        title: 'The Accidental Origin of Grand Dad',
        html: '<p>The game\'s enduring fame rests on a detail its makers surely never weighed carefully: the off-model Mario with an "F" on his cap that fronts the title screen. Recycled endlessly through the Taiwanese pirate scene and eventually planted into the 7 Grand Dad hack, that sprite became, decades later, one of the internet\'s favourite bootleg mascots — "Fortran" to some, "Grand Dad" to most. It is a neat illustration of how bootleg history compounds: an unlicensed 1989 gambling game produced an unlicensed Mario, which a second bootleg reused, which a Twitch stream made famous, none of it planned and all of it traceable back to a slot machine on a Famicom.</p>'
      },
    ],
  },
  {
    id: 'pac-man-knockoffs-itc-1981',
    sources: [
      {
        title: 'Federal Register, July 1, 1981: Certain Coin-Operated Audiovisual Games (Viz Rally-X and Pac Man), Inv. No. 337-TA-105, institution of investigation (46 FR 34436); and Inv. No. 337-TA-87, issuance of exclusion order',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-1981-07-01'
      },
      {
        title: 'Federal Register, March 16, 1982: Inv. No. 337-TA-105, issuance of temporary cease and desist orders',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-1982-03-16'
      },
      {
        title: 'Federal Register, June 9, 1982: Inv. No. 337-TA-105, request for comment on proposed modification of temporary relief',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-1982-06-09'
      },
      {
        title: 'Federal Register, April 25, 1984: Inv. No. 337-TA-105 (Viz. Rally-X), issuance of general exclusion order',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-1984-04-25'
      },
      {
        title: 'Federal Register, October 28, 2014: Request for submissions on whether exclusion orders should be rescinded (79 FR 64214)',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-2014-10-28/2014-25546'
      },
      {
        title: 'Federal Register, May 5, 2015: Rescission and modification of exclusion orders',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-2015-05-05/2015-10420'
      }
    ],
    title: 'The Pac-Man Knock-offs and the US Import Ban',
    baseGame: 'Pac-Man',
    platform: 'Arcade',
    year: 1981,
    region: 'Japan / Taiwan / United States',
    type: 'Arcade Knock-off',
    era: '1980s',
    description: 'In 1981 Midway asked the US International Trade Commission to stop imports of unlicensed Pac-Man and Rally-X machines from Japan and Taiwan, and the resulting import ban was still in force more than thirty years later.',
    longDescription: "At the height of Pac-Man fever, copies of the game were being built abroad and shipped into the United States. Midway Manufacturing of Franklin Park, Illinois, which held the US rights, filed a complaint with the US International Trade Commission on April 17, 1981, under section 337 of the Tariff Act of 1930. It accused importers of infringing its common-law trademarks PAC MAN and RALLY-X and its copyrights in the two games' audiovisual works, and asked for orders keeping the machines out of the country.\n" +
      '\n' +
      'The Commission opened investigation 337-TA-105 that summer, naming respondents in Japan and Taiwan including Kyugo, Ohtsu International, Nippon Semicon, Karateco and Friend Spring Industrial. In January 1982 it found reason to believe the law was being broken for Pac-Man but not for Rally-X, and that June it found no violation for Rally-X. Bally/Midway appealed, and the Rally-X case ended with a general exclusion order in 1984.',
    keyFacts: [
      'Midway filed its complaint with the ITC on April 17, 1981',
      'The complaint covered both Pac-Man and Rally-X',
      'A 1983 appeals court ruling reversed the Commission on Rally-X',
      'An earlier 1981 exclusion order also targeted coin-op game kits',
      'In 2015 the ITC kept both arcade-game orders after their owners showed continued use'
    ],
    notableFor: 'One of the first US trade actions against counterfeit video games, with an import ban that outlived the arcade era',
    sections: [
      {
        title: 'The Orders',
        html: "<p>On January 4, 1982, the Commission determined, with Commissioner Stern dissenting, that there was reason to believe section 337 was being violated with regard to Pac-Man, but not Rally-X. Its temporary cease and desist orders barred the named respondents from importing, except under bond, or selling any coin-operated game displaying a work substantially similar to Pac-Man, or importing machines displaying the name Pac-Man or anything confusingly similar. The one exception was the Hawaiian market, with written authorization from K&K Industrial.</p><p>It was not the first such case. In investigation 337-TA-87, the Commission had unanimously found a violation on June 9, 1981, and on June 25 ordered that coin-operated audio-visual games, kits and components infringing the complainant's copyrights or trademark, or bearing a false designation of origin, be excluded from entry into the United States.</p>"
      },
      {
        title: 'Rally-X on Appeal',
        html: '<p>In June 1982 a motion asked the Commission to replace its 18 temporary cease and desist orders with an order excluding from entry all games infringing Midway\'s Pac-Man copyright or trademark. On June 22, 1982, however, the Commission determined that there was no violation with regard to Rally-X.</p><p>Bally/Midway appealed to the US Court of Appeals for the Federal Circuit, which on August 2, 1983 reversed the Commission and sent the case back to decide a remedy. On November 1, 1983 the Commission found a violation involving Rally-X, and on March 21, 1984 it issued a general exclusion order barring entry of any games or components infringing the Rally-X trademark or copyright, finding that the public interest did not stand in the way.</p>'
      },
      {
        title: 'Thirty Years Later',
        html: '<p>In 2014 US Customs and Border Protection told the Commission that six old exclusion orders, all over twenty years old and based on trademark or trade dress claims, might be candidates for rescission because the marks appeared no longer to be used or the complainants had stopped filing required compliance reports. Alongside the two arcade-game orders were orders on novelty glasses, cube puzzles, strip lights and teleidoscopes.</p><p>The owners of the intellectual property behind both arcade-game orders responded, showing continued use. In May 2015 the Commission rescinded three of the other orders but kept the game orders, modifying them to require the owners to report twice a year whether they were still using the intellectual property in commerce.</p>'
      }
    ]
  },
  {
    id: 'nintendo-counterfeits-china-taiwan-1994',
    sources: [
      {
        title: 'Congressional Record, April 26, 1994: Counterfeit Video Games (Senator Slade Gorton)',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/CREC-1994-04-26/CREC-1994-04-26-pt1-PgS62'
      },
      {
        title: 'Federal Register, July 12, 1994: Identification of Priority Foreign Country and Initiation of Section 302 Investigation (China)',
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-1994-07-12/94-16826'
      },
      {
        title: "Federal Register, March 7, 1995: Termination of Section 301 Investigation and Action Regarding China's Protection of Intellectual Property",
        publisher: 'GovInfo (U.S. Government Publishing Office)',
        url: 'https://www.govinfo.gov/app/details/FR-1995-03-07/95-5664'
      }
    ],
    title: 'Counterfeit Nintendo Games and the 1994 China Trade Fight',
    baseGame: 'Nintendo Entertainment System library',
    platform: 'NES / Famiclone',
    year: 1994,
    region: 'China / Taiwan',
    type: 'Counterfeit Industry',
    era: '1990s',
    description: 'In 1994 a US senator told Congress that counterfeit Nintendo games, many made by Chinese state-owned firms such as Little Bawang, had cost the industry $2.5 to $3 billion in a single year.',
    longDescription: 'On April 26, 1994, Senator Slade Gorton of Washington, home state of Nintendo of America, rose in the Senate to describe an industry "being severely injured by the foreign manufacture of counterfeit video games, particularly in China and Taiwan." He said counterfeiting had caused losses of $2.5 to $3 billion in 1993 to Nintendo of America, the more than 170 independent US companies that made Nintendo games, and the more than 300 companies, such as movie studios, that licensed properties for them.\n' +
      '\n' +
      'That February, Nintendo and other US game companies had filed a "special 301" comment with the US Trade Representative seeking action against China and Taiwan, which they named as the main manufacturers of counterfeit game products. The comment also described serious counterfeiting in Venezuela, Argentina, Panama and Paraguay.',
    keyFacts: [
      'Gorton put 1993 counterfeiting losses at $2.5 to $3 billion',
      "Little Bawang advertised itself as China's largest video game producer",
      'Tianjin New Star Electronics paid 20% of its profits to a Chinese ministry',
      "A US court had entered a $24 million judgment against Taiwan's NTDEC",
      'The US named China a priority foreign country on June 30, 1994'
    ],
    notableFor: 'A rare official account of the state-owned companies behind the 1990s boom in Chinese and Taiwanese Nintendo clones',
    sections: [
      {
        title: 'The Counterfeiters',
        html: "<p>Gorton said Chinese counterfeiting was dominated by state-owned enterprises, and that high tariffs on authentic games let counterfeits thrive. One of the largest, Tianjin New Star Electronics, was controlled by the government's Ministry of Electronics and Machinery, which received 20 percent of its profits. Another state-owned enterprise, Little Bawang, sold infringing Nintendo games and advertised itself as the largest producer of video games in China.</p><p>Many games assembled in China, he said, used infringing chips imported from Taiwan. At least 25 Taiwanese companies openly advertised infringing products in one widely circulated magazine. One was NTDEC, against which a US court had entered a $24 million judgment. Taiwan revoked its import and export privileges in December 1993, but it went on operating at its old address, under its own name and another, advertising a Nintendo game as its own product.</p>"
      },
      {
        title: 'Washington Responds',
        html: `<p>Both countries had signed agreements with the United States in 1992 to improve copyright enforcement. Gorton said Taiwan had taken steps but not fully complied, and that China's practices appeared to have worsened. He, Senator Patty Murray and Representative Maria Cantwell had met the Chinese ambassador but received no answer, and he urged that China be designated a "Priority Foreign Country" and Taiwan placed on the priority watch list.</p><p>On June 30, 1994, the US Trade Representative identified China as a priority foreign country for failing to protect intellectual property, after a June visit by a US team found little movement, and opened an investigation. On February 4, 1995 it ordered 100 percent duties on certain Chinese goods. The duties were dropped and the designation revoked on February 26, 1995, after China agreed to an action plan to enforce intellectual property rights.</p>`
      }
    ]
  },
];
