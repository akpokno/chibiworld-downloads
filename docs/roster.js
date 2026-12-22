const roster = [
 {
  "id": "knight",
  "basic": "Sword Strike",
  "kits": {
   "starter": [
    {
     "name": "Shieldfall",
     "level": 1,
     "shape": "area",
     "power": 30,
     "cd": 4,
     "cost": 16,
     "hits": 1,
     "desc": "Launch a shield and stun on impact."
    },
    {
     "name": "Royal Cleave",
     "level": 3,
     "shape": "cone",
     "power": 35,
     "cd": 3,
     "cost": 18,
     "hits": 1,
     "desc": "Sweep across the front line."
    },
    {
     "name": "Ground Slam",
     "level": 6,
     "shape": "area",
     "power": 45,
     "cd": 10,
     "cost": 30,
     "hits": 1,
     "desc": "Slow enemies around the landing."
    },
    {
     "name": "Blade Rift",
     "level": 10,
     "shape": "line",
     "power": 35,
     "cd": 8,
     "cost": 24,
     "hits": 1,
     "desc": "Pierce a narrow lane."
    }
   ],
   "guardian": [
    {
     "name": "Anchor Oath",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 36,
     "cost": 12,
     "hits": 1,
     "desc": "Brace for defence at the cost of speed."
    },
    {
     "name": "Bastion Heel",
     "level": 20,
     "shape": "ring",
     "power": 35,
     "cd": 9,
     "cost": 20,
     "hits": 1,
     "desc": "Stomp and stun nearby enemies."
    },
    {
     "name": "Gatebreaker",
     "level": 20,
     "shape": "line",
     "power": 44,
     "cd": 7,
     "cost": 18,
     "hits": 1,
     "desc": "Drive a shockwave straight ahead."
    },
    {
     "name": "Bellfounder",
     "level": 20,
     "shape": "cone",
     "power": 62,
     "cd": 10,
     "cost": 22,
     "hits": 1,
     "desc": "Deliver a heavy frontal blow."
    },
    {
     "name": "Crest Flight",
     "level": 20,
     "shape": "area",
     "power": 38,
     "cd": 12,
     "cost": 25,
     "hits": 1,
     "desc": "Hurl a shield into an enemy group."
    },
    {
     "name": "Citadel Ring",
     "level": 20,
     "shape": "ring",
     "power": 68,
     "cd": 18,
     "cost": 30,
     "hits": 1,
     "desc": "Shatter the ground around you."
    },
    {
     "name": "Foundry Guard",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Bellfounder."
    },
    {
     "name": "Foundry Weight",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Bellfounder."
    },
    {
     "name": "Bellquake",
     "level": 50,
     "shape": "ring",
     "power": 94,
     "cd": 30,
     "cost": 38,
     "hits": 1,
     "desc": "Release a seismic pulse."
    }
   ],
   "blademaster": [
    {
     "name": "Dawnsteel",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 36,
     "cost": 12,
     "hits": 1,
     "desc": "Empower your blade."
    },
    {
     "name": "Reckless Tempo",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 34,
     "cost": 14,
     "hits": 1,
     "desc": "Gain speed and take more damage."
    },
    {
     "name": "Comet Rush",
     "level": 20,
     "shape": "area",
     "power": 38,
     "cd": 8,
     "cost": 20,
     "hits": 1,
     "desc": "Rush in and stun the main target."
    },
    {
     "name": "Crescent Mill",
     "level": 20,
     "shape": "ring",
     "power": 52,
     "cd": 7,
     "cost": 22,
     "hits": 1,
     "desc": "Spin through nearby enemies."
    },
    {
     "name": "Ribbon Trio",
     "level": 20,
     "shape": "cone",
     "power": 19,
     "cd": 6,
     "cost": 18,
     "hits": 3,
     "desc": "Cut three times in front of you."
    },
    {
     "name": "Daybreak Cleave",
     "level": 20,
     "shape": "cone",
     "power": 78,
     "cd": 16,
     "cost": 28,
     "hits": 1,
     "desc": "Unleash one wide, heavy slash."
    },
    {
     "name": "Crescent Shelter",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Crescent Mill."
    },
    {
     "name": "Keen Crescent",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Crescent Mill."
    },
    {
     "name": "Bellquake",
     "level": 50,
     "shape": "ring",
     "power": 94,
     "cd": 30,
     "cost": 38,
     "hits": 1,
     "desc": "Release a seismic pulse."
    }
   ]
  }
 },
 {
  "id": "barbarian",
  "basic": "Axe Swing",
  "kits": {
   "starter": [
    {
     "name": "Ember Hew",
     "level": 1,
     "shape": "single",
     "power": 38,
     "cd": 4,
     "cost": 10,
     "hits": 1,
     "desc": "Strike with the axe edge."
    },
    {
     "name": "Boar Sweep",
     "level": 3,
     "shape": "cone",
     "power": 32,
     "cd": 6,
     "cost": 14,
     "hits": 1,
     "desc": "Sweep several enemies."
    },
    {
     "name": "Stonewake",
     "level": 6,
     "shape": "line",
     "power": 40,
     "cd": 8,
     "cost": 20,
     "hits": 1,
     "desc": "Split the earth and slow enemies."
    },
    {
     "name": "Earth Shatter",
     "level": 10,
     "shape": "ring",
     "power": 55,
     "cd": 10,
     "cost": 30,
     "hits": 1,
     "desc": "Slam the axe into the ground."
    }
   ],
   "berserker": [
    {
     "name": "Cinder Pulse",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 24,
     "cost": 12,
     "hits": 1,
     "desc": "Trade Rage for attack and penetration."
    },
    {
     "name": "Rally Drum",
     "level": 20,
     "shape": "party",
     "power": 0,
     "cd": 42,
     "cost": 18,
     "hits": 1,
     "desc": "Raise the party's battle tempo."
    },
    {
     "name": "Ragged Edge",
     "level": 20,
     "shape": "cone",
     "power": 44,
     "cd": 7,
     "cost": 14,
     "hits": 1,
     "desc": "Open bleeding wounds."
    },
    {
     "name": "Forge Roar",
     "level": 20,
     "shape": "cone",
     "power": 38,
     "cd": 10,
     "cost": 20,
     "hits": 1,
     "desc": "Stagger enemies with a roar."
    },
    {
     "name": "Iron Gouge",
     "level": 20,
     "shape": "single",
     "power": 48,
     "cd": 8,
     "cost": 16,
     "hits": 1,
     "desc": "Tear down the target's defence."
    },
    {
     "name": "Quarry Leap",
     "level": 20,
     "shape": "area",
     "power": 50,
     "cd": 9,
     "cost": 20,
     "hits": 1,
     "desc": "Leap at a group and crush the ground."
    },
    {
     "name": "Earthen Hush",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Forge Roar."
    },
    {
     "name": "Furnace Echo",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Forge Roar."
    },
    {
     "name": "Breaker Spiral",
     "level": 50,
     "shape": "line",
     "power": 35,
     "cd": 30,
     "cost": 38,
     "hits": 3,
     "desc": "Carve a spinning path with three impacts."
    }
   ],
   "earthshaker": [
    {
     "name": "Cobble Knock",
     "level": 20,
     "shape": "single",
     "power": 38,
     "cd": 6,
     "cost": 10,
     "hits": 1,
     "desc": "Interrupt a vulnerable foe."
    },
    {
     "name": "Slate Wake",
     "level": 20,
     "shape": "line",
     "power": 41,
     "cd": 8,
     "cost": 14,
     "hits": 1,
     "desc": "Slow a line of enemies."
    },
    {
     "name": "Basin Break",
     "level": 20,
     "shape": "area",
     "power": 26,
     "cd": 9,
     "cost": 18,
     "hits": 2,
     "desc": "Strike the crater twice."
    },
    {
     "name": "Mountain Call",
     "level": 20,
     "shape": "ring",
     "power": 27,
     "cd": 12,
     "cost": 20,
     "hits": 1,
     "desc": "Draw enemy attention."
    },
    {
     "name": "Granite Spine",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 30,
     "cost": 14,
     "hits": 1,
     "desc": "Brace behind a stone mantle."
    },
    {
     "name": "Shelter Cairn",
     "level": 20,
     "shape": "party",
     "power": 0,
     "cd": 22,
     "cost": 20,
     "hits": 1,
     "desc": "Protect nearby allies."
    },
    {
     "name": "Ridge Ward",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Mountain Call."
    },
    {
     "name": "Deep Fault",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Mountain Call."
    },
    {
     "name": "Atlas Fall",
     "level": 50,
     "shape": "ring",
     "power": 98,
     "cd": 32,
     "cost": 40,
     "hits": 1,
     "desc": "Bring the mountain down."
    }
   ]
  }
 },
 {
  "id": "ranger",
  "basic": "Arrow",
  "kits": {
   "starter": [
    {
     "name": "Glass Pin",
     "level": 1,
     "shape": "single",
     "power": 30,
     "cd": 4,
     "cost": 12,
     "hits": 1,
     "desc": "Fire a precise arrow."
    },
    {
     "name": "Briar Fan",
     "level": 3,
     "shape": "cone",
     "power": 28,
     "cd": 5,
     "cost": 16,
     "hits": 1,
     "desc": "Loose a fan of arrows."
    },
    {
     "name": "Tangle Shot",
     "level": 6,
     "shape": "area",
     "power": 30,
     "cd": 7,
     "cost": 18,
     "hits": 1,
     "desc": "Slow enemies around your arrow."
    },
    {
     "name": "Arrow Rain",
     "level": 10,
     "shape": "area",
     "power": 36,
     "cd": 10,
     "cost": 26,
     "hits": 1,
     "desc": "Rain arrows over a clearing."
    }
   ],
   "sharpshooter": [
    {
     "name": "Kite Step",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 26,
     "cost": 10,
     "hits": 1,
     "desc": "Move faster without changing shot speed."
    },
    {
     "name": "Reed Rhythm",
     "level": 20,
     "shape": "single",
     "power": 17,
     "cd": 6,
     "cost": 16,
     "hits": 3,
     "desc": "Fire three arrows at one enemy."
    },
    {
     "name": "Orchard Rain",
     "level": 20,
     "shape": "area",
     "power": 36,
     "cd": 9,
     "cost": 20,
     "hits": 1,
     "desc": "Distribute shots among nearby targets."
    },
    {
     "name": "Emberpod",
     "level": 20,
     "shape": "area",
     "power": 54,
     "cd": 10,
     "cost": 24,
     "hits": 1,
     "desc": "Explode a fire arrow."
    },
    {
     "name": "Nettleburst",
     "level": 20,
     "shape": "area",
     "power": 31,
     "cd": 12,
     "cost": 23,
     "hits": 1,
     "desc": "Poison a group on impact."
    },
    {
     "name": "Glimmersting",
     "level": 20,
     "shape": "single",
     "power": 66,
     "cd": 16,
     "cost": 24,
     "hits": 1,
     "desc": "Send a bright tipped arrow from a steady stance."
    },
    {
     "name": "Ash Mantle",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Emberpod."
    },
    {
     "name": "Hot Core",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Emberpod."
    },
    {
     "name": "Windrail",
     "level": 50,
     "shape": "line",
     "power": 91,
     "cd": 30,
     "cost": 38,
     "hits": 1,
     "desc": "Pierce an entire lane."
    }
   ],
   "hunter": [
    {
     "name": "Bramble Fan",
     "level": 20,
     "shape": "cone",
     "power": 34,
     "cd": 6,
     "cost": 16,
     "hits": 1,
     "desc": "Fire a spread of thorns."
    },
    {
     "name": "Loop Snare",
     "level": 20,
     "shape": "single",
     "power": 30,
     "cd": 9,
     "cost": 14,
     "hits": 1,
     "desc": "Pin the prey with a binding loop."
    },
    {
     "name": "Rain Garden",
     "level": 20,
     "shape": "area",
     "power": 16,
     "cd": 10,
     "cost": 22,
     "hits": 3,
     "desc": "Slow foes in a three-wave shower."
    },
    {
     "name": "Trail Pop",
     "level": 20,
     "shape": "area",
     "power": 52,
     "cd": 8,
     "cost": 18,
     "hits": 1,
     "desc": "Burst a cone of pine seeds."
    },
    {
     "name": "Pathfinder",
     "level": 20,
     "shape": "party",
     "power": 0,
     "cd": 30,
     "cost": 14,
     "hits": 1,
     "desc": "Quicken allied movement."
    },
    {
     "name": "Fieldcraft",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 22,
     "cost": 10,
     "hits": 1,
     "desc": "Focus your next hunting attacks."
    },
    {
     "name": "Briar Cover",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Rain Garden."
    },
    {
     "name": "Deep Roots",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Rain Garden."
    },
    {
     "name": "Thorn Eclipse",
     "level": 50,
     "shape": "area",
     "power": 76,
     "cd": 32,
     "cost": 38,
     "hits": 1,
     "desc": "Bind enemies in a thorn grove."
    }
   ]
  }
 },
 {
  "id": "rogue",
  "basic": "Dagger",
  "kits": {
   "starter": [
    {
     "name": "Side Stitch",
     "level": 1,
     "shape": "single",
     "power": 32,
     "cd": 4,
     "cost": 12,
     "hits": 1,
     "desc": "Stab at close range."
    },
    {
     "name": "Night Step",
     "level": 3,
     "shape": "single",
     "power": 38,
     "cd": 6,
     "cost": 16,
     "hits": 1,
     "desc": "Close the gap on one target."
    },
    {
     "name": "Scissor Moon",
     "level": 6,
     "shape": "cone",
     "power": 17,
     "cd": 5,
     "cost": 16,
     "hits": 2,
     "desc": "Cut across the front twice."
    },
    {
     "name": "Poison Cloud",
     "level": 10,
     "shape": "area",
     "power": 32,
     "cd": 10,
     "cost": 25,
     "hits": 1,
     "desc": "Release toxic mist."
    }
   ],
   "assassin": [
    {
     "name": "Hushveil",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 25,
     "cost": 14,
     "hits": 1,
     "desc": "Hide and prepare a manual opener."
    },
    {
     "name": "Blindside Bloom",
     "level": 20,
     "shape": "single",
     "power": 49,
     "cd": 7,
     "cost": 16,
     "hits": 1,
     "desc": "Strike from behind or from cover."
    },
    {
     "name": "Lantern Slip",
     "level": 20,
     "shape": "single",
     "power": 41,
     "cd": 7,
     "cost": 18,
     "hits": 1,
     "desc": "Close in with a sudden hit."
    },
    {
     "name": "Bitter Mist",
     "level": 20,
     "shape": "area",
     "power": 34,
     "cd": 10,
     "cost": 22,
     "hits": 1,
     "desc": "Spread poison across a group."
    },
    {
     "name": "Thornwheel",
     "level": 20,
     "shape": "line",
     "power": 16,
     "cd": 10,
     "cost": 24,
     "hits": 3,
     "desc": "Spin through the enemy line three times."
    },
    {
     "name": "Nightneedle",
     "level": 20,
     "shape": "single",
     "power": 63,
     "cd": 15,
     "cost": 20,
     "hits": 1,
     "desc": "Strike one foe with a poisoned needle."
    },
    {
     "name": "Watchful Back",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Blindside Bloom."
    },
    {
     "name": "Deep Bloom",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Blindside Bloom."
    },
    {
     "name": "Starpin Cluster",
     "level": 50,
     "shape": "area",
     "power": 90,
     "cd": 30,
     "cost": 36,
     "hits": 1,
     "desc": "Burst a cluster of distant stars."
    }
   ],
   "venomblade": [
    {
     "name": "Thorn Nick",
     "level": 20,
     "shape": "single",
     "power": 29,
     "cd": 4,
     "cost": 10,
     "hits": 1,
     "desc": "Apply venom with a hooked blade."
    },
    {
     "name": "Moss Flask",
     "level": 20,
     "shape": "area",
     "power": 28,
     "cd": 9,
     "cost": 18,
     "hits": 1,
     "desc": "Shatter a flask of toxin."
    },
    {
     "name": "Ivy Relay",
     "level": 20,
     "shape": "chain",
     "power": 34,
     "cd": 8,
     "cost": 16,
     "hits": 1,
     "desc": "Carry venom to nearby enemies."
    },
    {
     "name": "Vial Break",
     "level": 20,
     "shape": "single",
     "power": 50,
     "cd": 8,
     "cost": 18,
     "hits": 1,
     "desc": "Detonate venom on the target."
    },
    {
     "name": "Resin Coat",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 28,
     "cost": 12,
     "hits": 1,
     "desc": "Coat the blade for extra power."
    },
    {
     "name": "Antidote Bloom",
     "level": 20,
     "shape": "ally",
     "power": 0,
     "cd": 14,
     "cost": 18,
     "hits": 1,
     "desc": "Restore health to an ally."
    },
    {
     "name": "Glass Skin",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Vial Break."
    },
    {
     "name": "Bitter Core",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Vial Break."
    },
    {
     "name": "Nightshade Bloom",
     "level": 50,
     "shape": "ring",
     "power": 72,
     "cd": 28,
     "cost": 34,
     "hits": 1,
     "desc": "Envelop nearby targets in venom."
    }
   ]
  }
 },
 {
  "id": "mage",
  "basic": "Arc Bolt",
  "kits": {
   "starter": [
    {
     "name": "Ink Star",
     "level": 1,
     "shape": "single",
     "power": 33,
     "cd": 4,
     "cost": 12,
     "hits": 1,
     "desc": "Fire a star of ink."
    },
    {
     "name": "Frost Basin",
     "level": 3,
     "shape": "area",
     "power": 26,
     "cd": 6,
     "cost": 17,
     "hits": 1,
     "desc": "Chill enemies near the target."
    },
    {
     "name": "Branch Spark",
     "level": 6,
     "shape": "chain",
     "power": 32,
     "cd": 8,
     "cost": 20,
     "hits": 1,
     "desc": "Jump between enemies."
    },
    {
     "name": "Ground Surge",
     "level": 10,
     "shape": "area",
     "power": 50,
     "cd": 10,
     "cost": 30,
     "hits": 1,
     "desc": "Raise a wave beneath foes."
    }
   ],
   "chaos": [
    {
     "name": "Prism Thrust",
     "level": 20,
     "shape": "cone",
     "power": 48,
     "cd": 6,
     "cost": 17,
     "hits": 1,
     "desc": "Pierce armour with a magic blade."
    },
    {
     "name": "Glass Orbit",
     "level": 20,
     "shape": "ring",
     "power": 45,
     "cd": 8,
     "cost": 18,
     "hits": 1,
     "desc": "Whirl shards around you."
    },
    {
     "name": "Unweave",
     "level": 20,
     "shape": "area",
     "power": 32,
     "cd": 10,
     "cost": 22,
     "hits": 1,
     "desc": "Strip removable magical buffs."
    },
    {
     "name": "Siphon Edge",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 24,
     "cost": 10,
     "hits": 1,
     "desc": "Drain health on successful strikes."
    },
    {
     "name": "Obsidian Mantle",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 32,
     "cost": 14,
     "hits": 1,
     "desc": "Reflect part of incoming damage."
    },
    {
     "name": "Quiet Veil",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 36,
     "cost": 12,
     "hits": 1,
     "desc": "Reduce the threat of normal attacks."
    },
    {
     "name": "Prism Guard",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Prism Thrust."
    },
    {
     "name": "Prism Focus",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Prism Thrust."
    },
    {
     "name": "Rift Anvil",
     "level": 50,
     "shape": "area",
     "power": 98,
     "cd": 30,
     "cost": 38,
     "hits": 1,
     "desc": "Break a rift around your foe."
    }
   ],
   "elementalist": [
    {
     "name": "Cinder Dart",
     "level": 20,
     "shape": "area",
     "power": 34,
     "cd": 4,
     "cost": 12,
     "hits": 1,
     "desc": "Fire an explosive spark."
    },
    {
     "name": "Lantern Sprite",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 22,
     "cost": 18,
     "hits": 1,
     "desc": "Temporarily boost your attack. The summoned spirit is still in development."
    },
    {
     "name": "Frost Wake",
     "level": 20,
     "shape": "area",
     "power": 40,
     "cd": 7,
     "cost": 18,
     "hits": 1,
     "desc": "Slow enemies with a frost wave."
    },
    {
     "name": "Kiln Ring",
     "level": 20,
     "shape": "ring",
     "power": 43,
     "cd": 8,
     "cost": 22,
     "hits": 1,
     "desc": "Release a circle of fire."
    },
    {
     "name": "Tidal Shell",
     "level": 20,
     "shape": "self",
     "power": 0,
     "cd": 32,
     "cost": 12,
     "hits": 1,
     "desc": "Protect yourself using Mana."
    },
    {
     "name": "Stormheart",
     "level": 20,
     "shape": "area",
     "power": 76,
     "cd": 15,
     "cost": 34,
     "hits": 1,
     "desc": "Launch a heavy storm orb."
    },
    {
     "name": "Cinder Guard",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Cinder Dart."
    },
    {
     "name": "Cinder Focus",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Cinder Dart."
    },
    {
     "name": "Sky Fracture",
     "level": 50,
     "shape": "area",
     "power": 93,
     "cd": 32,
     "cost": 40,
     "hits": 1,
     "desc": "Break the sky above a group."
    }
   ]
  }
 },
 {
  "id": "cleric",
  "basic": "Light Bolt",
  "kits": {
   "starter": [
    {
     "name": "Dawn Seed",
     "level": 1,
     "shape": "single",
     "power": 29,
     "cd": 4,
     "cost": 10,
     "hits": 1,
     "desc": "Fire a seed of light."
    },
    {
     "name": "Mendwing",
     "level": 3,
     "shape": "ally",
     "power": 0,
     "cd": 7,
     "cost": 16,
     "hits": 1,
     "desc": "Heal yourself or an ally."
    },
    {
     "name": "Vesper Wheel",
     "level": 6,
     "shape": "ring",
     "power": 33,
     "cd": 8,
     "cost": 18,
     "hits": 1,
     "desc": "Sweep nearby foes with light."
    },
    {
     "name": "Holy Nova",
     "level": 10,
     "shape": "area",
     "power": 35,
     "cd": 10,
     "cost": 24,
     "hits": 1,
     "desc": "Burst a golden nova."
    }
   ],
   "priest": [
    {
     "name": "Spark Note",
     "level": 20,
     "shape": "area",
     "power": 32,
     "cd": 4,
     "cost": 10,
     "hits": 1,
     "desc": "Send a bolt of light."
    },
    {
     "name": "Silver Relay",
     "level": 20,
     "shape": "chain",
     "power": 39,
     "cd": 7,
     "cost": 16,
     "hits": 1,
     "desc": "Chain lightning through enemies."
    },
    {
     "name": "Choirbolt",
     "level": 20,
     "shape": "area",
     "power": 43,
     "cd": 10,
     "cost": 20,
     "hits": 1,
     "desc": "Call lightning and stun enemies."
    },
    {
     "name": "Dewfall",
     "level": 20,
     "shape": "ally",
     "power": 0,
     "cd": 6,
     "cost": 16,
     "hits": 1,
     "desc": "Heal a friendly target."
    },
    {
     "name": "Wind Canticle",
     "level": 20,
     "shape": "ally",
     "power": 0,
     "cd": 30,
     "cost": 13,
     "hits": 1,
     "desc": "Quicken a friendly target."
    },
    {
     "name": "Valour Verse",
     "level": 20,
     "shape": "ally",
     "power": 0,
     "cd": 30,
     "cost": 13,
     "hits": 1,
     "desc": "Grant an ally attack power."
    },
    {
     "name": "Choir Guard",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Choirbolt."
    },
    {
     "name": "Choir Focus",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Choirbolt."
    },
    {
     "name": "Haven Chorus",
     "level": 50,
     "shape": "party",
     "power": 0,
     "cd": 36,
     "cost": 32,
     "hits": 1,
     "desc": "Bless nearby allies with protection."
    }
   ],
   "judicator": [
    {
     "name": "Sun Seal",
     "level": 20,
     "shape": "area",
     "power": 33,
     "cd": 5,
     "cost": 12,
     "hits": 1,
     "desc": "Hurl a slowing seal."
    },
    {
     "name": "Ember Procession",
     "level": 20,
     "shape": "cone",
     "power": 38,
     "cd": 7,
     "cost": 18,
     "hits": 1,
     "desc": "Scorch the front line."
    },
    {
     "name": "Noon Chime",
     "level": 20,
     "shape": "area",
     "power": 55,
     "cd": 12,
     "cost": 25,
     "hits": 1,
     "desc": "Ignite a wide area."
    },
    {
     "name": "Ivory Choir",
     "level": 20,
     "shape": "party",
     "power": 0,
     "cd": 32,
     "cost": 15,
     "hits": 1,
     "desc": "Protect your group."
    },
    {
     "name": "Mirror Hymn",
     "level": 20,
     "shape": "party",
     "power": 0,
     "cd": 32,
     "cost": 15,
     "hits": 1,
     "desc": "Reflect incoming physical damage."
    },
    {
     "name": "Bright Accord",
     "level": 20,
     "shape": "party",
     "power": 0,
     "cd": 32,
     "cost": 15,
     "hits": 1,
     "desc": "Raise critical hit chance."
    },
    {
     "name": "Ember Guard",
     "level": 30,
     "shape": "passive",
     "desc": "Reduce incoming damage from Ember Procession."
    },
    {
     "name": "Ember Focus",
     "level": 40,
     "shape": "passive",
     "desc": "Increase the damage you deal with Ember Procession."
    },
    {
     "name": "Daystar Verdict",
     "level": 50,
     "shape": "area",
     "power": 96,
     "cd": 32,
     "cost": 38,
     "hits": 1,
     "desc": "Drop a star on the target."
    }
   ]
  }
 }
];
