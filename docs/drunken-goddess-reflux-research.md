# Drunken Goddess Reflux: mechanics research

Reference notes for designing an original Roblox game with a similar feel. Researched 2026-12-29; the game was at Ver. 1.0.2.

**How far to trust this**

- ✅ from the developer's own guide, store page or patch notes, or from Roblox's docs
- 🟢 from detailed Steam player guides that I read in full
- ⚠️ from search summaries of fan wikis, or sources conflict
- ❓ unknown, or my own inference

Nobody has checked these numbers in the game itself.

## 1. Overview

| | |
|---|---|
| Premise | Shot-glass Russian roulette against Femme Soule, the demon of drink, in a bar in Hell ✅ |
| Genre | Single-player card and luck duel with light roguelite progression ✅ |
| Made by | Alliance Arts and WHO YOU (director Fuyuki Hayashi) ✅ |
| Release | December 8, 2026 on Steam, $4.99 ✅ |
| Also called | Pukey Goddess Shot Trick |
| Reception | 95% positive from 17,012 English reviews; 3 million sold by December 21 ✅ |
| Length | About 2–3 hours to a first ending ⚠️ |

**The hook:** being drunk is both your danger meter and your power meter. Stronger card effects need higher intoxication, but reaching your limit loses the match.

## 2. Structure

```text
Story (4 levels)
└─ Level: win 3 rounds to clear it
   └─ Round (one match): repeat turns until someone reaches their max
      └─ Turn: 3 glasses, you drink one, Femme drinks another
   └─ After each match: explore the bar (win) or the restroom (loss)
After the story: 99 Showdowns in Hell
```

## 3. How a turn works

1. **Draw.** You get a card for each glass you drank, based on what it was ✅.
2. **Lineup.** Three drinks appear with their strengths (ABV). Choose **Lock In** or **Change** ✅. The first Change each turn is free.
3. **Shuffle.** The glasses are mixed and hidden ✅. You know which three strengths are out, but not where.
4. **Cards.** Play as many as you like, if you meet their required intoxication ✅. Cards marked "Go straight to glass selection" end this step, so play them last.
5. **Choose.** You pick one glass, then Femme picks from the rest ✅.
6. **Drink.** Each drink's ABV is added to that drinker's intoxication ✅.
7. **Check for a result.** If nobody reached their max, start a new turn.

**Change cost** 🟢: each paid Change costs one step more than the last and resets next turn. The step is 10 / 20 / 30 / 40 coins on story levels 1–4. In 99 Showdowns it is 50 for the first 10 rounds, then 60.

❓ How Femme picks her glass isn't documented. Some players think strong drinks have visual or audio tells, which is unproven.

### Winning and losing ✅

| Result | Condition |
|---|---|
| Win | Only Femme reaches or passes her max |
| Loss | Only you reach or pass your max. **Landing on it exactly counts** |
| Draw | Both reach it on the same turn; play again |
| Overkill | Femme ends 10 or more over her max. Pays extra coins |

- The most you can safely drink is `max − current − 1`.
- In a draw you keep your cards 🟢.
- A loss costs one candle (life). You start with none, and a loss with none left is Game Over ✅.
- Level and coins survive Game Over ✅. Choosing New Game resets the story and keys 🟢.

## 4. Drinks (12) 🟢

| Drink | ABV | Comes from | Card it gives |
|---|---|---|---|
| Hellmouth | 1 | Start | Basic card |
| Hellquila | 5 | Start | Basic card |
| Water | −3 | Water Chaser or Armageddon rule, Heaven or Hell card | Basic card |
| Hellspirytus | 9 | Hellspirytus or Armageddon rule, Heaven or Hell card | Basic card |
| Astaquila | Half of Femme's intoxication | Astaquila rule | Basic card |
| Lucifabsinthe | 1 | Prideful Soul I | Heaven or Hell |
| Belphemead | 1 | Slothful Soul I | Bell of Confusion |
| Asmoretto | 1 | Lustful Soul I (after first visiting Femme's room) | Pukey Kiss |
| Satavodka | 5 | Wrathful Soul I | Breakthrough |
| Mammotreau | 5 | Greedy Soul I | Demon's Blessing |
| Leviavit | 5 | Envious Soul I (after four other Sin Soul I's) | Resetting Shot |
| Beelzebourbon | 5 | Gluttonous Soul I | Doping |

- The last seven are **House Specials**. You only get the card if **you** drink it, not Femme. It arrives with your next draw.
- Basic cards are Check, Double-Fist and Cool Off, with reported odds of 70% / 20% / 10% ⚠️.

## 5. Cards ("Drunken Deception")

- Required intoxication is a **threshold, not a cost**. Nothing is spent 🟢.
- Your intoxication also decides **which level** of the card you get. A MAX card played while less drunk gives a weaker effect ✅.
- Higher levels must first be unlocked with souls ✅.

Values are Lv 1 / 2 / 3 / MAX 🟢:

| Card | Needs | Effect | Ends card step? |
|---|---|---|---|
| **Check** | 1 / 13 / 25 / 37 | Shows one glass; 0 / 30 / 60 / 90% chance to show a second | No |
| **Double-Fist** | 2 / 14 / 26 / 38 | You drink two glasses you choose; 0 / 10 / 25 / 50% chance to halve them | Yes |
| **Cool Off** | 2 / 14 / 26 / 38 | −8 / 8 / 8 / 10 intoxication, but −3 / 2 / 1 / 1 max for the rest of the run | No |
| **Heaven or Hell** | 2 / 14 / 26 / 38 | Coin flip turns a glass into Water or Hellspirytus. Coin speed 100 / 50 / 25 / 10%, so it may be timeable ⚠️ | No |
| **Resetting Shot** | 2 / 14 / 26 / 38 | Swaps your hand for random cards; 0 / 25 / 50 / 100% chance of an extra Check | No |
| **Breakthrough** | 2 / 14 / 26 / 38 | Smashes a glass and you don't drink; next draw adds 0 / 50% chance of 1 / 1 / 2 Checks | Yes |
| **Demon's Blessing** | 10 / 22 / 34 / 46 | Multiplies a glass by 2 / 3 / 4 / 5. Stacks, up to 99 ABV | No |
| **Bell of Confusion** | 10 / 22 / 34 / 46 | Femme drinks two glasses; fails 50 / 30 / 10 / 0% | Yes |
| **Doping** | 1 / 13 / 25 / 37 | Gives Demon's Liver cards based on glasses drunk (exact count unclear ⚠️) | No |
| **Pukey Kiss** | Your max minus 4 / 3 / 2 / 1 | Femme takes what you would gain this turn. Next hand is empty, or 1 / 2 / 3 Checks | Yes |

**Status cards** work just by being in your hand, for 2 turns:

| Card | From | Effect |
|---|---|---|
| **Demon's Liver** | Doping | Each glass counts 1 / 2 / 3 / 4 less |
| **Bad Buzz** | Hangover rule | Each glass counts 1 / 2 / 3 / 4 more |

### Combos that make it fun 🟢

- **Setup and punish:** Check, then Blessing on the strongest glass, then Bell so Femme drinks two.
- **Stick her with it:** put everything into one glass, then Double-Fist the two weak ones.
- **Reversal:** Blessing on a huge glass, then Pukey Kiss and drink it yourself, so she takes it.
- **Emergency heal:** Blessing also multiplies Water.

## 6. Femme's Deception: changing rules (15)

Every time Femme drinks **3 glasses**, she proposes a rule. Accept it for free, or pay to swap it ✅. From story level 2, two can be active at once 🟢. Swapping costs about 100–350 coins ⚠️.

| Rule | Effect | Story levels |
|---|---|---|
| Double | Doubles ABV, coins earned and spent, and progress to the next rule | ❓ |
| Triple | Triples ABV and coins; another rule comes next turn | ❓ |
| Water Chaser | Adds Water to the drinks | 1–2 🟢 |
| Hellspirytus | Adds Hellspirytus to the drinks | 1 🟢 |
| Armageddon | Only Water and Hellspirytus | 3+ 🟢 |
| Sudden Death | Only ABV 5 or higher | ❓ |
| Brain Fog | Every card needs +20 intoxication 🟢 | Conflicting |
| Chaos Trick | Your hand becomes random cards | All ⚠️ |
| Limit | Only one random card type can be used each turn | 3+ ⚠️ |
| Trick Tax | Each card played costs 100 coins | 2+ ⚠️ |
| Last Call | Only an Overkill beats Femme; otherwise she drops to 6 below her max | ❓ |
| Demon's Decree | Femme's drinks lower her intoxication | ❓ |
| Astaquila | Halves Femme's intoxication and serves that amount as a drink 🟢 | 4, or 3 with the Goddess Fragment 🟢 |
| Femme's Blessing | Your max drops by 10 if your drink is weaker than hers 🟢 | 4+ 🟢 |
| Hangover | Turns one of your cards into Bad Buzz 🟢 | 4+ 🟢 |

Effects without a 🟢 are ⚠️. One source disagrees about Last Call.

## 7. Coins

**Earned from ✅:** the drink combination each turn, winning or drawing, Overkills, discarding cards over your hand limit, and finding the bunny (50 coins 🟢).

**Spent on ✅:** Changes, swapping Femme's rules, and souls.

**Combination reward ⚠️:**

```text
(sum of the 3 ABVs + 5 per House Special) × match bonus, rounded down
match bonus: 1.5 if two ABVs match, 2 if all three match
```

Example: 9 + 1 + 1 = 11, × 1.5 = 16 coins. Riskier lineups pay more.

❓ Exact payouts for wins and Overkills weren't found.

## 8. Souls: upgrades (54)

Blue glowing objects around the bar after a win. Pay to "Swallow" one ✅.

| Type | Count | Price | Effect |
|---|---|---|---|
| Sin Souls | 35 (7 sins × 5) | 50 | I: adds the drink. II–IV: card to Lv 2, 3, MAX. V: drink appears more often next round 🟢 |
| Virtue Souls | 7 | 50 | +5 max each: Benevolent, Hopeful, Faithful, Just, Prudent, Courageous, Disciplined 🟢 |
| Lost Souls | 3 | 50, or 10 ⚠️ | Raise Check, Double-Fist and Cool Off together 🟢 |
| Cursed Souls | 3 | 10 🟢 | More max (+5 / +8 / +12 ⚠️). Found in the restroom mirror, one per loss. Holding all three changes an ending 🟢 |
| Key Souls | 2 | Free 🟢 | Silver and Golden: a story key and +1 hand size each |
| **One-round souls** | 4 | 50 🟢 | See below |

One-round souls 🟢:

- **Blessed:** one more starting card, and cards need 3 less intoxication
- **Drunkard's:** +6 max
- **Miser's:** double coins
- **Intolerant:** one more free Change each turn

## 9. Player level

All intoxication you drink becomes XP, **win or lose** ✅. It is separate from story level and caps at 20.

| Player level | Reward |
|---|---|
| Every level | +1 max intoxication (15 at Lv 1, 34 at Lv 20) 🟢 |
| 2 | Hand size 3, up from 2 🟢 |
| 3 | 1 candle ✅ |
| 6 | 2 candles, and start each match with 1 card ✅ |
| 10 | 3 candles ✅ |
| 15 | Start each match with 2 cards ✅ |

Hand size keeps growing, reportedly 4 at Lv 6, 5 at Lv 11, 6 at Lv 16 and 7 at Lv 20 ⚠️. Level 20 takes 125 XP on Normal, or 191 on a harder setting ⚠️.

## 10. Story

| Level | Femme's max, rounds 1 / 2 / 3 ⚠️ | What happens 🟢 |
|---|---|---|
| 1 | 6 / 12 / 18 | Three wins: Silver Key at the wall mirror |
| 2 | 36 / 42 / 48 | Three wins: Golden Key at the same mirror |
| 3 | 66 / 72 / 78 | Femme swallows both keys; three wins get them back |
| 4 | 108 / 138 / 168 | Final choice: Close Hell or Keep Toasting |

### Exploring 🟢

- **After a win:** walk the bar to find souls, notes, paintings, the wall mirror and Femme's room behind the counter. Sit on the stool to talk to Femme and play again.
- **After a loss with a candle:** you wake in the restroom, with its mirror, a painting and stairs back up.
- **Black bunny:** appears at random; gives 50 coins and a story hint.
- **Femme's room:** opens after an Overkill win from level 3.
- **Goddess Fragment:** the third key. Win any match in which you used Pukey Kiss.

### 99 Showdowns in Hell

- Unlocked by the PARADISE LOST ending 🟢.
- You start at player level 1 with 300 coins, 15 max and no candles ⚠️.
- Pay 400 coins to skip 5 rounds, or 800 to skip 10 🟢.
- Femme's max by round 99 is reported as 258 or 387 ⚠️.

## 11. Endings (11)

| Ending | Type ✅ | How 🟢 |
|---|---|---|
| Perdition | Bad | Lose with no candles |
| Darling Died | Bad | Lose by Overkill with a candle left, then a 50% chance to fall on the stairs |
| Lussuria | Bad | Visit Femme's room three times |
| Pandora's Box | Bad | Find three paintings in order: Femme's room, restroom, by the armor |
| Self-Pollution | Bad | Lower your own max to 0 with Cool Off |
| Cocytus | Bad | Win level 3, then open the door holding all 3 Cursed Souls |
| Behold, Hell Is Within You | Bad | Choose to close Hell without the Fragment, or choose to fear reality |
| Riveder le Stelle | True? | Win level 3, then open the door with fewer than 3 Cursed Souls |
| Goddess Regained | True | Win level 4, choose Close Hell |
| Paradise Lost | Happy | Win level 4, choose Keep Toasting |
| A Toast to Hell | Happy | Clear round 99 |

Many endings come from losing or misusing a card, so failure still reveals something new.

## 12. What players and reviewers said

- **Worked ⚠️:** Femme's personality, voice and animation; expressive hand animations; the music; tactical cards mixed with changing rules.
- **Didn't ⚠️:** shallow long-term depth, a lot of luck in which drinks appear, repeated voice lines, similar-feeling matches.
- **Player requests 🟢:** explain the rules in the game, warn that Cool Off lowers your max permanently, stop card text covering the cards, and allow undo after moving on to glass selection.

## 13. Roblox constraints ✅

From Roblox's content ratings page unless noted.

| Topic | Rule | What it means for us |
|---|---|---|
| Alcohol | Only allowed in **Restricted** games: age-verified 18+ players. Bars must be disclosed too | A real drinking theme cuts off most players, and you would need to be verified 18+ |
| Potions | Health or strength potions that don't mimic real drugs are not treated as drugs | A potion theme looks possible, but ❓ potions that act like alcohol aren't covered |
| Gambling | Playable gambling, including simulated, is banned. It means exchanging money, Robux or in-game items of value for a game of chance | Never let players wager coins or items. ❓ Check that coin rewards for risky lineups are fine |
| Sexual content | Not allowed. Romantic themes are only listed under Restricted | The original leans on both. Leave out the kiss, bedroom and one-night-stand parts |
| Vomiting | Counts as crude humor and must be disclosed | Allowed, but it can raise the rating |
| Paid items | Randomized rewards must follow the Randomized Virtual Items Policy | Sell cosmetics directly instead |

**Copying:** the developers cancelled their public demo partly over fears of imitations ✅. Clones reached Roblox within a week, and some were reportedly removed ⚠️. Use original characters, art, music, names, text and story, and change the card and rule set enough that it's our own game.

## 14. Still unknown

- How Femme chooses her glass
- Exact coins for wins and Overkills
- Cost and story level of several rules
- Exactly how many Demon's Liver cards Doping gives

Playing the game for an hour or two with notes would settle most of these.

## Sources

**Read directly**
- [Developer's strategy guide](https://steamcommunity.com/app/4150720/discussions/0/564801369037611572/)
- [Steam store page](https://store.steampowered.com/app/4150720/) and [patch notes and news](https://store.steampowered.com/feeds/news/app/4150720)
- Steam player guides: [drinks, cards and endings](https://steamcommunity.com/sharedfiles/filedetails/?id=3855809992), [100% achievements](https://steamcommunity.com/sharedfiles/filedetails/?id=3853075165), [cards](https://steamcommunity.com/sharedfiles/filedetails/?id=3853027718)
- [Roblox content ratings](https://create.roblox.com/docs/production/promotion/experience-guidelines)

**Search summaries only**
- Rules: [Drunken Goddess Guide](https://drunkengoddessguide.com/femmes-rules/), [pukeygoddess.wiki](https://pukeygoddess.wiki/femme-rules/), [Whisper of the House](https://www.whisperofthehouse.com/drunken-goddess-reflux/cards)
- Coins: [gameplay wiki](https://drunkengoddessreflux.org/wiki/gameplay/), [WikiTactics](https://drunkengoddess.wikitactics.com/drinks/)
- Souls and levels: [souls](https://goddessreflux.com/souls/), [beginner guide](https://drunken-goddess-reflux.com/beginner-guide/), [walkthrough](https://drunkengoddessguide.com/walkthrough/)
- 99 Showdowns: [meowdb](https://meowdb.com/db/drunken-goddess-reflux/99-showdowns-in-hell), [bo3.gg](https://bo3.gg/games/articles/drunken-goddess-reflux-99-showdowns-in-hell-how-to-unlock-it-what-a-loss-does-and-how-femme-scales)
- Reviews: [Metacritic](https://www.metacritic.com/game/drunken-goddess-reflux/), [Hardcore Gamer](https://hardcoregamer.com/review-drunken-goddess-reflux/), [Final Weapon](https://finalweapon.net/2026/12/14/drunken-goddess-reflux-indie-game-review/)
- Clones: [Dexerto](https://www.dexerto.com/gaming/drunken-goddess-reflux-is-already-being-cloned-on-roblox-after-devs-copying-fears-3436451/), [GameTips](https://gametips.news/news/drunken-goddess-reflux-already-has-copycats-on-roblox)
