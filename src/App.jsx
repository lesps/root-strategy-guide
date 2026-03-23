import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0b1509;
    --sidebar-bg: #0e1c0c;
    --card-bg: #131f11;
    --card-border: #243820;
    --hover: #1c2e19;
    --active: #1e3319;
    --text: #ddd5b8;
    --muted: #7a9068;
    --accent: #c8922a;
  }

  body { background: var(--bg); color: var(--text); font-family: 'Crimson Text', Georgia, serif; }
  .app { display: flex; height: 100vh; overflow: hidden; }

  .sidebar {
    width: 240px; min-width: 240px;
    background: var(--sidebar-bg);
    border-right: 1px solid var(--card-border);
    display: flex; flex-direction: column;
    overflow-y: auto;
    transition: width 0.2s ease, min-width 0.2s ease;
  }
  .sidebar.collapsed { width: 44px; min-width: 44px; overflow: hidden; }
  .sidebar.collapsed .sidebar-content { display: none; }
  .sidebar::-webkit-scrollbar { width: 4px; }
  .sidebar::-webkit-scrollbar-thumb { background: var(--card-border); border-radius: 2px; }

  .sidebar-header {
    padding: 20px 16px 12px;
    border-bottom: 1px solid var(--card-border);
    flex-shrink: 0;
    display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
  }
  .sidebar-title {
    font-family: 'Cinzel', serif; font-size: 14px; font-weight: 700;
    letter-spacing: 0.15em; color: var(--accent); text-transform: uppercase;
  }
  .sidebar-subtitle { font-size: 12px; color: var(--muted); margin-top: 3px; font-style: italic; }

  .sidebar-toggle {
    background: none; border: 1px solid var(--card-border); border-radius: 4px;
    color: var(--muted); cursor: pointer; font-size: 13px;
    padding: 3px 6px; flex-shrink: 0; line-height: 1;
    transition: background 0.15s, color 0.15s;
  }
  .sidebar-toggle:hover { background: var(--hover); color: var(--text); }

  .sidebar.collapsed .sidebar-header {
    padding: 12px 8px; justify-content: center;
    border-bottom: 1px solid var(--card-border);
  }

  .expansion-group { border-bottom: 1px solid var(--card-border); }
  .expansion-label {
    padding: 10px 16px 6px; font-size: 10px; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--muted); font-family: 'Cinzel', serif;
  }

  .faction-btn {
    display: flex; align-items: center; gap: 10px;
    width: 100%; padding: 9px 16px;
    background: none; border: none; cursor: pointer;
    text-align: left; color: var(--text);
    font-family: 'Crimson Text', serif; font-size: 15px;
    transition: background 0.15s; position: relative;
  }
  .faction-btn:hover { background: var(--hover); }
  .faction-btn.active { background: var(--active); }
  .faction-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .faction-btn-name { flex: 1; line-height: 1.2; }
  .faction-btn-sub { font-size: 11px; color: var(--muted); font-style: italic; display: block; }

  .main { flex: 1; overflow-y: auto; padding: 32px 40px; }
  .main::-webkit-scrollbar { width: 6px; }
  .main::-webkit-scrollbar-thumb { background: var(--card-border); border-radius: 3px; }

  .faction-header { margin-bottom: 24px; padding-bottom: 20px; border-bottom: 1px solid var(--card-border); }
  .faction-eyebrow { font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); font-family: 'Cinzel', serif; margin-bottom: 8px; }
  .faction-name-row { display: flex; align-items: center; gap: 14px; margin-bottom: 6px; }
  .faction-icon { font-size: 28px; line-height: 1; }
  .faction-name { font-family: 'Cinzel', serif; font-size: 26px; font-weight: 700; line-height: 1.1; }
  .faction-subtitle { font-size: 17px; color: var(--muted); font-style: italic; margin-bottom: 10px; }
  .faction-tagline { font-size: 16px; color: var(--text); margin-bottom: 14px; font-style: italic; opacity: 0.85; }
  .meta-row { display: flex; gap: 24px; flex-wrap: wrap; }
  .meta-item { display: flex; flex-direction: column; gap: 3px; }
  .meta-label { font-size: 10px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); font-family: 'Cinzel', serif; }
  .meta-value { font-size: 14px; color: var(--text); }
  .dots { display: flex; gap: 3px; margin-top: 2px; }
  .dot-filled { width: 8px; height: 8px; border-radius: 50%; }
  .dot-empty { width: 8px; height: 8px; border-radius: 50%; background: var(--card-border); }

  .tabs { display: flex; margin-bottom: 24px; border-bottom: 1px solid var(--card-border); }
  .tab-btn {
    padding: 10px 18px; background: none; border: none;
    border-bottom: 2px solid transparent; color: var(--muted);
    font-family: 'Cinzel', serif; font-size: 12px;
    letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; transition: all 0.15s; margin-bottom: -1px;
  }
  .tab-btn:hover { color: var(--text); }
  .tab-btn.active { color: var(--accent); border-bottom-color: var(--accent); }

  .section { margin-bottom: 22px; }
  .section-title { font-family: 'Cinzel', serif; font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }
  .text-block { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 6px; padding: 14px 16px; font-size: 16px; line-height: 1.7; }
  .list-block { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 6px; overflow: hidden; }
  .list-item { padding: 11px 16px; font-size: 15px; line-height: 1.55; border-bottom: 1px solid var(--card-border); display: flex; gap: 10px; align-items: flex-start; }
  .list-item:last-child { border-bottom: none; }
  .list-bullet { width: 6px; height: 6px; border-radius: 50%; margin-top: 7px; flex-shrink: 0; }
  .mechanic-name { font-weight: 600; color: var(--text); }
  .mechanic-desc { color: #b5ab90; }
  .note-box { background: #1a1a0e; border: 1px solid #3a3a18; border-radius: 6px; padding: 12px 16px; font-size: 15px; line-height: 1.6; color: #c8b880; font-style: italic; }
  .note-box strong { font-style: normal; color: var(--accent); font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; font-family: 'Cinzel', serif; display: block; margin-bottom: 4px; }

  .welcome { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 40px; opacity: 0.7; }
  .welcome-title { font-family: 'Cinzel', serif; font-size: 32px; font-weight: 700; color: var(--accent); margin-bottom: 12px; }
  .welcome-sub { font-size: 18px; color: var(--muted); font-style: italic; max-width: 400px; line-height: 1.5; }

  .compare-header { margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid var(--card-border); }
  .compare-title { font-family: 'Cinzel', serif; font-size: 22px; font-weight: 700; color: var(--accent); margin-bottom: 6px; }
  .compare-desc { font-size: 15px; color: var(--muted); font-style: italic; }

  .compare-table { width: 100%; border-collapse: collapse; background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 8px; overflow: hidden; font-size: 14px; }
  .compare-table th {
    background: #0e1c0c; padding: 10px 14px; text-align: left;
    font-family: 'Cinzel', serif; font-size: 10px; letter-spacing: 0.15em;
    text-transform: uppercase; color: var(--muted);
    border-bottom: 1px solid var(--card-border);
  }
  .compare-table td { padding: 10px 14px; border-bottom: 1px solid var(--card-border); vertical-align: middle; line-height: 1.4; }
  .compare-table tr:last-child td { border-bottom: none; }
  .compare-table tr.clickable:hover td { background: var(--hover); cursor: pointer; }

  .faction-cell { display: flex; align-items: center; gap: 8px; }
  .faction-cell-icon { font-size: 16px; }
  .faction-cell-name { font-weight: 600; font-size: 14px; }
  .faction-cell-sub { font-size: 12px; color: var(--muted); font-style: italic; }

  .exp-badge {
    display: inline-block; padding: 2px 7px; border-radius: 10px;
    font-size: 11px; font-family: 'Cinzel', serif; letter-spacing: 0.05em;
  }
  .archetype-tag {
    background: #1a2e18; border: 1px solid var(--card-border);
    border-radius: 4px; padding: 2px 8px; font-size: 12px;
    color: #a0b890; display: inline-block;
  }
  .compare-group-row td {
    background: #0f1b0d; padding: 7px 14px;
    font-family: 'Cinzel', serif; font-size: 10px;
    letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--muted);
  }
`;

const factions = [
  {
    id: "marquise", name: "Marquise de Cat", subtitle: "The Industrial Colonizer",
    expansion: "Base Game", difficulty: 2, reach: 5, icon: "🐱",
    color: "#e8a838", archetype: "Engine Builder / Area Control",
    tagline: '"Build everywhere. Control through infrastructure."',
    scoring: "Score VP by placing buildings from your faction board tracks. Each building placed reveals more VP as tracks deplete — Sawmills, Workshops, and Recruiters each compound differently. More buildings means faster, compounding VP. You start with the strongest position on the board and must maintain it under constant pressure.",
    mechanics: [
      { name: "Wood Economy", desc: "Each Birdsong, place one wood token at every Sawmill you own. Wood is the only currency for constructing other buildings. No wood = no builds = stalled VP engine." },
      { name: "Field Hospitals", desc: "When your warriors are removed in battle, you may spend a card matching that clearing's suit to return those warriors to the Keep instead of your supply. This prevents attrition and makes attacking you costly — opponents who don't have the right suit cards are playing a very different battle." },
      { name: "Keep", desc: "A token placed in a corner clearing at setup. Only the Marquise can place pieces in the Keep clearing (though pieces may be moved there by any faction). Because Revolts require placing a base and warriors — which counts as placing pieces — Alliance cannot Revolt in the Keep clearing. If the Keep is ever removed, it goes to the box permanently; it cannot be rebuilt." },
      { name: "March", desc: "Take up to two Move actions in a single action. With certain persistent effects, this extends to three. Marquise has strong board reach despite low per-warrior maneuverability." },
      { name: "Overwork", desc: "Spend a card to place one extra wood token at a Sawmill matching that card's suit. Circumvents the normal Birdsong wood limit when you urgently need to build." },
      { name: "Recruit", desc: "Each Recruiter building lets you place one warrior at that location per Recruit action. Multiple Recruiters provide powerful recovery after losses — the more you build, the faster you bounce back." },
    ],
    turnStructure: "Birdsong: Place one wood token at each Sawmill. Daylight: Craft with Workshops first if desired, then take up to 3 actions in any order — Build, March, Battle, Recruit, Overwork, or Craft. You may take additional actions beyond 3 by spending one Bird card per extra action. Evening: Draw 1 card plus uncovered draw bonuses; discard to 5.",
    strategy: [
      "Consolidate early. Abandon isolated clearings far from your Keep and cluster your warriors. Any attack on your position should feel expensive to the attacker, not cheap.",
      "Sawmills before anything else. Your first two builds should almost always be Sawmills — they power every future build. Workshops and Recruiters matter far less until wood flows freely.",
      "Spread buildings across all three suits. Owning Fox, Mouse, and Rabbit Workshops lets you craft any card in the deck. This is more strategically valuable than concentrating building types in one region.",
      "Use Field Hospitals aggressively when attacked in multi-warrior clearings. Returning five warriors to the Keep instead of your supply is a massive swing that discourages repeat attacks from factions that can't sustain the card cost.",
      "Keep 5–7 warriors in reserve. You have 25 total, and over-deploying early leaves you unable to defend new attacks anywhere. Maintain a reinforcement buffer.",
      "Craft persistent effects in the late game — Armorers and Cobbler passively cripple Alliance and Vagabond strategies without costing you a build action.",
    ],
    counters: [
      "Destroy Sawmills first, always. No wood production means no new buildings, which means the VP engine collapses. This is the correct target against Marquise at any skill level.",
      "Force Field Hospital costs by attacking in clearings where they won't have matching suit cards available. If they can't pay for Field Hospitals, your battles become extremely efficient.",
      "Target buildings far from the Keep where reinforcement is slow. Marquise clearings on the opposite side of the board from their Keep are the most vulnerable and hardest to defend.",
      "Stack simultaneous pressure from two factions. Marquise weathers one attacker with Field Hospitals and card reserves; two simultaneous attackers drain both faster than recovery allows.",
    ],
    note: "The recommended first faction for new players. Intuitive engine-builder that rewards planning over cleverness. Punished hard at experienced tables by players who understand to deny wood early and target Sawmills relentlessly."
  },
  {
    id: "eyrie", name: "Eyrie Dynasties", subtitle: "The Decree Machine",
    expansion: "Base Game", difficulty: 3, reach: 5, icon: "🦅",
    color: "#5b8dd9", archetype: "Momentum Engine / Area Control",
    tagline: '"Build your Decree carefully. One wrong card and it all collapses."',
    scoring: "Score VP each Evening equal to roosts on the board on an escalating scale — 1 roost = 1VP, 2 = 2VP, 3 = 4VP, 4 = 7VP, 5 = 11VP, and beyond. Every roost matters enormously. Every lost roost is a compounding future loss.",
    mechanics: [
      { name: "Decree", desc: "Each Birdsong, add 1 card to one of four columns — Recruit, Move, Battle, Build. You must fulfill every card in every column during Daylight. Fail to complete any column and you Turmoil." },
      { name: "Turmoil", desc: "If any Decree column can't be fulfilled, lose 1VP per unfulfilled card, remove one roost, discard your Decree (keeping Viziers), and choose a new Leader. Painful — but sometimes a deliberate Turmoil is the right move." },
      { name: "Viziers", desc: "Two permanent Bird-suit cards always present in Move and Build. These are your safety net — you can always move somewhere and build somewhere no matter what, as long as roosts and warriors exist." },
      { name: "Leaders", desc: "Despot (extra VP per battle win), Builder (cheaper builds), Charismatic (extra recruit), Commander (extra move). You choose a new Leader after every Turmoil, which can sometimes be used advantageously." },
      { name: "Lords of the Forest", desc: "The Eyrie rule a clearing when tied for most combined warriors and buildings there — as long as they have at least one Eyrie piece present. No other faction wins ties; only Eyrie does." },
      { name: "Disdain for Trade", desc: "Whenever the Eyrie craft an item, they score only 1VP regardless of the item's listed value. This is a significant constraint — a Sword or Crossbow that would score 3VP for another faction scores 1VP for Eyrie. Factor this into whether crafting is worth your Daylight actions." },
      { name: "Roost Scoring", desc: "Points score at end of every turn on an escalating track. A four-roost Eyrie scoring 7VP per turn is a board emergency for every other faction at the table." },
    ],
    turnStructure: "Birdsong: Add 1 card to any Decree column. Daylight: First, you may activate roosts to craft cards from your hand. Then execute the full Decree in column order — Recruit → Move → Battle → Build. Evening: Score VP per roosts on the escalating track, draw cards.",
    strategy: [
      "Turn 1: slot a Bird card into Build if you have one. A Bird-Build alongside your Vizier guarantees a new roost each turn regardless of what happens to specific clearings. This single decision defines whether you establish momentum early or struggle.",
      "Target three roosts across three different clearing suits as fast as possible. Three suits gives you full crafting flexibility and maximizes per-turn scoring. Prioritize this above anything else.",
      "Keep Battle commitments lean and Bird-wild where possible. Suit-specific Battle cards are traps — if that Fox clearing disappears before your turn, you Turmoil on a card that should have been safe.",
      "Turmoil isn't always fatal. A well-timed deliberate Turmoil can reset an over-committed Decree and let you switch to a more appropriate Leader for the current board state.",
      "Eyrie is among the strongest factions for Dominance victory. Once you activate a Dominance card, VP-loss from Turmoil becomes irrelevant — build your Decree more aggressively than you ever otherwise could.",
      "Early-game Builder Leader is safer while establishing your roost network. Despot becomes dominant once roosts are stable enough to fight reliably every turn.",
    ],
    counters: [
      "Destroy roosts relentlessly. Every destroyed roost denies exponential future scoring — a roost removed on turn 4 might deny 30+ VP across the remaining game.",
      "Force Turmoil by contesting clearings they've committed to in their Decree. If they Decree-Battle into a Fox clearing and you remove all your pieces before their turn, they Turmoil for free.",
      "Contest Recruit clearings. An Eyrie committed to Recruit in a specific suit clearing can't execute if their roost there is gone.",
      "Slow the game down deliberately. Eyrie benefits enormously from fast games where their compounding score outruns everyone. Denying roosts and triggering Turmoils extends the game length — to everyone else's advantage.",
    ],
    note: "Highest skill ceiling in the base game. Expert Eyrie players thread their Decree razor-thin and rarely Turmoil. Often considered the strongest faction in experienced hands — and among the most fragile in inexperienced ones."
  },
  {
    id: "alliance", name: "Woodland Alliance", subtitle: "The Insurgency",
    expansion: "Base Game", difficulty: 4, reach: 3, icon: "🌿",
    color: "#5baa5b", archetype: "Asymmetric Insurgency / Card Engine",
    tagline: '"Be invisible. Be patient. Then burn everything down."',
    scoring: "Score VP from placing Sympathy tokens (each token scores 1VP on placement, costs scale per token already placed) and from Revolts (1VP each). VP trickles slowly early, then surges once Bases and Officers are established.",
    mechanics: [
      { name: "Sympathy", desc: "Tokens placed in clearings by spending Supporters. Opponents must pay a card when removing Sympathy tokens or when moving warriors into a sympathized clearing. This is your passive tax on every other faction's movement economy." },
      { name: "Supporters", desc: "A separate card stack fueling your actions. Gained when opponents remove your Sympathy tokens or move warriors through sympathized clearings. Opponent aggression literally fuels your engine — the more they push, the stronger you get." },
      { name: "Revolt", desc: "The clearing must already have a Sympathy token and must match an available base on your faction board. Spend 2 Supporters matching that suit to remove ALL enemy pieces, place the matching Base, and place warriors equal to the number of sympathetic clearings matching that base's suit. Your nuclear option — pick your clearing carefully." },
      { name: "Bases", desc: "Required to take most Daylight actions. Each Base increases your hand limit and determines your maximum Officer count. Losing a Base is devastating — protect them above all else." },
      { name: "Officers", desc: "Determine your Daylight action count. You start with one and very few actions. A late-game Alliance with four Officers plays like a completely different, very powerful faction." },
      { name: "Guerrilla Warfare", desc: "Alliance always takes the higher die roll on defense. Attacking Alliance is always riskier than attacking anyone else — factor this into how you price battles against them." },
    ],
    turnStructure: "Birdsong: Spread Sympathy by spending Supporters (cost scales per token already on board). Daylight: Take actions equal to Officers — Mobilize, Train, Organize, Rally, Battle, Craft. Evening: Draw 1 card per Base up to hand limit.",
    strategy: [
      "Phase 1 (turns 1–3): Survive and accumulate Supporters. Place Sympathy in high-traffic clearings where opponents will walk or remove tokens — especially along Marquise Sawmill corridors and Eyrie expansion paths.",
      "Phase 2 (turns 4–6): Revolt into 2–3 Bases. Only revolt where you hold matching Supporter cards and where you can defend the Base afterward. Your first Revolt should be somewhere strategically central.",
      "Phase 3 (late game): Train Officers aggressively. Four Officers means four actions per turn — a fully mobile military faction that other players failed to stop in time.",
      "Clustered Sympathy in 3–4 adjacent key clearings generates more cards than scattered Sympathy across 8 clearings. Opponents repeatedly trigger the same tokens, feeding your engine faster.",
      "Your hand limit is 5, but the Supporters stack is unlimited. When your hand fills, you can discard directly to Supporters — never lose a discard to waste.",
      "The Organize action places Sympathy outside your Birdsong phase. Use it to drop tokens opponents can't plan around on their next turn.",
    ],
    counters: [
      "Remove Sympathy immediately when it appears, especially before it clusters. Always pay the card cost — it is worth it in early and mid game without exception.",
      "Hit Alliance before their first Revolt. Before Bases exist, they have no warriors on the board. This is their maximum vulnerability window and it passes quickly.",
      "Stop moving warriors through sympathized clearings unnecessarily. Every pass-through gives them Supporters and card draw at zero cost to them.",
      "Once Alliance has three Bases, they are nearly unstoppable. Destroying Bases must become your whole game at that point — everything else is secondary.",
    ],
    note: "The hardest base game faction to play well. Requires reading the full table every turn. Enormously powerful in expert hands and nearly helpless in inexperienced ones — the widest skill-outcome gap in the base game."
  },
  {
    id: "vagabond", name: "Vagabond", subtitle: "The Lone Wanderer",
    expansion: "Base Game", difficulty: 3, reach: 2, icon: "🎒",
    color: "#9b7fd4", archetype: "Solo Agent / Relationship Manager",
    tagline: '"You have no buildings. No warriors. And you might still win."',
    scoring: "Score VP by improving Relationships with factions (VP listed on each new relationship space), completing Quests, Aiding factions (1VP per item given), removing warriors of Hostile factions in battle (1VP each), crafting items, and exploring Ruins. VP arrives from many small sources simultaneously rather than one compounding engine.",
    mechanics: [
      { name: "Items", desc: "Your core resource and action currency. Swords (raise your hit limit in combat), Crossbows (deal 1 hit without rolling, bypassing your sword limit entirely), Boots (movement and action refresh), Torches (explore Ruins), Hammers (repair), Coins (VP from crafting). Only undamaged items can be used." },
      { name: "Exhaust and Refresh", desc: "Each Daylight action costs one exhausted item (flipped face-down). During Birdsong, you Refresh — flip items face-up equal to the number of your undamaged Boot items. Boot management is your action economy." },
      { name: "Damage and Repair", desc: "Items become damaged when you take hits in battle. Damaged items are completely unusable. Hammers repair one item per use. Your entire power level depends on keeping items healthy." },
      { name: "Relationships", desc: "You maintain an Allied/Indifferent/Hostile track per faction. Each time you improve a relationship, you score the VP listed on that new space. Allied means you can move and battle alongside that faction's warriors. Hostile means you must exhaust an extra Boot whenever you move into a clearing with that faction's warriors — and you score 1VP each time you remove one of their pieces in battle." },
      { name: "Quests", desc: "Discard 2 matching-suit cards to complete a Quest for VP and sometimes bonus items. Active quest targeting is your most consistent and predictable VP generation." },
      { name: "Characters", desc: "Ranger (combat and repair), Thief (most flexible, steals cards), Tinker (crafting engine), Arbiter (coalition focus), Scoundrel (disruption), and others. Character choice fundamentally defines your entire game plan." },
    ],
    turnStructure: "Birdsong: Slip (free Boot-free move if you have an undamaged Boot). Refresh (flip items face-up equal to undamaged Boot count). Daylight: Take one action per item exhausted — Move, Battle, Explore, Quest, Aid, Craft, Repair. Evening: Draw cards.",
    strategy: [
      "Hit all four Ruins in the first 2–3 turns. Ruins are your gear cache — Boots, Swords, Torches, Hammers. Early item density determines your action economy for the entire game.",
      "Build one strong Allied relationship by turn 3. Allied status lets you move and battle alongside that faction's warriors — not just through their clearings — and opens the coalition victory path.",
      "Pick your Character for the board composition. Ranger in high-combat games. Tinker when the item supply is rich and crafting is viable. Thief at a card-hungry competitive table.",
      "Manage Boots aggressively. Running dry on undamaged Boots means zero actions next turn. Always know your refresh rate before your current turn ends.",
      "Coalition wins are a genuine primary strategy, not a fallback. Going Allied with the second-place player and sharing their 30-point win is often optimal.",
      "Don't try to maintain Hostile relations with everyone simultaneously. Pick Hostile targets you can consistently pressure and stay friendly with factions whose movement corridors or items you need.",
    ],
    counters: [
      "Make the Vagabond Hostile early — and commit to it collectively. Hostile status forces the Vagabond to exhaust an extra Boot every time they move into a clearing with your warriors, which compounds into a severe movement tax across a full game.",
      "Contest Ruins early. Move warriors into Ruin clearings on turn 1 or 2 to deny their gear cache before they can establish an item base.",
      "Hit them in battle specifically to damage items rather than to 'kill' them. A Vagabond with three or four damaged items is nearly non-functional — this is more effective than trying to remove their pawn.",
      "Watch for coalition setups. If Vagabond and any player are Allied, treat that as a shared threat and apply pressure before the joint win materializes.",
    ],
    note: "Hardest faction to proactively stop — it requires coordinated table-wide hostility that creates a collective action problem. Each player individually prefers to stay neutral, which is exactly what Vagabond exploits."
  },
  {
    id: "riverfolk", name: "Riverfolk Company", subtitle: "The Merchant Princes",
    expansion: "Riverfolk Expansion", difficulty: 3, reach: 3, icon: "🦦",
    color: "#4ab5c4", archetype: "Economic Engine / Service Provider",
    tagline: '"Sell to everyone. Win by letting others do the fighting."',
    scoring: "Score VP from Trading Post placement (immediate one-time VP per post) and from Dividends at end of each turn on unspent Funds. Two compounding revenue streams — the board presence scores once; the economy scores every turn.",
    mechanics: [
      { name: "Services", desc: "Each Birdsong, publicly set prices for three services: Hand Cards (sell from your hand to any buyer), Riverboats (grant extra river movement to a faction this turn), Mercenaries (lend your warriors for a battle). All prices are in Funds tokens." },
      { name: "Funds", desc: "Wooden tokens accumulated on your board when players pay for your services. You score Dividends — VP equal to accumulated Funds — at the end of your turn. The core of your late-game VP engine." },
      { name: "Trading Posts", desc: "Buildings placed by spending Funds. Give immediate VP on placement, board presence for crafting, and physical existence on the map. Your only buildings — lose them and you lose presence." },
      { name: "River Movement", desc: "Riverfolk can always move along river paths regardless of who rules the adjacent clearings. Unique board mobility that no other faction shares, and what you monetize with the Riverboat service." },
      { name: "Export", desc: "Spend Funds to draw cards from the communal deck, replenishing your hand so you have more to sell next turn." },
    ],
    turnStructure: "Birdsong: Set prices for all three services publicly. Daylight: Take actions — Move, Battle, Place Trading Post, Craft, Export. Evening: Collect service payments, score Dividends on Funds, draw cards.",
    strategy: [
      "Price early goods low — two to three Funds per hand card guarantees cash flow in the first few rounds. High prices early means no buyers, no engine start, and you're invisible on the board.",
      "Sell to everyone and favor no one visibly. Your neutrality is your protection. The moment players perceive you as helping one faction specifically, others stop buying and your income vanishes.",
      "Riverboats are chronically undervalued at most tables. Price them at one Funds early — river movement is enormously powerful for midgame repositioning and players will use it when it's affordable.",
      "Price Mercenaries opportunistically. Raise prices when two factions are about to clash — both may want your warriors simultaneously. Even one purchase at the right moment is strong.",
      "Watch the scoreboard constantly and sell services that help whoever is currently trailing. Being the table's kingmaker keeps all threats focused on the current leader instead of on you.",
      "Dividend VP compounds quietly. Players often forget to stop trading with you until it's too late. A Riverfolk player sitting on 8 Funds scoring 4VP per turn is winning a race nobody noticed.",
    ],
    counters: [
      "Coordinate a table-wide boycott when they near winning. Stopping all purchases simultaneously starves their Dividend engine and Export card draw at once.",
      "Destroy Trading Posts. This removes their board presence, crafting power, and physical existence on the map — all from one action.",
      "Ignore them entirely in early game if you can afford to. Riverfolk need active table participation — a group that never engages their economy gives them almost nothing to compound on.",
      "They have essentially no military capacity. Once their Trading Posts are destroyed and economy stalled, there is no path back.",
    ],
    note: "The most social faction in Root. Requires negotiation, table reading, and knowing precisely when to help versus hold back. Dead weight in a disengaged group — never play Riverfolk with players who dislike talking through deals."
  },
  {
    id: "lizard", name: "Lizard Cult", subtitle: "The Faithful Insurgency",
    expansion: "Riverfolk Expansion", difficulty: 4, reach: 3, icon: "🦎",
    color: "#c4a24a", archetype: "Religious Insurgency / Conversion Engine",
    tagline: '"Convert the lost. Build where others cannot."',
    scoring: "Score VP primarily by placing Gardens from three building tracks (each track reveals more VP as it depletes, like Marquise buildings). Also score from Sanctify Rituals using Lost Souls accumulated when your warriors are removed by opponents.",
    mechanics: [
      { name: "Outcast", desc: "At Birdsong, check the most-discarded suit from last round — that suit becomes the Outcast. Lizards can normally only place warriors and Gardens in Outcast-suit clearings, which constrains your actions to wherever opponents have been discarding." },
      { name: "Hated Outcast", desc: "If the most-discarded suit was already Outcast last round, it becomes Hated Outcast — all players pay an extra card when removing any Lizard pieces in clearings of that suit. A powerful deterrent when sustained." },
      { name: "Lost Souls", desc: "Lizard warriors removed from the board go to a Lost Souls box rather than your supply. Spent as fuel for Ritual actions. Opponents who attack you are literally providing your action resources." },
      { name: "Rituals", desc: "Sanctify (spend Lost Souls to score VP directly), Sacrifice (place Gardens outside Outcast suit clearings), Convert (transform enemy warriors into Lizard warriors), Crusade (move your warriors freely across the board)." },
      { name: "Gardens", desc: "Three types — Snake (Fox suit), Lizard (Rabbit suit), Bird (Mouse suit). Bird Gardens are wildcard-suit for Outcast purposes, giving maximum flexibility. Always prioritize Bird Gardens when possible." },
    ],
    turnStructure: "Birdsong: Set Outcast by checking last round's most-discarded suit. Daylight: Take 3 actions — Acolyte (place warriors), Build Garden, Ritual, Battle, Craft. Evening: Draw cards.",
    strategy: [
      "Track discard patterns obsessively from turn 1. The entire faction rotates around predicting which suit becomes Outcast next round — this requires paying attention to every opponent's discards, not just your own.",
      "Prioritize Bird Gardens above all others. They count as any suit for Outcast purposes, making them the most resilient and flexible builds you can place.",
      "Use Crusade Rituals as your primary repositioning tool. Getting warriors into non-Outcast clearings requires Sacrifice or Crusade — don't attempt to brute-force access otherwise.",
      "Convert enemy warriors aggressively. Each conversion simultaneously reduces an opponent's force and gives you a Lost Soul for future Sanctify scoring.",
      "Finish one Garden track fully before branching to a second. Completing a full track is significantly more VP-efficient than building half of three tracks in parallel.",
      "Hated Outcast is a powerful deterrent — keep your pieces in clearings where opponents need to act, forcing them to pay a two-card removal tax consistently.",
    ],
    counters: [
      "Discard the same suit repeatedly to manipulate the Outcast rotation and lock them out of favorable clearings.",
      "Attack before Gardens are established. Early-game Lizard has no meaningful military presence — they are maximally fragile before their first Garden cluster.",
      "Remove pieces in bulk in a single turn rather than piecemeal across multiple turns, to concentrate the Hated Outcast card cost into one round.",
      "Deny their Lost Soul supply by simply not attacking them when possible. Their Ritual economy depends on opponents generating Lost Souls — ignoring them starves that engine.",
    ],
    note: "Lowest win rate among Riverfolk-era factions in most competitive contexts. Has genuine variance from opponent discard patterns that's partially outside your control. Rewards extreme game-state reading and patience."
  },
  {
    id: "duchy", name: "Underground Duchy", subtitle: "The Mole Empire",
    expansion: "Underworld Expansion", difficulty: 3, reach: 4, icon: "🦔",
    color: "#a06030", archetype: "Escalating Engine / Underground Mobility",
    tagline: '"Strike from below. Expand where you will."',
    scoring: "Score VP by placing Citadels and Markets from building tracks (identical mechanism to Marquise) and passively from Crown bonuses unlocked through the Minister track. Buildings generate the majority of VP; Ministers accelerate when and how often you can build.",
    mechanics: [
      { name: "Burrow", desc: "Your private off-board space. Duchy pieces can move freely to and from the Burrow as a standard move, effectively teleporting between any clearings that have your Tunnel markers placed in them." },
      { name: "Tunnels", desc: "Markers placed in clearings. The Burrow is adjacent to every tunneled clearing simultaneously, enabling instantaneous repositioning across any distance on the board — a fundamentally different movement system." },
      { name: "Ministers", desc: "Swayed by spending matching-suit cards. Each Minister grants a recurring bonus action — Chancellor (extra card draw), Marshal (extra move), Treasurer (extra build), Lord Marshal (extra battle), and others further down the track." },
      { name: "Minister Loss", desc: "When any of your buildings is destroyed, you lose your most recently-swayed Minister. A single attack that destroys one building and cascades to your best Minister is a catastrophic two-for-one against you." },
      { name: "Sway", desc: "Your primary Daylight action for growing power. Spend cards to add Ministers to your track. Each new Minister adds one more action per Birdsong — your economy grows steadily until disrupted." },
    ],
    turnStructure: "Birdsong: Gain one action per Minister currently on your track (minimum 1). Daylight: Take all gained actions — Move, Battle, Build, Sway Minister, Dig Tunnel, Craft. Evening: Score buildings VP, draw cards.",
    strategy: [
      "Establish surface presence in turns 1–2 by using Burrow mobility to appear in an isolated corner clearing far from the center. Secure it before anyone can contest the arrival.",
      "Prioritize Chancellor (extra draw) and Marshal (extra move) as your first two Ministers. Card draw fuels further Swaying; extra movement enables your Tunnel network's full potential.",
      "Protect your buildings obsessively. Each destroyed building removes a Minister — a sustained campaign of building destruction cascades your action economy backward faster than you can recover.",
      "Use Tunnels to threaten clearings deep behind enemy lines without a supply line. This simultaneously creates pressure across the full map and forces opponents to split their defensive attention.",
      "Getting to 4–5 Ministers means 5+ actions per Daylight. This is late-game Eyrie-level tempo combined with significantly better board resilience.",
      "On the Mountain Map, Tunnels plus mountain terrain create nearly uncontestable mobility. You are among the strongest factions in the game in this configuration.",
    ],
    counters: [
      "Destroy buildings persistently and methodically. Each building destroyed costs a Minister — sustained building destruction cascades their entire action economy into regression they can't easily reverse.",
      "Contest tunneled clearings proactively. When they emerge from the Burrow, have warriors positioned nearby to punish arrivals before they can establish a foothold.",
      "Hit hard in the first three turns before Tunnels and Ministers are established. An early-game Duchy is significantly slower and more vulnerable than a mid-game one.",
      "Factor map selection into your strategy. Non-Mountain maps significantly reduce their Burrow advantage.",
    ],
    note: "A hybrid combining Marquise's building engine with Eyrie's escalating action economy. More forgiving than Eyrie because Minister loss is gradual and recoverable. Dominant on Mountain Map — consider this during faction drafting."
  },
  {
    id: "corvid", name: "Corvid Conspiracy", subtitle: "The Information War",
    expansion: "Underworld Expansion", difficulty: 4, reach: 3, icon: "🪶",
    color: "#7a7aaa", archetype: "Deception / Disruption",
    tagline: '"You don\'t need to win every fight. Make everyone afraid to act."',
    scoring: "Score VP by flipping Plot tokens (1VP per plot resolved plus the plot's effect) and passively from unflipped plots on the board (1VP per plot per Evening). The threat of plots scores as much as their resolution.",
    mechanics: [
      { name: "Plot Tokens", desc: "Face-down tokens placed in clearings. Four types: Bomb (remove all enemy pieces in clearing), Snare (immobilize a warrior), Extortion (steal a card from a player), Raid (destroy a building or token)." },
      { name: "Flip", desc: "At Birdsong, Corvids may flip any or all of their own plots for 1VP each plus the plot's effect activating. Opponents can also attempt to guess a plot's type and remove it during their own turn." },
      { name: "Trick", desc: "When an opponent guesses wrong about a plot's type, they pay 1 card to you. A correct guess removes the plot — but costs them nothing. The guessing game is a constant VP tension mechanic." },
      { name: "Ignore Rule", desc: "Corvids can move to and from any clearing regardless of who rules it. This is a powerful and underappreciated mobility advantage that persists throughout the entire game." },
      { name: "Passive VP", desc: "Each unflipped plot on the board scores 1VP at Evening. This is your base income and the primary reason opponents feel pressure to spend actions guessing rather than doing other things." },
    ],
    turnStructure: "Birdsong: Flip any plots you choose (VP + effect). Daylight: Take 3 actions — Plot, Trick, Move, Battle, Recruit, Craft. Evening: Score 1VP per unflipped plot on board, draw cards.",
    strategy: [
      "Spread plots widely in the first three turns. Passive VP from unflipped plots compounds every single round. Opponents face an impossible dilemma: waste actions guessing or bleed passive VP indefinitely.",
      "Deliberately diversify your plot types. Tables that only ever see Bombs will always guess Bomb correctly. Mixing Extortion, Snares, and Raids makes guessing costly — one wrong guess pays for an entire turn.",
      "Target high-leverage clearings. Plots adjacent to Marquise Sawmill chains, under Eyrie roosts, and near Vagabond Ruin paths apply maximum strategic pressure with minimum piece investment.",
      "Extortion plots against Eyrie (card-dependent Decree) and Lizard (suit-dependent actions) are disproportionately painful compared to factions with more flexible card economies.",
      "Your military is small — fight only when you can absorb losses. Pick battles you need, not battles you want.",
      "Bomb plots are your nuclear option. Save them for destroying critical building clusters or blocking Revolt clearings, not for casual early VP gain.",
    ],
    counters: [
      "Actively guess plots even when you might be wrong. Paying one card to deny ongoing passive VP is almost always correct math against a Corvid who's building a lead.",
      "Deny clearings before plots are placed. Corvids must physically reach a clearing to plot — warriors in their path force expensive rerouting.",
      "Apply consistent military pressure. Their warrior pool is small and they fold to sustained aggression. Don't give them turns to build a passive income of 4+ VP per round.",
      "Overload their decision-making with simultaneous board threats. Corvid relies on attention and information — a chaotic board state neutralizes their strategic advantage.",
    ],
    note: "Maximum disruption value against experienced players who react correctly to each plot type. Has somewhat reduced impact against new players who don't recognize threats. One of the highest game-knowledge dependencies in Root."
  },
  {
    id: "hundreds", name: "Lord of the Hundreds", subtitle: "The Warlord",
    expansion: "Marauder Expansion", difficulty: 2, reach: 4, icon: "🐀",
    color: "#c45050", archetype: "Military Aggressor / Momentum Attacker",
    tagline: '"Attack everything. Take what you want. Points come from violence."',
    scoring: "Score VP from the Prowess track (advancing per battle win), from Mob tokens on clearings (passive VP per Mob each Evening), and from Stronghold buildings. Three streams that all reward constant fighting.",
    mechanics: [
      { name: "Mobs", desc: "Place Mob tokens in clearings after winning battles there. Mobs score passive VP each Evening and grant you rule in that clearing, compounding your board presence with your combat aggression." },
      { name: "Strongholds", desc: "Your buildings. Each active Stronghold increases warrior generation in Birdsong and enables certain Mood-based actions. Protect them — they're your military infrastructure and lose them hurts." },
      { name: "Pillage", desc: "After winning a battle, optionally take an item from the loser or destroy one of their buildings. Directly weakens opponents while generating your own resources through pure aggression." },
      { name: "Mood", desc: "A track shifting between Wrathful (bonus Battle actions, extra Prowess VP per win) and Lavish (extra track VP, bonus draws). Shift Mood by spending cards to match the current board state." },
      { name: "Prowess", desc: "A personal VP track advancing each battle win. Scales with each victory — constant fighting creates a compounding VP engine that is invisible to opponents until it's dangerously large." },
    ],
    turnStructure: "Birdsong: Gain warriors based on active Strongholds. Daylight: Take actions based on current Mood — Battle, Move, Build Stronghold, Pillage, Craft. Evening: Score Prowess + Mob passive VP, draw cards.",
    strategy: [
      "Fight from turn 1. Prowess VP starts compounding immediately — every turn without a battle is wasted potential that a slower faction's engine is filling instead.",
      "Place Mobs on central clearings specifically. Central Mobs score VP every turn while simultaneously disrupting the maximum number of opponents' plans from one position.",
      "Pillage with intention, not randomness. Taking a Sword from Vagabond cripples their combat entirely. Destroying a Marquise Sawmill breaks their wood chain. Pillage is force multiplication — choose the right target every time.",
      "Wrathful Mood is your VP engine while battles are readily available. Shift to Lavish when you've dominated the board and need to capitalize on accumulated Mobs and tracks.",
      "Build Strongholds only in clearings you plan to hold permanently — they generate warriors and VP but become targets. Don't spread them thin across contested territory.",
      "You naturally become the table enforcer. Lean into it — threaten the VP leader on behalf of everyone else, which keeps other factions from targeting you back as the perceived threat.",
    ],
    counters: [
      "Refuse to fight. Evacuate clearings before they can attack into them. Starving Prowess by denying battles is surprisingly effective and deeply frustrating to the Lord of the Hundreds player.",
      "Remove Mob tokens before they compound. Each removed Mob is passive VP denied every remaining turn of the game.",
      "Destroy Strongholds to cut warrior regeneration and remove Mood action options from their toolkit.",
      "Coordinate simultaneous pressure from two factions. Lord of the Hundreds handles one attacker well through aggression; two simultaneous attackers drain warriors and hand cards faster than recovery allows.",
    ],
    note: "The most accessible expansion faction. Low rules overhead, high immediate board impact. Excellent for players who want action-first aggressive play with minimal cognitive load. Can punish passive or defensive tables hard and fast."
  },
  {
    id: "keepers", name: "Keepers in Iron", subtitle: "The Relic Hunters",
    expansion: "Marauder Expansion", difficulty: 3, reach: 4, icon: "⚔️",
    color: "#80a878", archetype: "Objective Hunter / Area Control",
    tagline: '"Find the relics. Protect them. Bring them home."',
    scoring: "Score VP by recovering Relics to Waystation buildings — each Relic recovered scores 2–3 VP depending on type. Waystations also provide passive abilities and end-of-turn VP bonuses that compound with board control over the full game.",
    mechanics: [
      { name: "Relics", desc: "Scattered across the board at setup. Must be Delved (picked up by spending an action when your warriors are in the same clearing) and then physically carried and transported to a Waystation clearing to score." },
      { name: "Waystations", desc: "Your buildings. Relics are scored by delivering them to a Waystation clearing and spending a Recover action. Waystations grant passive VP bonuses each turn and serve as military rally points." },
      { name: "Delve", desc: "Move to a Relic clearing and spend an action to pick it up. The Relic travels with your warriors from that point — it must be physically carried, not teleported or handed off." },
      { name: "Recover", desc: "Bring a carried Relic to a Waystation clearing and spend an action to score it. Your primary VP mechanism — every other action should serve this delivery pipeline." },
      { name: "Shield Wall", desc: "A defensive ability reducing hits taken when multiple warriors defend together. Keepers fight significantly above their warrior count in defensive battles, making their Relic carriers hard to intercept." },
    ],
    turnStructure: "Birdsong: Gain warriors based on active Waystations. Daylight: Take actions — Move, Battle, Delve Relic, Recover Relic, Build Waystation, Craft. Evening: Score passive Waystation VP, draw cards.",
    strategy: [
      "During setup, map all Relic locations before committing your Waystation placements. Know exactly which Relics you're targeting and plan Waystation positions around the shortest possible delivery paths.",
      "Build Waystations near Relic clusters first. Delivery route length directly determines action efficiency — a two-move delivery versus a five-move delivery is a massive tempo difference across a full game.",
      "Delve early, Recover fast. Relics sitting uncarried can be contested — an opponent who moves warriors into the Relic clearing forces you to fight before pickup is possible.",
      "Use your natural combat strength and Shield Wall to protect Relic carriers in transit. Never move a Relic through a contested clearing without warrior escort.",
      "Ignore distractions unless they directly threaten your Relic lines. Every action spent off-mission is delayed VP that a compounding faction like Eyrie is scoring instead.",
      "Late-game Waystation passive scoring continues compounding even after all Relics are recovered. Protecting Waystations matters from first placement to game end.",
    ],
    counters: [
      "Intercept carriers. Place warriors along predictable transport routes to force battles and prevent Relic delivery.",
      "Destroy Waystations. This removes recovery destinations, cuts passive VP, and forces them to rebuild routes from scratch — a severe tempo loss.",
      "Contest Relic clearings proactively. Warriors already in the clearing when they arrive force a costly fight before Delve can happen.",
      "Keepers are methodical and somewhat predictable from setup. Identify their likely Relic-to-Waystation paths early and pre-position to intercept.",
    ],
    note: "The most objective-focused faction in Root — deeply satisfying for players who enjoy logistics and pipeline optimization. Pairs well with aggressive co-players since Keepers rarely need to fight for VP directly and can leave offensive pressure to others."
  },
];

const EXPANSIONS = ["Base Game", "Riverfolk Expansion", "Underworld Expansion", "Marauder Expansion"];
const EXP_COLORS = {
  "Base Game": "#c8922a",
  "Riverfolk Expansion": "#4ab5c4",
  "Underworld Expansion": "#a06030",
  "Marauder Expansion": "#c45050",
};

function Dots({ value, max, color }) {
  return (
    <div className="dots">
      {Array.from({ length: max }).map((_, i) =>
        i < value
          ? <div key={i} className="dot-filled" style={{ background: color }} />
          : <div key={i} className="dot-empty" />
      )}
    </div>
  );
}

function MechanicsList({ items, color }) {
  return (
    <div className="list-block">
      {items.map((m, i) => (
        <div key={i} className="list-item">
          <div className="list-bullet" style={{ background: color }} />
          <div>
            <span className="mechanic-name">{m.name}: </span>
            <span className="mechanic-desc">{m.desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function BulletList({ items, color }) {
  return (
    <div className="list-block">
      {items.map((item, i) => (
        <div key={i} className="list-item">
          <div className="list-bullet" style={{ background: color }} />
          <span style={{ fontSize: 15, lineHeight: 1.55 }}>{item}</span>
        </div>
      ))}
    </div>
  );
}

function CompareView({ onSelectFaction }) {
  return (
    <div>
      <div className="compare-header">
        <div className="compare-title">Faction Comparison</div>
        <div className="compare-desc">Click any row to open that faction's full guide.</div>
      </div>

      <div className="section">
        <div className="section-title">All Factions at a Glance</div>
        <div style={{ overflowX: "auto" }}>
          <table className="compare-table">
            <thead>
              <tr>
                <th>Faction</th>
                <th>Archetype</th>
                <th>Expansion</th>
                <th>Difficulty</th>
                <th>Reach</th>
                <th>Scores By</th>
              </tr>
            </thead>
            <tbody>
              {EXPANSIONS.map(exp => {
                const expFactions = factions.filter(f => f.expansion === exp);
                return [
                  <tr key={"hdr-" + exp} style={{ cursor: "default" }}>
                    <td colSpan={6} style={{ background: "#0f1b0d", padding: "7px 14px", fontFamily: "'Cinzel',serif", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--muted)", borderBottom: "1px solid var(--card-border)" }}>{exp}</td>
                  </tr>,
                  ...expFactions.map(f => (
                    <tr key={f.id} className="clickable" onClick={() => onSelectFaction(f.id)}>
                      <td>
                        <div className="faction-cell">
                          <span className="faction-cell-icon">{f.icon}</span>
                          <div>
                            <div className="faction-cell-name" style={{ color: f.color }}>{f.name}</div>
                            <div className="faction-cell-sub">{f.subtitle}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className="archetype-tag">{f.archetype}</span></td>
                      <td>
                        <span className="exp-badge" style={{ background: EXP_COLORS[f.expansion] + "20", color: EXP_COLORS[f.expansion], border: `1px solid ${EXP_COLORS[f.expansion]}40` }}>
                          {f.expansion.replace(" Expansion", "").replace("Base ", "")}
                        </span>
                      </td>
                      <td><Dots value={f.difficulty} max={4} color={f.color} /></td>
                      <td><Dots value={f.reach} max={5} color={f.color} /></td>
                      <td style={{ color: "#b5ab90", fontSize: 13, maxWidth: 200 }}>{f.scoring.split(".")[0]}.</td>
                    </tr>
                  ))
                ];
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section">
        <div className="section-title">Archetype Breakdown</div>
        <div className="text-block" style={{ lineHeight: 1.8 }}>
          Root factions cluster into a few broad strategic archetypes. <strong style={{ color: "#e8a838" }}>Engine Builders</strong> (Marquise, Underground Duchy) score by placing buildings and want a stable, uncontested board to compound their economy — they reward steady infrastructure and punish players who ignore their back clearings. <strong style={{ color: "#5b8dd9" }}>Momentum Engines</strong> (Eyrie) score exponentially and need to establish a scoring base early then protect it — they benefit from fast games and collapse under sustained disruption. <strong style={{ color: "#5baa5b" }}>Insurgencies</strong> (Woodland Alliance, Lizard Cult) start with nothing on the board and grow through opponent aggression, using a supporters or souls economy to power revolts and conversions — they reward patience and lose if pressured before establishing. <strong style={{ color: "#9b7fd4" }}>Solo Agents</strong> (Vagabond) operate entirely outside the normal warrior-building-token framework, winning through quests, aid, and relationship management. <strong style={{ color: "#4ab5c4" }}>Economic Factions</strong> (Riverfolk) score through services and dividends rather than board control, requiring social engagement from the whole table. <strong style={{ color: "#c45050" }}>Aggressors</strong> (Lord of the Hundreds) score directly through combat and passive mobs, rewarding constant fighting above all else. And <strong style={{ color: "#80a878" }}>Objective Hunters</strong> (Keepers in Iron, Corvid Conspiracy) score by completing specific board goals — relics or plots — rather than controlling territory.
        </div>
      </div>

      <div className="section">
        <div className="section-title">Choosing a Faction for Your Group</div>
        <div className="list-block">
          {[
            { label: "New to Root", rec: "Marquise de Cat", reason: "The most intuitive faction — build things, recruit warriors, defend territory. Familiar engine-builder logic from Eurogames with a forgiving learning curve." },
            { label: "Want high impact with low rules overhead", rec: "Lord of the Hundreds", reason: "Attack constantly, place Mobs, score Prowess. The simplest expansion faction and immediately impactful on the board from turn 1." },
            { label: "Love engine building and planning ahead", rec: "Eyrie Dynasties", reason: "Threading the Decree without Turmoil is one of Root's highest-ceiling skill expressions. Enormously satisfying when it clicks." },
            { label: "Want to play the political wildcard", rec: "Vagabond", reason: "No military, all relationship management. You win by being useful to everyone until you're not — a completely different game than every other faction." },
            { label: "Enjoy negotiation and deal-making", rec: "Riverfolk Company", reason: "The most social faction in Root. Requires active participation from the whole table — best in groups that enjoy talking through deals and pricing." },
            { label: "Like disrupting opponents' plans", rec: "Corvid Conspiracy or Woodland Alliance", reason: "Corvids disrupt through deception and plot threats; Alliance disrupts through insurgent revolts and the constant threat of Sympathy spreading everywhere." },
            { label: "Enjoy logistics and delivery puzzles", rec: "Keepers in Iron", reason: "A clean, elegant objective-delivery system. Very satisfying for players who love optimizing routes and pipelines rather than direct conflict." },
          ].map((item, i) => (
            <div key={i} className="list-item">
              <div className="list-bullet" style={{ background: "#c8922a" }} />
              <div>
                <span style={{ fontWeight: 600, color: "#ddd5b8" }}>{item.label}: </span>
                <span style={{ color: "#c8922a", fontWeight: 600 }}>{item.rec}</span>
                <span style={{ color: "#b5ab90" }}> — {item.reason}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-title">Key Faction Interactions</div>
        <div className="text-block" style={{ lineHeight: 1.8 }}>
          <p style={{ marginBottom: 12 }}>Some faction pairings create natural tensions or synergies worth knowing before you sit down. Understanding these helps you both play your faction better and anticipate threats before they materialize.</p>
          <p style={{ marginBottom: 12 }}><strong style={{ color: "#5baa5b" }}>Woodland Alliance</strong> is naturally the most disruptive faction to <strong style={{ color: "#e8a838" }}>Marquise</strong> — Sympathy spreads through Marquise territory generating cards while forcing expensive removals, and Revolts directly target their infrastructure. Conversely, Marquise's sprawling presence gives Alliance constant opportunities to generate Supporters, making them almost symbiotically opposed in every game.</p>
          <p style={{ marginBottom: 12 }}><strong style={{ color: "#5b8dd9" }}>Eyrie</strong> and <strong style={{ color: "#5baa5b" }}>Alliance</strong> are natural mid-game rivals — both need territory and both score compounding VP. The table will often face a choice about which to suppress; allowing both to run freely simultaneously is usually a loss condition for everyone else.</p>
          <p style={{ marginBottom: 12 }}><strong style={{ color: "#9b7fd4" }}>Vagabond</strong> benefits enormously from high-conflict tables where Marquise and Eyrie are draining each other. While large factions clash, Vagabond quietly quests, aids, and scores. Low-conflict tables where everyone spreads unmolested are paradoxically bad for Vagabond because opponents also ignore the Vagabond.</p>
          <p style={{ marginBottom: 12 }}><strong style={{ color: "#4ab5c4" }}>Riverfolk</strong> benefits from any faction that needs cards desperately — specifically <strong style={{ color: "#5b8dd9" }}>Eyrie</strong> (Decree fuel), <strong style={{ color: "#c4a24a" }}>Lizard Cult</strong> (suit-specific needs), and any faction under aggressive pressure. Understanding which factions want to buy what is central to pricing strategy every turn.</p>
          <p><strong style={{ color: "#c45050" }}>Lord of the Hundreds</strong> and <strong style={{ color: "#80a878" }}>Keepers in Iron</strong> are both Marauder factions designed to work together at lower player counts. Together they apply military pressure and board disruption that makes the more engine-dependent factions' slower compounding strategies very hard to execute simultaneously.</p>
        </div>
      </div>
    </div>
  );
}

export default function RootGuide() {
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [showCompare, setShowCompare] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const faction = factions.find(f => f.id === selectedId);

  const handleSelect = (id) => {
    setSelectedId(id);
    setShowCompare(false);
    setActiveTab("overview");
  };

  return (
    <>
      <style>{style}</style>
      <div className="app">
        <nav className={"sidebar" + (sidebarOpen ? "" : " collapsed")}>
          <div className="sidebar-header">
            {sidebarOpen && (
              <div>
                <div className="sidebar-title">Root</div>
                <div className="sidebar-subtitle">Faction Strategy Guide</div>
              </div>
            )}
            <button className="sidebar-toggle" onClick={() => setSidebarOpen(o => !o)} title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}>
              {sidebarOpen ? "←" : "→"}
            </button>
          </div>
          <div className="sidebar-content">

          <div style={{ padding: "8px 10px", borderBottom: "1px solid var(--card-border)" }}>
            <button
              className={"faction-btn" + (showCompare ? " active" : "")}
              onClick={() => { setShowCompare(true); setSelectedId(null); }}
              style={{ borderRadius: 4, padding: "8px 12px" }}
            >
              {showCompare && <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: "#c8922a", borderRadius: "0 2px 2px 0" }} />}
              <span style={{ fontSize: 14 }}>⚖</span>
              <div className="faction-btn-name">
                Compare Factions
                <span className="faction-btn-sub">All factions side by side</span>
              </div>
            </button>
          </div>

          {EXPANSIONS.map(exp => (
            <div key={exp} className="expansion-group">
              <div className="expansion-label">{exp}</div>
              {factions.filter(f => f.expansion === exp).map(f => (
                <button
                  key={f.id}
                  className={"faction-btn" + (selectedId === f.id ? " active" : "")}
                  onClick={() => handleSelect(f.id)}
                >
                  {selectedId === f.id && (
                    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: f.color, borderRadius: "0 2px 2px 0" }} />
                  )}
                  <span style={{ fontSize: 16, lineHeight: 1, flexShrink: 0 }}>{f.icon}</span>
                  <div className="faction-btn-name">
                    {f.name}
                    <span className="faction-btn-sub">{f.subtitle}</span>
                  </div>
                </button>
              ))}
            </div>
          ))}
          </div>{/* end sidebar-content */}
        </nav>

        <main className="main">
          {showCompare ? (
            <CompareView onSelectFaction={handleSelect} />
          ) : !faction ? (
            <div className="welcome">
              <div className="welcome-title">⚔ Root Strategy Guide</div>
              <div className="welcome-sub">Select a faction from the sidebar, or open Compare Factions to see all 10 side by side.</div>
            </div>
          ) : (
            <div>
              <div className="faction-header">
                <div className="faction-eyebrow">{faction.expansion}</div>
                <div className="faction-name-row">
                  <span className="faction-icon">{faction.icon}</span>
                  <span className="faction-name" style={{ color: faction.color }}>{faction.name}</span>
                </div>
                <div className="faction-subtitle">{faction.subtitle}</div>
                <div className="faction-tagline">{faction.tagline}</div>
                <div className="meta-row">
                  <div className="meta-item">
                    <span className="meta-label">Archetype</span>
                    <span className="meta-value">{faction.archetype}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Difficulty</span>
                    <Dots value={faction.difficulty} max={4} color={faction.color} />
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Reach</span>
                    <Dots value={faction.reach} max={5} color={faction.color} />
                  </div>
                </div>
              </div>

              <div className="tabs">
                {[["overview", "Overview & Mechanics"], ["strategy", "Strategy"], ["counters", "How to Counter"]].map(([id, label]) => (
                  <button key={id} className={"tab-btn" + (activeTab === id ? " active" : "")} onClick={() => setActiveTab(id)}>{label}</button>
                ))}
              </div>

              {activeTab === "overview" && (
                <div>
                  <div className="section">
                    <div className="section-title">Scoring Mechanism</div>
                    <div className="text-block">{faction.scoring}</div>
                  </div>
                  <div className="section">
                    <div className="section-title">Key Mechanics</div>
                    <MechanicsList items={faction.mechanics} color={faction.color} />
                  </div>
                  <div className="section">
                    <div className="section-title">Turn Structure</div>
                    <div className="text-block">{faction.turnStructure}</div>
                  </div>
                  <div className="note-box">
                    <strong>Table Note</strong>
                    {faction.note}
                  </div>
                </div>
              )}

              {activeTab === "strategy" && (
                <div className="section">
                  <div className="section-title">Strategic Principles</div>
                  <BulletList items={faction.strategy} color={faction.color} />
                </div>
              )}

              {activeTab === "counters" && (
                <div className="section">
                  <div className="section-title">How to Counter {faction.name}</div>
                  <BulletList items={faction.counters} color={faction.color} />
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
