/**
 * Gravity Games - Unique Per-Game Editorial Content
 * gravitygamez.fun
 * Single source of truth consumed by hub-builder.js (SSR / pre-rendering)
 * and play.js (client enhancement).
 *
 * Every game entry contains completely original editorial copy tailored to
 * that title's actual mechanics, controls, hazards, modes, and strategies.
 */

const GAME_EDITORIAL_CONTENT = {
  "dont-trust-the-floor": {
    intro: "Don't Trust The Floor is a minimalist pixel-art rage platformer built to outsmart players who rely on instinct. Across 50 compact trial chambers, solid-looking ground routinely drops out from under your boots, invisible ceiling spikes punish overeager jumps, and safe corridors invert gravity right when you expect an easy walk to the door. Its sharp retro visual clarity makes every prank feel funny rather than unfair, turning simple left-right-jump platforming into an absorbing duel against clever level designers.",
    objective: [
      "Your goal in each of the 50 handcrafted rooms is straightforward: reach the glowing exit door without getting skewered, dropped into the abyss, or slammed into an inverted ceiling. Progression is purely chamber-by-chamber, introducing fresh deception archetypes as you advance. Early stages teach skeptical movement around vanishing bridges and bogus checkpoints, while mid- and late-game chambers stack crumbling ledges, fake collectible lures, shifting walls, and sudden gravity flips inside the same jump sequence.",
      "There is no lives cap or artificial energy timer holding you back. Every fatal mistake resets the current trial room instantaneously with R on desktop or the quick-restart control on mobile, letting you treat deaths as scouting data. Memorizing which floor seams betray you, which safe zones actually trigger hidden darts, and where mid-air adjustments keep you alive is the entire scoring satisfaction—speedrunners often replay cleared gauntlets aiming for lower death counts and cleaner one-shot clears."
    ],
    tips: [
      "Nudge the front edge of any unfamiliar platform with a quick tap and step back immediately; most fake floors betray themselves before your full weight crosses the trigger tile.",
      "Question generous placements such as lone safe pillars, centered arches, or straight sprints to the exit—traps frequently sit directly on the shortest natural line.",
      "Keep your thumb or finger ready on the jump key during inverted gravity transitions so you can cushion your ceiling landing and dodge upward-facing hazards.",
      "Use R for zero-delay restarts after uncovering a late-room gag while the exact jump rhythm and safe tile distance are still fresh in your muscle memory."
    ],
    faqs: [
      {
        q: "How many trial chambers are included in Don't Trust The Floor?",
        a: "The full campaign spans 50 handcrafted pixel-art chambers, scaling from single vanishing-tile jokes to multi-trap rooms that combine gravity flips with hidden spikes."
      },
      {
        q: "Are traps random or deterministic on every retry?",
        a: "Every trap is deterministic and fires at the exact same trigger coordinate. Once you spot a floor collapse or spike volley, you can dodge it reliably on subsequent attempts."
      },
      {
        q: "Can I play Don't Trust The Floor on a phone or Chromebook?",
        a: "Yes. Touch devices get an on-screen D-pad and jump button, while desktop and Chromebook players use A/D or Arrow keys with W, Up, or Spacebar."
      }
    ]
  },

  "neon-wave-legends": {
    intro: "Neon Wave Legends strips high-speed arcade dodging down to a razor-sharp diagonal flight line inside a glowing cyberpunk cavern. Hold a single input to angle sharply upward; release it to plummet cleanly downward. That pure binary steering creates an immediate adrenaline rush because every millimeter of corridor clearance depends on how evenly you feather your holds. With crisp neon contrast, snappy restart tempo, and zero clutter, it turns simple cave-navigation reflexes into a hypnotic rhythm challenge.",
    objective: [
      "Survival distance and clean corridor threading form the core objective. Your craft glides forward at relentless speed through sawtooth ridges, tightening neon tunnels, diagonal zig-zags, and moving laser barriers. There are no weapons, shields, or braking levers—touching any glowing wall edge or blade shatters your run in a shower of sparks and records how far you pushed inside the cavern.",
      "As a run stretches longer, passage spacing narrows and alternating steep slopes demand rapid micro-taps alongside steady smooth climbs. Progression revolves around beating your personal best distance and completing daily corridor streaks, such as clearing 15 neon laser passages in a single unbroken flight. Because pressing R or tapping again drops you straight back into action with zero transition lag, chasing a few extra meters becomes effortlessly addictive."
    ],
    tips: [
      "Look two or three obstacle silhouettes ahead rather than watching the nose of your craft, giving your reflexes early warning before steep switchbacks arrive.",
      "Use tiny, even rhythm taps to glide horizontally along flat narrow tunnels instead of holding too long and ricocheting off the upper rail.",
      "Aim to re-center your wave every time a cavern chamber opens up briefly; entering a tight corridor from the dead center doubles your recovery margin.",
      "Turn on Theater or Fullscreen mode on wider screens so upcoming angled sawtooth ridges appear earlier and diagonal depth stays easier to read."
    ],
    faqs: [
      {
        q: "Does Neon Wave Legends require multiple keys to steer?",
        a: "No. Hold Spacebar, Left Click, or anywhere on your touchscreen to climb diagonally, and release immediately to angle back downward."
      },
      {
        q: "Why does my craft crash immediately inside flat horizontal tunnels?",
        a: "Holding even a fraction of a second too long pushes a 45-degree wave straight into the ceiling. Switch to quick, light micro-taps to maintain a flat hovering line."
      },
      {
        q: "Is there a way to restart quickly after hitting a laser barrier?",
        a: "Yes. Press R on desktop keyboards or tap once on mobile to launch straight back into a fresh cavern attempt without returning to menus."
      }
    ]
  },

  "one-button-hell": {
    intro: "One Button Hell proves how ferocious a platformer can become when you surrender directional steering completely. Your minimalist square runner bolts forward automatically inside tight monochrome gauntlets packed with spinning saws, sudden drop-gaps, crumbling spans, and spike needles. You have exactly one verb: jump. Stripped of braking, turning, or double-jump crutches, every cleared chamber feels like landing a surgical rhythm sequence earned strictly through timing discipline and cool nerves.",
    objective: [
      "The objective is to survive all 50 escalating obstacle chambers by triggering leaps at exact horizontal distances from each hazard. Early levels act as crisp rhythm lessons introducing standard single hops and ledge-edge timing. Mid-campaign rooms tighten gap windows, layer stacked overhead blades that punish jumping too high, and insert collapsible bridges that demand immediate follow-up taps.",
      "There is no point multiplier to distract from raw survival; progress tracks by highest chamber unlocked and how cleanly you chain multi-room completions without slipping. Because horizontal speed never fluctuates, every obstacle distance corresponds to a repeatable visual beat. Hitting R on keyboard or tapping after impact restarts the active chamber instantaneously, turning even punishing late-game stages into fast, learnable muscle-memory loops."
    ],
    tips: [
      "Anchor your gaze on the next incoming saw or ledge edge instead of tracking your square directly—peripheral vision handles takeoff timing better when speed is fixed.",
      "Spot distinct background cracks, floor seams, or shadow marks right before tricky gaps and treat them as visual metronome cues for when to press Jump.",
      "On consecutive collapsing platforms, tap rhythmically on landing rather than panic-pressing early, which frequently clips overhead blades.",
      "Take a brief two-second breath after three rapid deaths in the same spot; rushing instant retries locks in early jump habits that keep hitting the same spike."
    ],
    faqs: [
      {
        q: "How do I slow down or turn around in One Button Hell?",
        a: "You cannot brake or reverse direction. Forward speed is fixed automatically, so every puzzle must be solved strictly through jump timing using Spacebar, Left Click, or a screen tap."
      },
      {
        q: "How many levels does One Button Hell contain?",
        a: "It features 50 escalating skill chambers progressing from clean single-spike warmups to intricate chains of rotating blades and collapsing ledges."
      },
      {
        q: "Is One Button Hell comfortable to play one-handed on mobile?",
        a: "Yes. Because tapping anywhere on the glass triggers a jump with ultra-low latency, it plays smoothly one-handed in portrait or rotated fullscreen mode."
      }
    ]
  },

  "prism-rush": {
    intro: "Prism Rush hurls you down an endless kaleidoscopic 3D hyperspace cylinder rendered smoothly in WebGL. Rather than steering a ship left and right across a flat highway, you spin the entire cylindrical tunnel around yourself to keep clear floor lanes beneath your momentum. Shifting neon color palettes, swooping kinetic pillars, and pulsating tunnel gates turn every second into a dazzling reflex sprint—playable solo for personal-best survival runs or head-to-head in local two-player split-screen.",
    objective: [
      "Your primary objective is simply to stay airborne and aligned with intact tunnel panels for as long as possible while forward velocity steadily climbs. Obstacles arrive in denser procedural patterns the deeper your survival timer ticks: rotating barrier gates, narrowed gaps, low rings that require well-timed hops, and staggered pillars that force continuous radial adjustments without over-spinning past the safe slot.",
      "Solo runs chase maximum survival duration and milestones such as holding steady through a full 60-second accelerating burst. In local 2-player split-screen mode on a single keyboard, both racers face mirrored tunnel pressure simultaneously—Player 1 commands A/D/W while Player 2 uses Left/Right/Up Arrows—turning every close call beside a rotating pillar into an immediate couch showdown."
    ],
    tips: [
      "Keep directional rotation nudges crisp and minimal; wide frantic spins overshoot safe corridors and leave you tumbling straight into the adjacent pillar.",
      "Save your W/Up/Space hop specifically for unavoidable low rings or sudden missing floor slabs rather than bouncing needlessly when a clean rotation clears the lane.",
      "Focus near the vanishing point deep inside the tunnel so shifting palette changes reveal pillar alignment well before obstacles enter striking distance.",
      "For 2-player keyboard duels, agree on who sits slightly left beforehand and launch Theater or Fullscreen mode so both split-screen lanes stay spacious."
    ],
    faqs: [
      {
        q: "Can two people play Prism Rush together on one computer?",
        a: "Yes. Prism Rush supports local 2-player split-screen on a single keyboard: Player 1 uses A, D, and W, while Player 2 uses Left, Right, and Up Arrow."
      },
      {
        q: "How do touch controls work on smartphones and tablets?",
        a: "Mobile and tablet players swipe left or right across the canvas (or tilt supported devices) to rotate the cylindrical track smoothly around incoming pillars."
      },
      {
        q: "What makes Prism Rush speed up during longer runs?",
        a: "As survival seconds climb, tunnel velocity accelerates and obstacle spacing tightens while neon palettes shift rapidly to test peripheral focus."
      }
    ]
  },

  "stealth-ninja": {
    intro: "Stealth Ninja trades noisy button-mashing brawls for crisp top-down cyber-infiltration. Slipping across neon security compounds, you study patrolling armed sentries, avoid rotating searchlight cones, and time clean strikes from the shadows. Every corridor plays like a fast tactical sandbox where moving two beats too early exposes you to deadly gunfire, while chaining a silent dash behind an unsuspecting guard feels effortlessly slick and cinematic.",
    objective: [
      "Each mission challenges you to infiltrate a guarded stronghold, neutralize key security threats, and navigate overlapping vision cones and timed laser grids without getting spotted. Stepping into a sentry's illuminated cone or brushing an active beam draws lethal retaliation immediately. Compound layouts grow tighter across consecutive sectors, overlapping patrol paths so you must weave behind walls and pillars instead of rushing straight down main hallways.",
      "Your assassin relies on three interconnected abilities: W/A/S/D movement for silent positioning, a high-speed Shadow Step Dash (Spacebar or Shift) that phases cleanly across hazardous laser intervals, and two lethal attacks—close-range silent takedowns (Left Click) from behind or the flank, plus ranged shurikens (E or Right Click) to drop distant sentries opening clogged chokepoints. Pressing R resets an alerted room immediately so you can sharpen faster ghost routes."
    ],
    tips: [
      "Pause behind corners for one full patrol cycle before entering a new room so you spot exact blind spots where searchlight cones turn away simultaneously.",
      "Save Shadow Step Dash for high-risk laser crossings or closing the final gap into a sentry's back rather than burning cooldowns across empty hallways.",
      "Reserve ranged shurikens for guards standing along narrow corridors or paired together facing opposite ways where a melee approach would expose your flank.",
      "Plan an escape angle behind a solid pillar after every silent takedown in case a neighboring sentry sweeps across the corridor a second later."
    ],
    faqs: [
      {
        q: "What is the difference between takedowns and shurikens in Stealth Ninja?",
        a: "Left Click performs a close-quarters silent takedown when flanking or approaching guards from behind, while E or Right Click throws ranged shurikens to eliminate distant threats."
      },
      {
        q: "Can I dash straight through laser security beams?",
        a: "Yes. Triggering Shadow Step Dash with Spacebar or Shift lets you burst quickly across timed laser gaps and narrow sightlines before guards lock onto you."
      },
      {
        q: "Are touch controls available for playing on mobile?",
        a: "Yes. Mobile players get a virtual movement joystick paired with dedicated on-screen Dash and Throw buttons."
      }
    ]
  },

  "stickman-bullet-warriors": {
    intro: "Stickman Bullet Warriors fuses smart ricochet geometry puzzles with slapstick 2D ragdoll chaos. Rather than sprinting through corridors firing blindly, you stand steady with a finite magazine and plot surgical bank shots using a live laser trajectory guide. Bouncing one high-caliber bullet off steel girders into a cluster of explosive red barrels—and watching enemy stickman squads cartwheel through flying debris—delivers an unbeatable arcade payoff on every clever angle.",
    objective: [
      "Across 25 handcrafted physics chambers, your objective is to eliminate every fortified stickman enemy using the limited ammunition assigned to that room. Running dry before the final guard drops forces a reset with R (or the restart control), making ammo efficiency the heart of every stage. Direct sightlines are frequently blocked by thick cover walls, angled steel plates, and stacked crates, pushing you to exploit rebounds.",
      "Each chamber layers interactive environmental props that turn creative geometry into chain reactions: shoot red barrels to blast barricaded squads at once, snap overhead ropes to drop heavy iron anvils squarely onto armored targets, and thread multi-wall bank shots down tight zig-zag shafts. Clearing chambers cleanly with surplus bullets rewards sharper mastery as enemy positions become trickier and fewer direct angles remain."
    ],
    tips: [
      "Scan the entire room before firing your first bullet and look for red explosive barrels or hanging anvils first—environmental clears save multiple shots.",
      "Line up ricochets from the enemy back toward your muzzle using the live laser guide; shallow wall grazes carry farther and bounce more predictably than steep angles.",
      "When a stickman stands sheltered directly beneath a crate or iron anvil, target the rope anchor directly above them rather than wasting bullets against thick cover.",
      "Reset quickly with R whenever your opening shot misses by a degree, adjusting your aim line marginally from the exact angle that almost connected."
    ],
    faqs: [
      {
        q: "How many physics puzzle stages are in Stickman Bullet Warriors?",
        a: "The game includes 25 handcrafted chambers combining multi-wall steel ricochets, wooden crates, explosive barrels, and suspended iron anvils."
      },
      {
        q: "Is there a time limit while aiming tricky bank shots?",
        a: "No. Every stage moves at your own thinking pace so you can carefully trace trajectory laser rebounds before releasing your shot."
      },
      {
        q: "How do I aim and fire on touchscreens?",
        a: "Touch and drag anywhere on the stage to position the dotted trajectory laser line, then lift your finger to fire the ricochet round."
      }
    ]
  },

  "vector-flip": {
    intro: "Vector Flip turns gravity inversion into an electric high-speed vector runner built for solo speedrunners and couch-party rivals alike. Instead of jumping conventionally over pits, you snap instantaneously between lower floor tracks and overhead ceilings while blazing past rotating saws, vertical gates, and low slide barriers. Sleek glowing vector contrast keeps every lane sharp even when camera rotations twist the entire corridor sideways or upside down.",
    objective: [
      "The campaign spans 12 handcrafted sci-fi story sectors, supplemented by an escalating endless survival track and local multiplayer races for 1 to 4 players sharing one keyboard. In each sector, your objective is reaching the finish line cleanly while threading rapid flip-and-slide sequences. Dynamic camera tilts reorient corridors mid-run so downward slides suddenly feel vertical, sharpening spatial focus throughout later levels.",
      "Completionists can hunt 7 hidden secret orbs tucked along daring upper-track routes that demand tighter gravity flips than the safe lower path. Endless mode tracks uninterrupted survival distance as obstacle tempo climbs, while local party matches turn every mistimed flip into instant leaderboard drama where falling off the rhythm hands rivals an immediate lead."
    ],
    tips: [
      "Flip slightly ahead of tall vertical pillars rather than waiting until the last frame, giving your runner clean settling time before a follow-up slide barrier arrives.",
      "Use Down Arrow or S (or tap the bottom screen half on mobile) to duck smoothly underneath low beam gates without giving up your current track axis.",
      "Watch camera pivot cues closely at sector transitions—track colors remain consistent even when the horizon tilts sideways or completely upside down.",
      "Scout high alternate ceiling rails carefully during story replays if you are tracking down all 7 hidden secret orbs."
    ],
    faqs: [
      {
        q: "How many game modes does Vector Flip offer?",
        a: "Vector Flip features 12 story sectors with 7 hidden secret orbs, an endless survival distance track, and local competitive multiplayer for 1 to 4 players."
      },
      {
        q: "How do you invert gravity and slide on mobile devices?",
        a: "Tap the top half of your screen to snap gravity between floor and ceiling, and tap the bottom half to slide neatly beneath low barriers."
      },
      {
        q: "Why does the camera tilt sideways in later sectors?",
        a: "Dynamic camera rotations are an intentional sci-fi obstacle mechanic designed to test your directional instincts during high-speed gravity flips."
      }
    ]
  },

  "swingline": {
    intro: "Swingline transforms crisp pendulum physics into a sleek 50-level grapple platformer driven entirely by release timing. Controlling an agile stickman above glowing laser floors and hazard pits, you latch onto overhead anchor nodes to arc smoothly across cavernous gaps. Holding too long steals momentum and pulls you backward; releasing right after the bottom apex catapults you soaring cleanly toward the next anchor in effortless aerial flow.",
    objective: [
      "Your goal across all 50 progressive stages is reaching the far launchpad intact without clipping spike pits or scorching laser barriers. Early levels establish comfortable anchor spacing where one wide arc clears the entire gap cleanly. Deeper stages narrow laser windows, stagger moving obstacles, and introduce tight multi-hook chains where sloppy vertical bounces drop you straight into the floor grid.",
      "Bonus stars dangle along higher-risk upper swing trajectories throughout the campaign. Collecting those stars rewards precision releases and unlocks stylish new stickman suits to customize your runner. Because every level plays in crisp multi-second bursts with immediate R-key restarts, mastering clean flat trajectories turns Swingline into both a breezy coffee-break game and a rewarding 50-level star-hunting marathon."
    ],
    tips: [
      "Release your grapple just past the dead-bottom center of your pendulum arc to convert vertical drop energy into maximum forward horizontal carry.",
      "Latch early onto the next overhead node whenever you finish a steep climb; late catches drop you dangerously close to floor lasers before upward tension kicks in.",
      "Avoid swinging backward past the vertical line under a single anchor—holding too long kills forward momentum and ruins rhythm across narrow laser gates.",
      "Rotate phones into landscape Fullscreen mode so you always spot two upcoming anchor nodes before releasing from your current arc."
    ],
    faqs: [
      {
        q: "How do you unlock new stickman suits in Swingline?",
        a: "Gather bonus stars floating along upper high-risk swing arcs across the 50 stages to unlock new suits and visual styles for your runner."
      },
      {
        q: "What causes my stickman to swing backward instead of flying forward?",
        a: "Holding past the peak upward arc lets gravity pull your pendulum in reverse. Release slightly earlier, just after passing beneath the anchor point."
      },
      {
        q: "Can Swingline be played with just one button or one finger?",
        a: "Yes. Hold Spacebar, Left Click, or your touchscreen to hook the nearest overhead anchor, and release to launch cleanly across the chasm."
      }
    ]
  },

  "terravox-3d-sandbox": {
    intro: "TerraVox 3D Sandbox puts an instant, zero-download WebGL voxel building engine straight inside your browser tab. Dropping you onto sunlit procedural hills dotted with trees and cliff ridges, it gives you complete creative freedom to carve mountain tunnels, raise fortified watchtowers, or sketch floating sky bridges block by block. Lightweight browser rendering makes it equally handy on desktop gaming rigs, laptops, and school Chromebooks with zero bulky launchers.",
    objective: [
      "Rather than locking you inside rigid level timers or forced missions, TerraVox lets you set your own architectural goals across open procedural terrain. Explore rolling valleys, excavate stone and dirt layers to sculpt caverns, and construct custom landmarks using 9 distinct voxel block materials accessible on hotbar keys 1 through 9. Double-tapping Spacebar activates smooth aerial flight so framing tall roofs or sky islands feels effortless.",
      "Whether tackling light personal builds—like crafting a hillside outpost or stone canyon bridge mixing three block types—or experimenting freely with geometric pixel sculptures, progress revolves purely around imagination and spatial layout. Pointer-lock mouse look paired with Left Click mining and Right Click placement mirrors familiar PC sandbox ergonomics while full virtual dual-sticks make handheld building natural on touchscreens."
    ],
    tips: [
      "Double-tap Spacebar into flight mode before starting tall walls or suspended bridges so you can inspect alignment cleanly from above without building temporary scaffolds.",
      "Combine at least three contrasting block types from hotbar keys 1–9—such as structural pillars, recessed walls, and accent trims—to give builds crisp architectural depth.",
      "Carve natural staircases into steep hilltops first when expanding across valleys so ground exploration flows smoothly when you toggle flight back off.",
      "Switch into Fullscreen mode before building large vistas to widen your horizontal sightlines and keep pointer-lock mouse aiming uninterrupted."
    ],
    faqs: [
      {
        q: "How many block materials can I place in TerraVox 3D Sandbox?",
        a: "You can switch instantly between 9 distinct voxel block types using number keys 1 through 9 on desktop or the hotbar on touchscreens."
      },
      {
        q: "How do I fly above my builds to work on roofs and towers?",
        a: "Double-tap Spacebar on desktop to toggle smooth aerial flight mode, allowing you to float freely around tall structures and sky bridges."
      },
      {
        q: "Does TerraVox 3D Sandbox require installing WebGL plugins or launchers?",
        a: "No. It runs natively via standard browser WebGL in Chrome, Safari, Edge, and Chromebooks with dedicated virtual stick controls for phones and tablets."
      }
    ]
  },

  "the-fake-exit": {
    intro: "The Fake Exit is a witty 40-level psychological puzzle-platformer built around one golden rule: never trust the shiny glowing doorway at the end of the hall. Every chamber dresses up classic 2D platforming conventions with mischievous subversions—counterfeit doors that slam shut or drop you onto hidden spikes, background hints that deliberately mislead, and invisible passages hidden behind innocent-looking walls. Outsmarting each room delivers hilarious 'aha' moments solo or with friends watching.",
    objective: [
      "Your goal across all 40 escalating riddle chambers is uncovering and walking through the real exit portal while surviving counterfeit decoys, hidden drop traps, and surprise gravity twists. Unlike chaotic luck-based trap games, every single stage hides a solvable logical clue. Early rooms tease obvious fake doors to flip your expectations; deeper stages demand sequential switch activation, wall-hugging exploration, or reading decoy signposts in reverse.",
      "Deaths reset instantly with R or the mobile restart control, turning experimentation into rapid puzzle solving instead of tedious backtracking. Completing the full 40-room sequence rewards lateral thinking and careful visual observation just as much as sharp jumping timing across tight platforms and spike gaps."
    ],
    tips: [
      "Pause for five seconds when a room first loads and inspect background seams, suspiciously clean wall corners, and signpost arrows before sprinting right.",
      "Brush gently against outer walls and ceiling edges in stages where the visible doorway repeatedly kills you—real portals often sit tucked inside hidden alcoves.",
      "Treat decoy arrows and glowing exit signs as clues to double-check the opposite route rather than taking instructions literally.",
      "When passing the screen with friends, compare theories on fake triggers after every death; fresh eyes often catch the subtle environmental gag immediately."
    ],
    faqs: [
      {
        q: "Are the traps in The Fake Exit random or solvable puzzles?",
        a: "Every single chamber hides a consistent, logical solution. Once you spot the hidden passage, reverse cue, or switch trick, you can beat the level cleanly every time."
      },
      {
        q: "How many levels are included in The Fake Exit?",
        a: "There are 40 distinct puzzle-platformer rooms escalating from playful visual gags into clever multi-step brain teasers."
      },
      {
        q: "What controls work on desktop and mobile?",
        a: "Desktop uses A/D or Arrow keys to run, W/Up/Spacebar to jump, and R to quick-restart. Mobile devices display a responsive touch D-pad and jump button."
      }
    ]
  },

  "threshold-shift": {
    intro: "Threshold // Shift is a haunting first-person Three.js liminal runner where architectural illusions replace standard jump pads. Surreal minimalist hallways bend perspective right before your eyes while generative Web Audio tones pulse quietly around you. Armed with a harmonic frequency shifter instead of weapons, you swap which layers of reality solidify or dissolve in real time to stay ahead of an encroaching void. Headphones recommended for maximum atmospheric tension.",
    objective: [
      "Your objective is threading shifting liminal corridors, interpreting forced-perspective doorways, and outrunning the pursuing void until you escape each sequence. Movement combines standard first-person W/A/S/D walking and Shift sprinting with mouse or touch camera look. The defining mechanic is frequency shifting (E or Left Click): toggling harmonic state instantly phases solid-looking barriers out of existence while materializing hidden walls or walkways.",
      "Progression emphasizes sharp spatial perception rather than twitchy jumping. Wall seams, subtle light gradients, and echoing procedural audio cues shift unmistakably with each harmonic phase, teaching you to read architecture by both sight and sound. If a mis-timed phase locks you against a solid panel or lets the void catch up, tapping R snaps cleanly back to the start of the sequence so you can refine your sprint rhythm."
    ],
    tips: [
      "Play with headphones or crisp audio volume turned on; subtle generative tone shifts reinforce visual frequency cues faster than eyes alone.",
      "Sprint with Shift along straight corridors to stay safely ahead of the void, then ease back to normal walk speed when approaching ambiguous perspective corners.",
      "Look closely at subtle light gradients and wall seam outlines before pressing E or Left Click—they telegraph which architectural plane solidifies next.",
      "Expand into Theater or Fullscreen mode to eliminate distracting browser chrome and keep peripheral illusions readable."
    ],
    faqs: [
      {
        q: "What does shifting harmonic frequencies do in Threshold // Shift?",
        a: "Pressing E or Left Click toggles between phase states, causing one set of architectural barriers to fade away while alternate surfaces solidify around the corridor."
      },
      {
        q: "Is sound important for clearing illusion corridors?",
        a: "Yes. Generative Web Audio soundscapes change subtly alongside visual light gradients, giving you helpful auditory cues before walls transition."
      },
      {
        q: "Can I play Threshold // Shift on mobile browsers?",
        a: "Yes. Touch devices automatically load on-screen look and walk controls inside the responsive Three.js WebGL viewport."
      }
    ]
  },

  "trust-issues": {
    intro: "Trust Issues is a crisp retro troll platformer explicitly engineered to punish every safe platforming instinct you have ever built. Helpful arrows point happily toward lethal spikes, tempting shortcuts collapse on impact, and invisible ceilings block the exact jump arc you trusted a second ago. Despite its playful cruelty, every room plays cleanly and deterministically—turning paranoia, observation, and laugh-out-loud trial runs into genuinely rewarding precision gaming.",
    objective: [
      "Each stage challenges you to survive from spawn point to exit across rooms packed with deceptive floors, falling ceilings, backward-momentum traps, invisible walls, and surprise gravity reversals. Progression builds your skeptic's toolkit room by room: first learning to bait hidden drop-spikes from safe edges, then remembering false triggers and counter-intuitive safe spots across consecutive hazards inside longer gauntlets.",
      "Because every prank triggers at fixed pixel coordinates with zero randomness, failed runs transform swiftly into crisp mastery blueprints. Pressing R (or the quick mobile restart control) resets the stage instantaneously with zero friction, inviting perfectionists to count how few deaths a replay takes once every room's hidden gag sits memorized."
    ],
    tips: [
      "Inch onto the leading edge of every new block and retreat quickly before crossing—baited ceiling spikes and falling slabs trigger cleanly behind empty air.",
      "Distrust friendly signposts, coin trails, and generous shortcut bridges; they frequently sit directly across hidden pitfall triggers.",
      "Keep an eye on slightly misaligned ceiling seams and subtle floor textures that hint at where invisible blocks or drop hazards hide.",
      "Hold cool pacing during sudden reverse-momentum zones—tapping gently against the pull steadies landings far better than holding full directional input."
    ],
    faqs: [
      {
        q: "Why do I keep dying to invisible spikes right before the exit?",
        a: "Trust Issues intentionally places deterministic trigger traps along predictable sprint lines. Stop short of suspicious exits to bait drop-spikes or falling ceilings before stepping through."
      },
      {
        q: "Does Trust Issues punish autopilot platforming differently than random games?",
        a: "Yes. Nothing is randomized—every trap activates at exact fixed coordinates, allowing skilled players to execute memorized rooms cleanly without taking a single death."
      },
      {
        q: "Which keys control movement and quick retries?",
        a: "Use Arrow keys or W/A/S/D to move, Up/W/Spacebar to jump, and R to reset the room instantly. Mobile players use the responsive touch pad."
      }
    ]
  },

  "savannah-sovereign": {
    intro: "Savannah Sovereign invites you to roam, stalk, and thrive inside a serene low-poly 3D African wilderness built natively in WebGL. Stepping into the paws of a young lion overlooking sunlit plains, acacia groves, watering holes, and rocky outcrops, you navigate a living ecosystem shaped by dynamic day-night transitions and shifting weather. Patience during the stalk and smart stamina bursts make every successful hunt feel genuinely earned.",
    objective: [
      "Your goal is sustaining your young sovereign and expanding your pride's strength across an open 3D savanna. Reactive wildlife herds graze and scatter across the plains while rival predators contest key hunting grounds. Chasing blindly burns energy fast and lets swift prey outrun you, so survival revolves around creeping quietly closer through tall grass, choosing isolated targets, and exploding into a decisive sprint-and-pounce finish.",
      "Successful hunts refill vital stamina reserves and strengthen your pride over time as golden-hour sunsets, passing rainstorms, and crisp moonlight reshape sightlines around watering holes. There are no artificial timers rushing exploration—enjoy peaceful scenic roaming between intense stalking runs right inside your desktop or mobile browser."
    ],
    tips: [
      "Crouch-stalk slowly through tall grass cover using W/A/S/D without holding Shift until you close within striking range; conserving sprint stamina decides every chase.",
      "Rotate your 3D camera around watering holes and rocky ridges to isolate stray animals separated from the main grazing herd before initiating pursuit.",
      "Time your Spacebar or Left Click pounce once prey briefly pivots or slows rather than lunging prematurely from outside leaping distance.",
      "Switch to Fullscreen mode when rainstorms or sunset glare roll across the plains so herd silhouettes remain clear against the horizon."
    ],
    faqs: [
      {
        q: "What makes stalking better than sprinting straight at herds?",
        a: "Sprinting drains stamina quickly and alerts entire herds early. Approaching quietly through grass lets you close the gap and burst into a short pounce before prey escapes."
      },
      {
        q: "Does Savannah Sovereign include dynamic weather and lighting?",
        a: "Yes. The low-poly 3D ecosystem shifts seamlessly through day-night cycles, sunsets, and changing seasonal weather conditions."
      },
      {
        q: "Are touch controls supported on phones and tablets?",
        a: "Yes. Dual analog virtual sticks plus dedicated Sprint and Strike buttons appear automatically on touchscreens."
      }
    ]
  },

  "reality-changes": {
    intro: "Reality Changes drops you inside an unstable glitch-art simulation where solid ground flickers into empty space and exit portals warp away just as you reach out. Rather than forcing you to dodge unstable physics passively, it hands you an active Reality Pulse button that shifts or stabilizes glitching tiles mid-run. Combining retro pixel-platformer precision with clever phase-shifting brain teasers, every chamber feels electric and fresh.",
    objective: [
      "Your objective across the campaign's minimalist glitch chambers is navigating fluctuating gravity fields and reaching the genuine destination portal safely. Standard platforms routinely phase out under shifting instability, forcing sharp awareness of flickering outlines and sudden vertical inversions. Even reaching the exit area requires checking whether a temporal anomaly shifts the doorway to a new perch.",
      "Mastering the Reality Pulse (Down Arrow or S on desktop) unlocks every stage: firing a pulse stabilizes vanishing ledges or swaps active phase elements across the room so impossible jumps suddenly connect. Instant R-key resets remove friction while testing mid-air pulse timings, encouraging calm puzzle experimentation alongside brisk speedrun clears."
    ],
    tips: [
      "Watch flickering tile outlines closely before jumping—dashed or shimmering borders signal platforms directly governed by your next reality pulse.",
      "Practice triggering a reality pulse mid-leap so vanishing bridges turn solid right underneath your landing spot without stalling on the launch edge.",
      "Hold off on sprinting straight into glowing portals inside unstable rooms; verify first whether the exit teleports when you approach its trigger radius.",
      "Use Theater or Fullscreen mode so subtle pixel glitch lines and color phase cues remain razor-sharp on smaller laptop screens."
    ],
    faqs: [
      {
        q: "What does the Reality Pulse key actually do?",
        a: "Pressing Down Arrow or S triggers a pulse that stabilizes or phase-shifts glitching terrain elements across the current chamber, opening reachable paths."
      },
      {
        q: "How do mobile players activate the reality pulse?",
        a: "Mobile and tablet browsers display crisp on-screen directional and pulse buttons alongside responsive jump and restart controls."
      },
      {
        q: "Can I restart quickly if I mistime a mid-air pulse?",
        a: "Yes. Press R on desktop keyboards to immediately reset the stage and test a tighter jump-pulse sequence."
      }
    ]
  },

  "obsidian-chess": {
    intro: "Obsidian Chess offers a calm, razor-clean HTML5 chessboard built for uninterrupted focus against a deterministic Alpha-Beta search AI. Wrapped in a sleek dark obsidian aesthetic with soft synthesized Web Audio chimes, it enforces every classic official FIDE rule cleanly—eliminating distractions, timers that force rushed blunders, or cluttered banners. Whether practicing sharp tactical openings on a break or grinding out careful rook endgames, every square reads crisply on desktop and mobile.",
    objective: [
      "The objective follows authentic FIDE chess: checkmate the opposing king using sound opening development, active piece coordination, and disciplined endgame conversion. Complete official rule fidelity covers kingside and queenside castling, en passant pawn captures, queen and underpromotion choices, legal-move square highlighting, check and stalemate detection, plus the fifty-move draw rule.",
      "You can study deeper lines using the built-in live move notation history alongside convenient Undo and Hint controls in the sidebar. Newer players learn quickly by reviewing recommended candidate squares without losing board state, while experienced club players can dial AI search depth upward to challenge sharper tactical resistance—with zero matchmaking queues or sign-ups."
    ],
    tips: [
      "Contest the four central squares early and develop both knights and bishops before launching solo queen raids or repeated pawn pushes.",
      "Castle kingside or queenside within the first ten moves whenever possible to tuck your king behind pawn cover while activating a rook.",
      "Tap the Undo and Hint sidebar controls selectively after tough losses to trace the exact tactical fork or undefended pawn that swung the evaluation.",
      "Count king safety and pawn promotion races carefully once major pieces trade off; activating your king early in endgames wins countless drawn-looking positions."
    ],
    faqs: [
      {
        q: "Does Obsidian Chess enforce official rules like en passant and castling?",
        a: "Yes. It enforces full FIDE regulations including kingside/queenside castling, en passant captures, pawn promotion, underpromotion, stalemate, and fifty-move detection."
      },
      {
        q: "Can I drag and drop pieces as well as click to move?",
        a: "Yes. On desktop you can either drag pieces directly onto target squares or click a piece to highlight legal moves first; mobile supports clean tap-to-move."
      },
      {
        q: "Are move history, Undo, and Hint options available?",
        a: "Yes. The sidebar HUD tracks live move notation and provides one-click Undo and Hint buttons so you can test alternate lines freely."
      }
    ]
  },

  "connect-four": {
    intro: "Connect Four elevates the classic vertical drop-grid duel with crisp physics-animated discs, a smart Alpha-Beta minimax AI opponent, and zero-lag local 2-player pass-and-play. Two rivals alternate dropping red and yellow tokens into a 7-column, 6-row rack, racing to line up four matching discs in any direction. Its five-second rules make it effortless for anyone to pick up immediately, while double-threat traps create deep tactical rivalries.",
    objective: [
      "The first player to align four matching discs horizontally, vertically, or diagonally claims victory; filling all 42 slots with no alignment ends in a draw. In solo 1P mode, the Alpha-Beta AI calculates ahead to punish careless edge drops and snatch hanging diagonals, testing how systematically you control vertical columns and key central intersections.",
      "Switch anytime into 2P Local Pass & Play mode to duel a friend on the same laptop, tablet, or smartphone without matchmaking delays. Use the toolbar's New Game control for rapid best-of-five rematches as players gradually sharpen their foresight around forced winning threats and endgame odd-even parity."
    ],
    tips: [
      "Fight immediately for the middle column (column 4); every horizontal four-in-a-row line passes through it, multiplying both offensive and defensive angles.",
      "Build classic 7-traps—simultaneous vertical/diagonal or split horizontal threats—so your opponent can only block one winning slot on their reply.",
      "Always inspect directly above every drop slot before playing; feeding a disc underneath an opponent's winning square hands them an immediate victory.",
      "Track row parity in the late game—forcing your opponent to play on unfavorable even or odd rows often secures the decisive final slot cleanly."
    ],
    faqs: [
      {
        q: "Can two friends play Connect Four together on one phone or PC?",
        a: "Yes. Toggle from 1P (vs. AI) to 2P (Local Pass & Play) anytime to take turns dropping discs on a single shared screen."
      },
      {
        q: "Why is controlling the center column so important?",
        a: "Because the board is seven columns wide, every horizontal win crosses the center column, giving central discs far more diagonal and lateral connections than outer edges."
      },
      {
        q: "How smart is the single-player AI opponent?",
        a: "It uses Alpha-Beta minimax lookahead search to spot immediate threats, block building triples, and punish rushed edge plays."
      }
    ]
  },

  "neon-grid-tic-tac-toe": {
    intro: "Neon Grid Tic-Tac-Toe revives the universally known 3x3 showdown in a sleek glowing cyber aesthetic—and fixes its biggest flaw forever with Infinite 3-Piece Mode. Alongside Standard 3x3 play against Easy, Medium, and mathematically unbeatable Minimax AI tiers, Infinite Mode removes stale draws entirely by fading away your oldest mark every time you place a fourth piece. Rounds stay blazingly fast, sharp, and endlessly replayable on one tap.",
    objective: [
      "In Standard 3x3 mode, claim three marks in a row horizontally, vertically, or diagonally before your rival does. Facing the Unbeatable Minimax tier turns every round into a crisp geometry exercise where holding a draw requires accurate corner and center defense rather than guesswork.",
      "Switching to Infinite 3-Piece Mode rewrites traditional habits: each player can hold at most three active neon symbols on the board simultaneously. Placing your fourth piece automatically fades away your earliest mark, breaking blocked lines open dynamically and rewarding players who track expiring threats two moves into the future—either against AI or in quick local 2-player duels."
    ],
    tips: [
      "In Standard 3x3 mode, claim either the center or a corner on move one; starting along outer edges opens easy forks for Minimax or sharp human rivals.",
      "Inside Infinite 3-Piece Mode, mentally track which of your opponent's marks glows oldest—it disappears next turn, potentially unlocking a lethal winning line.",
      "Avoid relying on single static blocks in Infinite Mode; double-check whether placing a defensive piece removes the very blocker guarding another diagonal.",
      "Use Easy mode briefly to practice corner fork traps, then jump straight into Infinite Mode against a friend for fast tie-free best-of-five sets."
    ],
    faqs: [
      {
        q: "How does Infinite 3-Piece Mode eliminate draws?",
        a: "Each player can keep only three marks on the grid at once. Placing a fourth mark automatically erases your oldest symbol, keeping the board open until someone connects three."
      },
      {
        q: "Is it possible to beat the Unbeatable Minimax AI in Standard mode?",
        a: "Against optimal Minimax search in classic 3x3 Tic-Tac-Toe, the best achievable outcome is a draw—making it ideal for practicing fork defense."
      },
      {
        q: "Does Neon Grid Tic-Tac-Toe support 2-player local matches?",
        a: "Yes. Both Standard 3x3 and Infinite 3-Piece modes play smoothly in local pass-and-play on phones, tablets, and computers."
      }
    ]
  },

  "8-ball-pool": {
    intro: "8 Ball Pool brings tactile parlor billiards straight to your browser with custom sub-stepped 2D rigid-body physics, realistic rail restitution, and authentic cue-ball spin control. Break the rack across green, slate, or royal table felt themes, choose Club Player or Tournament Pro AI opponents, and listen to crisp acoustic cue clacks and pocket drops synthesized cleanly in Web Audio. Every cut, bank shot, and safety rewards genuine positioning craft.",
    objective: [
      "Playing by official WPA 8-Ball rules, your match begins with a decisive break shot on an open table. Legally pocketing a ball assigns either stripes or solids to your suit; clearing every ball in your group opens the black 8-ball for the match win. Pocketing the 8-ball early or scratching on the game-winning shot hands the rack straight to your opponent.",
      "High-level play goes beyond sinking single easy balls. Using the dedicated Cue Spin indicator lets you add top-spin follow, draw-back stop control, or subtle side English to guide the cue ball smoothly onto your next shot window. Tournament Pro AI punishes loose position leaves, turning clean break-and-run clearances into genuinely rewarding billiard triumphs."
    ],
    tips: [
      "Use gentle draw-back or stop-spin on straight mid-distance shots instead of full power; controlled cue speed keeps position cleanly inside your next target corridor.",
      "Check where the tangent line sends the cue ball after contact before striking so you never roll straight into an awkward cluster or corner scratch.",
      "Toggle Aim Boost briefly when eyeing tight long-rail cuts, paying attention to rail bounce angles if a direct pocket lane looks blocked.",
      "Against Tournament Pro AI, play a tactical safety nudge behind a blocker ball when no clean shot exists rather than rattling a reckless low-percentage bank."
    ],
    faqs: [
      {
        q: "How do I apply top-spin, backspin, or side English?",
        a: "Tap or drag the Cue Spin indicator before pulling back your power slider to shift the strike point on the cue ball for follow, draw, or angle deflection."
      },
      {
        q: "What AI difficulty levels and felt themes are included?",
        a: "Choose between Club Player and Tournament Pro AI opponents, and swap table felt between Green, Slate, and Royal themes right inside the match menu."
      },
      {
        q: "Do I follow standard WPA rules on fouls and the 8-ball?",
        a: "Yes. Stripes and solids unlock after the break, and you must clear your entire suit before legally pocketing the black 8-ball to win the rack."
      }
    ]
  },

  "2048-neon-arcade": {
    intro: "2048 Neon Arcade sharpens the beloved 4x4 sliding number puzzle with vibrant cyber-grid glow, smooth directional transitions, local high-score tracking, and clutch Undo charges. Every key press or screen swipe slides all tiles together, fusing colliding powers of two—2, 4, 8, 16, upward toward 2048 and beyond. Minimalist rules paired with deep spatial management make it equally crisp for quick two-minute breaks and focused high-score sessions.",
    objective: [
      "Your immediate milestone is merging matching tiles until you forge the coveted 2048 tile inside the 4x4 board before running out of legal slides. Each turn drops a fresh 2 or 4 tile into an empty space, steadily tightening room for maneuvering unless you consolidate chains cleanly. Reaching 2048 unlocks Keep Going Endless Mode, opening the chase toward 4096, 8192, and personal-best record totals.",
      "Unlike punishing versions that end runs over one clumsy tap, 2048 Neon Arcade provides up to 3 strategic Undo charges per match (press Z or tap Undo). Saving those safety steps specifically for accidental stray spawns or mis-swiped corner breaks lets disciplined planners push dramatically higher tile ceilings."
    ],
    tips: [
      "Anchor your single highest tile permanently inside one bottom corner and refuse to slide upward unless every other direction is completely locked.",
      "Stack tiles in a strict descending snake chain along your chosen base edge so fresh small merges cascade smoothly all the way into your largest block.",
      "Keep all four slots along your anchor row completely filled whenever possible; a full bottom rail prevents random 2 spawns from wedging under your big tile.",
      "Hoard your 3 Undo charges for late-game boards past 1024 where one unexpected spawn inside a corner ruins an entire marathon."
    ],
    faqs: [
      {
        q: "Does the game end immediately after reaching the 2048 tile?",
        a: "No. Select Keep Going to enter Endless Mode and continue combining tiles toward 4096, 8192, and higher personal-best scores."
      },
      {
        q: "How many Undo steps do I get per match?",
        a: "Each game gives you 3 Undo charges—press Z on desktop or tap the Undo button on the toolbar to step back from an accidental swipe."
      },
      {
        q: "Which controls feel best for fast mobile play?",
        a: "Swipe smoothly Up, Down, Left, or Right anywhere across the board on smartphones and tablets; desktop players use Arrow keys or W/A/S/D."
      }
    ]
  },

  "carrom-club": {
    intro: "Carrom Club faithfully captures the cozy strike-and-pocket rhythm of the beloved South Asian tabletop classic with crisp rigid-body disc physics and warm wooden acoustics. Line up your heavy striker along the baseline, pull back carefully to gauge angle and power, and sweep your assigned color cleanly into the four corner pockets. Play smartly against solo AI opponents or share one screen in crisp 1v1 pass-and-play.",
    objective: [
      "Following classic single-color rules, Player 1 clears all 9 White pieces while Player 2 (or the AI) targets the 9 Black pieces. Sinking one of your assigned coins earns an immediate bonus turn—opening dramatic multi-coin clearance runs. Pocketing the prized Red Queen adds 30 bonus points, provided you successfully cover it by sinking one of your own pieces on the same or immediate next shot; otherwise, it returns to the center circle.",
      "Control matters just as much as firepower. Accidentally sending the striker down a pocket commits a foul that ends your visit immediately and returns one pocketed coin back onto the center spot. Balancing sharp break angles, rebound banking off wooden rails, and clean Queen covers decides every competitive rack."
    ],
    tips: [
      "Slide your striker fully along the baseline before every shot to line up clean straight-in pockets rather than forcing awkward steep-angle cuts from dead center.",
      "Target clusters guarding the Red Queen only once at least one of your own coins sits positioned near a corner pocket ready to cover it immediately.",
      "Use moderate controlled strike power around tight corner jaws; slamming coins at full force frequently causes wild rebounds or costly striker fouls.",
      "When no clear offensive shot opens up, tap a rival coin gently into crowded center traffic to deny them an easy straight-in continuation."
    ],
    faqs: [
      {
        q: "How does the Red Queen scoring rule work in Carrom Club?",
        a: "Pocketing the Red Queen awards 30 bonus points, but you must cover it by sinking one of your own assigned coins on that same turn or immediately next shot—otherwise it returns to center."
      },
      {
        q: "What happens if I pocket my striker by mistake?",
        a: "Sinking the striker triggers a foul that immediately ends your turn and places one of your previously pocketed pieces back at the center of the board."
      },
      {
        q: "Can I play Carrom Club locally with a friend?",
        a: "Yes. Switch effortlessly between Solo vs. AI and 1v1 Pass-and-Play to share any phone, tablet, or computer."
      }
    ]
  },

  "fruit-merger": {
    intro: "Fruit Merger brings the irresistible Suika-style physics drop craze into a sleek dark-neon glass jar bursting with 11 glossy fruit tiers. Aim above the rim, release cherries, strawberries, and citrus onto bouncing stacks, and watch identical twins pop into larger evolutions up the glowing ring. Easy to grasp in two seconds yet packed with rolling chain-reaction surprises, it turns spatial planning into pure 'one more drop' satisfaction.",
    objective: [
      "Your goal is stacking, consolidating, and evolving matching pairs inside the glass jar without pushing any fruit above the top overflow line. Fruit progresses across 11 escalating sizes from tiny Tier 1 Cherries all the way to towering Watermelons. Colliding two full Tier 11 Watermelons triggers an explosive +1000 Supernova burst that awards massive points while freeing precious vertical space.",
      "Two built-in rescue power-ups keep tense endgames exciting: Shake Jar nudges awkward tilted fruit into settling lower gaps, while Pop Smallest clears blocking Tier 1–2 pieces trapped beneath heavy melons. Chasing bigger combo multipliers and personal-best scores becomes effortlessly gripping across both quick mobile breaks and extended high-score marathons."
    ],
    tips: [
      "Sort fruit sizes intentionally—park your biggest melons near one corner wall and nest medium pieces descending toward the opposite side so big merges roll cleanly together.",
      "Avoid wedging tiny cherries directly beneath larger round fruit; trapped low-tier gaps act like dead shelves that push the whole pile toward the overflow line.",
      "Use small angled drops to gently nudge tilted oranges or peaches sideways into matching twins rather than stacking purely straight down the center.",
      "Save Shake Jar and Pop 1–2 rescues strictly for moments when a tiny blocker sits between two nearly paired large fruits or threatens the top warning line."
    ],
    faqs: [
      {
        q: "What happens when two Watermelons collide in Fruit Merger?",
        a: "Fusing two Tier 11 Watermelons detonates a Watermelon Supernova worth +1000 bonus points while clearing big open space inside the jar."
      },
      {
        q: "When should I use Shake Jar and Pop Smallest power-ups?",
        a: "Save both tools for clutch overflow situations—Shake Jar settles leaning piles into lower gaps, while Pop Smallest eliminates trapped Tier 1–2 cherries and berries."
      },
      {
        q: "How do I aim drops accurately on desktop and mobile?",
        a: "Use your mouse, A/D or Arrow keys with Spacebar/Down to drop on desktop, or drag and release your finger anywhere across the jar on mobile."
      }
    ]
  },

  "hexorb-arcade": {
    intro: "HexOrb Arcade modernizes classic hexagonal bubble-shooting into a sharp dark-neon ricochet arena complete with precision dotted laser sights. Bank glowing orbs cleanly off angled side rails to shatter clusters of three or more matching hues, watching entire hanging sections detach into multiplier avalanche bins below. Split between relentless Endless Arcade runs and 24 handcrafted Puzzle Stages, it delivers crisp arcade geometry that feels fantastic with both mouse and touch.",
    objective: [
      "In Endless Arcade mode, rows descend steadily toward your launcher while you race to trigger ceiling cuts, avalanche drops, and high-score streaks. Puzzle Stages shifts the rhythm to tactical shot budgets across 24 handcrafted layouts—demanding smart bank shots to clear dense clusters or free trapped Star Cores before your remaining orbs expire.",
      "Every consecutive clearing shot charges your 0/5 Streak meter; filling it unlocks powerful Streak Power Orbs capable of blasting straight through stubborn barriers. Swapping freely between your loaded orb and queued preview (Spacebar, Right-Click, or Swap button) keeps every move purposeful rather than forcing wasted misfires."
    ],
    tips: [
      "Aim above attached clusters to snip holding bridge orbs rather than clearing the bottom rows one by one—detached islands drop straight into bonus multiplier bins.",
      "Use the side neon rails liberally with the dotted laser sight to curve bank shots behind awkward front colors blocking key Star Cores.",
      "Check your queued next orb before firing and tap Spacebar or Right-Click to swap early whenever doing so keeps your 0/5 Streak meter climbing uninterrupted.",
      "Enter Theater or Fullscreen view on smaller displays so upper side-wall rebound angles remain crystal clear before releasing precision shots."
    ],
    faqs: [
      {
        q: "How do I earn Streak Power Orbs in HexOrb Arcade?",
        a: "Chain consecutive clearing shots to fill the 0/5 Streak meter; once full, your launcher grants a high-impact Streak Power Orb to blast dense clusters."
      },
      {
        q: "What is the difference between Endless Arcade and Puzzle Stages?",
        a: "Endless Arcade steadily lowers fresh rows for survival score chasing, whereas Puzzle Stages offers 24 fixed layouts with strict shot budgets and Star Core rescues."
      },
      {
        q: "Can I swap the currently loaded orb with the next preview?",
        a: "Yes. Press Spacebar, Right-Click, or tap the Swap button anytime to alternate between your active orb and the queued reserve."
      }
    ]
  },

  "ludo": {
    intro: "Ludo Arcade revives the beloved cross-and-circle tabletop race with crisp 3D tumbling dice animations, flexible 2-to-4 player seating, and snappy synthesized sound effects. Whether setting up a quick solo showdown against clever AI bots or passing one phone around the couch with friends, every roll blends playful luck with sharp positional ambushes around safe star squares and the glowing finish lane.",
    objective: [
      "Each player commands four colored tokens starting inside their home yard, racing clockwise around the board and safely into their center finish column before rival seats complete all four. Rolling a 6 deploys a new token onto the main circuit and awards a bonus roll; landing squarely on an exposed rival piece sends it straight back to base while keeping momentum on your side.",
      "Configurable Human and Smart AI Bot seats let you launch 2, 3, or 4 player matches instantaneously with zero accounts. Safe star squares protect vulnerable pieces from mid-track captures, while built-in Lucky Re-Roll and Pass controls help manage tight endgame dice outcomes when every step down the final column matters."
    ],
    tips: [
      "Deploy a second and third token onto the board on early 6s instead of pouring every roll into a single runner; multiple active pieces give every dice roll flexible options.",
      "Park tokens directly on safe star squares whenever an opponent trails 1 to 6 spaces behind to deny them easy capture bonuses and extra turns.",
      "Prioritize capturing a rival runner sitting near the final home entry over pushing your own safe back-marker a few trivial squares forward.",
      "Spread your finishers down the stretch calmly when approaching exact entry counts so you avoid stalling with all tokens trapped on the final outer tile."
    ],
    faqs: [
      {
        q: "Can I mix human players and AI bots in the same Ludo match?",
        a: "Yes. Before starting, configure 2, 3, or 4 seats freely in any combination of Human players and Smart AI Bots."
      },
      {
        q: "How do safe star squares work?",
        a: "Tokens resting on marked star tiles are shielded from capture—opponents can pass through or share the space without knocking you back to the home yard."
      },
      {
        q: "Do I need a 6 to move tokens out of my home yard?",
        a: "Yes. Roll a 6 by clicking or tapping the 3D dice (or pressing Spacebar) to bring a token onto the track and receive a bonus roll."
      }
    ]
  },

  "water-color-sort": {
    intro: "Water Color Sort is a soothing, zero-timer liquid logic puzzle designed for calm spatial planning. Faced with glass vials holding swirling stacked bands of mixed hues, you lift one top layer and pour it into a matching tube until every vessel displays a single pure color. Gentle liquid pour sound effects, clean visual contrast, and effortless one-tap controls make it an instant favorite for unwinding on mobile portrait screens or desktops.",
    objective: [
      "Your goal in each stage is completely sorting every color group into its own dedicated tube. The rule stays crisp and consistent: you may pour liquid strictly onto an identical top color layer or into a completely empty test tube, provided the receiving vial still has open capacity. As levels progress, extra palettes fill more vials simultaneously and bury tricky single-layer hues deep at the bottom.",
      "There are zero countdown timers punishing thoughtful planning. Each stage supplies up to 5 Undo steps, instant restarts to try a fresh order, and an Extra Tube (+1 vial) boost whenever an intricate multi-color tangle leaves you short of maneuvering space—keeping endless sorting sessions relaxing yet mentally engaging."
    ],
    tips: [
      "Always protect at least one completely empty test tube as your flexible workspace buffer; filling your last empty vial prematurely causes instant deadlocks.",
      "Prioritize pouring colors that expose buried top bands inside nearly full tubes rather than tidying easy top pairs first.",
      "Count whether a target vial has room for all matching contiguous layers before pouring—splitting a double-band prematurely clogs two separate tubes.",
      "Tap Undo early the moment you realize a move blocks access to a buried single layer rather than hoping the final pour untangles itself."
    ],
    faqs: [
      {
        q: "Are there timers or move limits in Water Color Sort?",
        a: "No. Every puzzle unfolds at your own relaxed pace with zero countdown timers, letting you plan multiple pours ahead comfortably."
      },
      {
        q: "What should I do if a level gets stuck with no valid pours?",
        a: "Use up to 5 Undo steps to backtrack to your last empty buffer tube, tap Restart for a fresh layout, or trigger the Extra Tube (+1 vial) boost."
      },
      {
        q: "Can I mute the liquid pouring audio effects?",
        a: "Yes. A built-in one-tap Sound toggle lets you play silently or enjoy soft pouring feedback whenever you prefer."
      }
    ]
  },

  "terrashift-io": {
    intro: "TerraShift.io hurls you into a glowing neon conquest grid where risk, greed, and crisp slicing collide in real time. Venturing out from your home bastion leaves an exposed neon ribbon tracing behind your craft—loop smoothly back inside your own walls to trigger a satisfying flood-fill capture that sweeps every enclosed tile under your banner. Every excursion dances on a knife edge: one daring rival cutting your line wipes you out instantly.",
    objective: [
      "Your goal is expanding territory across the arena floor to climb the live Leaderboard and reach ambitious capture milestones like commanding 25% of the grid while eliminating opposing pilots. Any pilot venturing outside home walls becomes vulnerable along their entire trailing line; slicing across a rival's exposed ribbon deletes them from the match on the spot and awards instant momentum.",
      "Customize your Pilot Name and unlockable neon skins before launching straight into snappy 60fps arena battles. Steady territory growth favors disciplined mid-sized loops backed against safe borders over recklessly huge sweeps across the center floor where roaming opponents lurk ready to ambush your tail."
    ],
    tips: [
      "Bank compact, fast loops near your safe territory boundary rather than stretching gigantic ribbons across busy center lanes where rivals can easily slice you.",
      "Keep an eye on the live Leaderboard and surrounding screen corners—if an ambitious rival overextends beside your zone, angle decisively across their tail.",
      "Carve outward along edges of the arena first; walls shield one side of your loop automatically, halving the angles opponents can use to intercept you.",
      "Toggle Fullscreen mode for maximum peripheral vision across the glowing grid, and hit P anytime you need to pause the match briefly."
    ],
    faqs: [
      {
        q: "How do you capture empty space and eliminate rivals in TerraShift.io?",
        a: "Leave your home zone to draw a glowing trail, then loop back inside your color to flood-fill all enclosed tiles. Slicing any opponent's open trail eliminates them immediately."
      },
      {
        q: "Can I customize my pilot appearance before playing?",
        a: "Yes. Enter a custom Pilot Name and pick from unlockable neon craft skins right on the launch screen before joining the arena."
      },
      {
        q: "What controls are best on desktop versus mobile?",
        a: "Desktop supports crisp W/A/S/D or Arrow keys with P to pause; mobile players steer fluidly by dragging or swiping anywhere across the canvas."
      }
    ]
  },

  "neon-dojo-slicer": {
    intro: "Neon Dojo Slicer delivers razor-sharp cybernetic fruit slicing built for silky swipe streaks and satisfying katana feedback. Dragging your cursor or slicing your finger across airborne neon fruit arcs cleaves targets in half with glowing splash bursts—and cutting three or more in a single smooth stroke racks up surging combo multipliers. Three distinct dojo modes keep rounds fast whether chasing high-stakes survival or carefree rhythmic flow.",
    objective: [
      "Match your mood across three complete modes: Classic grants 3 lives where dropped whole fruits cost a heart and hitting a single bomb ends the run immediately. Zen removes bombs and missed-fruit penalties for 90 relaxed seconds of pure combo hunting. Arcade cranks up 60-second frenzy speed packed with Freeze, Frenzy, and 2X Score bananas while bombs penalize 10 points instead of ending your clock.",
      "Every sliced batch feeds your cumulative dojo count and personal-best tallies, unlocking stylish new glowing blade trails—moving from Neon Lime through Cyber Violet to Crimson Flame. You can even test-swipe newly unlocked blades directly over the dojo menu before dropping back into action."
    ],
    tips: [
      "Wait a brief split-second as mixed fruit clusters rise toward their apex so they pack tightly together, turning single diagonal swipes into effortless 4+ fruit combos.",
      "Avoid wild circular scribbling across the screen; clean short linear strokes cleave tighter clusters accurately without accidentally clipping rising bombs.",
      "In Arcade mode, slice Freeze and 2X Score bananas the instant they pop onto the field to multiply huge Frenzy waves while slowing fast arcs.",
      "Use brief Zen mode warmups to practice tight horizontal multi-cuts before locking into high-stakes Classic runs where a single dropped fruit costs a life."
    ],
    faqs: [
      {
        q: "How do Classic, Zen, and Arcade modes differ?",
        a: "Classic gives 3 lives with instant-loss bombs; Zen runs 90 bomb-free seconds for pure combo flow; Arcade packs 60 seconds with Freeze/Frenzy/2X bananas and -10 point bomb penalties."
      },
      {
        q: "How do I unlock Neon Lime, Cyber Violet, and Crimson Flame blades?",
        a: "Keep slicing fruits across any mode to build your total cut count and personal bests, unlocking fresh blade trail styles directly inside the dojo menu."
      },
      {
        q: "How do multi-fruit combo bonuses trigger?",
        a: "Cleave 3 or more airborne fruits inside one continuous uninterrupted swipe stroke to earn escalating combo multiplier points."
      }
    ]
  },

  "world-club-arcade-football": {
    intro: "World Club Arcade Football condenses thrilling 5v5 club clashes into punchy, instant-kickoff browser matches starring 10 iconic global teams—including Real Madrid, Manchester City, FC Barcelona, Liverpool, Bayern Munich, Arsenal, PSG, Inter Milan, Manchester United, and Chelsea. With responsive one-two passing, timed slide tackles, charged corner strikes, and clean landscape dual-thumb touch controls, every fixture swings dramatically from kickoff to stoppage time.",
    objective: [
      "Pick your club, choose Amateur, Pro, or World Class AI difficulty, and select 45s, 60s, or 90s halves to dive straight onto the pitch. Matches reward fluid build-up play: tap E/J/Z (or PASS) in possession to snap diagonal passes toward open teammates with automatic receiver switching, then hold Spacebar/K/Enter (or SHOOT) to charge the power ring around your striker before unleashing angled shots past the keeper.",
      "Out of possession, holding E/PRESS triggers active teammate pressing toward the ball carrier while well-timed slide tackles strip dangerous counter-attacks cleanly at midfield. A built-in Offline Career Record saves your matches played, wins, draws, and goals scored locally in your browser so every clean sheet against World Class AI builds your club legacy."
    ],
    tips: [
      "Use crisp diagonal one-two passes around midfield rather than holding Sprint straight into defenders; moving the ball quickly pulls AI markers out of position.",
      "Aim charged power shots into the far top or bottom corner with your movement keys while releasing right before the ring maxes out to keep shots on target.",
      "Hold E/PRESS off the ball to funnel opposing attackers wide, then step in with a timed slide tackle only when facing directly into the ball's path.",
      "Play in rotated landscape Fullscreen on smartphones so the dual-thumb analog stick, SPRINT, PASS/PRESS, and SHOOT/TACKLE pads give unobstructed pitch sightlines."
    ],
    faqs: [
      {
        q: "Which football clubs can I play as in World Club Arcade Football?",
        a: "You can pick from 10 world clubs: Real Madrid, Manchester City, FC Barcelona, Liverpool, Bayern Munich, Arsenal, PSG, Inter Milan, Manchester United, and Chelsea."
      },
      {
        q: "How do I charge power shots and perform slide tackles?",
        a: "With the ball, hold Spacebar, K, or Enter (or SHOOT on touch) to fill the shot-power ring and aim with movement keys. Without the ball, tap the same key to slide tackle."
      },
      {
        q: "Are match stats saved between sessions?",
        a: "Yes. The built-in Offline Career Record tracks your matches played, wins, draws, and goals scored locally right inside your browser."
      }
    ]
  }
};

if (typeof window !== "undefined") {
  window.GAME_EDITORIAL_CONTENT = GAME_EDITORIAL_CONTENT;
}
