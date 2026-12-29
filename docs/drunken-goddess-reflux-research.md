# Drunken Goddess Reflux: mechanics research

Reference notes for designing an original Roblox game with a similar feel. Researched 2026-12-29.

**How far to trust this.** It was compiled from search summaries of fan wikis, guides, reviews and Roblox policy pages. The pages themselves were not opened, and nobody has checked the numbers in the game.

- ✅ several sources agree
- ⚠️ one source, or sources conflict
- ❓ unknown, or my own inference

## 1. Overview

| | |
|---|---|
| Premise | Shot-glass Russian roulette against Femme Soule, the demon of alcohol, in Pandemonium, a bar in Hell. Lose and you become her companion. |
| Genre | Single-player card and luck duel with light roguelike progression |
| Developer / publisher | Alliance Arts and WHO YOU / Alliance Arts |
| Release | December 8, 2026, Steam, $4.99 |
| Japanese title | Pukey Goddess Shot Trick |
| Length | About 2–3 hours to a first ending ⚠️ |
| Reception | 96% positive on Steam, Metascore 80 from 9 reviews. Sales reports range from 2 to 3 million+ after two weeks. |

**The hook:** being drunk is both your health bar and your power bar. Stronger cards need higher intoxication, but reaching your limit loses the match.

## 2. Structure

```text
Story (4 levels)
└─ Level: win 3 matches to clear
   └─ Match ("showdown"): repeat turns until someone reaches their max
      └─ Turn: 3 glasses, you drink one, Femme drinks another
   └─ Between matches: explore the bar, find and buy souls, talk to Femme
After the story: 99 Showdowns in Hell
```

## 3. How a turn works

1. **Lineup.** Three drinks are shown with their strengths (ABV).
2. **Lock In or Change.** Lock In accepts the lineup. Change rerolls it. The first Change each turn is free ✅. Later ones cost coins: a base of 50, each costing one step more than the last, resetting next turn ⚠️.
3. **Shuffle.** The glasses are mixed. You know which three strengths are on the table, but not which glass is which ✅.
4. **Cards.** Play any cards you qualify for. Some send you straight to glass selection, so they must be played last ✅.
5. **Choose.** You pick first, then Femme takes one of the other two (most sources; ⚠️ some differ).
6. **Drink.** Each drink's ABV is added to that drinker's intoxication.
7. **Check for a win.** If nobody has hit their max, a new turn starts.

❓ How Femme chooses her glass (random, or weighted by difficulty) is not documented.

### Winning and losing

| Result | Condition |
|---|---|
| Win | Femme reaches **or** passes her max while you stay below yours ✅ |
| Loss | You reach **or** pass your max. Landing on it exactly counts ✅ |
| Draw | Both reach max on the same turn; the match restarts ✅ |
| Overkill | Femme ends 10 or more over her max. Pays extra coins and opens story events ✅ |

A loss costs one candle (life). A loss with no candles left is the PERDITION game over. One source says your level and coins carry over ⚠️.

## 4. Drinks (12)

| Drink | ABV | How you get it |
|---|---|---|
| Hellmouth | 1 | Start |
| Hellquila | 5 | Start |
| Water | −3 (never below 0) | Water Chaser or Armageddon rule, or Heaven or Hell card |
| Hellspirytus | 9 | Hellspirytus or Armageddon rule, or Heaven or Hell card |
| Astaquila | Femme's intoxication after it is halved | Astaquila rule |
| Lucifabsinthe | 1 | Prideful Soul I |
| Belphemead | 1 | Slothful Soul I |
| Asmoretto | 1 | Lustful Soul I |
| Satavodka | 5 | Wrathful Soul I |
| Mammotreau | 5 | Greedy Soul I |
| Leviavit | 5 | Envious Soul I |
| Beelzebourbon | 5 | Gluttonous Soul I ❓ (name inferred) |

The last seven are **House Specials**. Drinking one gives you its matching card.

## 5. Cards ("Drunken Deception", 12)

- Each card needs a **minimum intoxication**. It is a threshold, not a cost, so nothing is spent ✅.
- Cards have four levels (1, 2, 3, MAX). How drunk you are decides which unlocked level you get ⚠️.
- Usual thresholds are **2 / 14 / 26 / 38** ✅. Check and Doping use **1 / 13 / 25 / 37** ⚠️.
- You can play several cards per turn if you meet their thresholds ⚠️.

| Card | Source | Effect | Upgrades |
|---|---|---|---|
| **Check** | Basic | Reveals a glass | Adds a chance to reveal another: 30%, 60%, then 90% ⚠️ |
| **Cool Off** | Basic | −8 intoxication, but also −3 max | Max penalty falls to −2, then −1. MAX may heal 10 ⚠️ |
| **Double-Fist** | Basic | You drink two glasses. Goes straight to selection | Chance to halve their ABV: 10%, 25%, 50% ⚠️ |
| **Heaven or Hell** | Lucifabsinthe | A coin flip turns one glass into Water (−3) or Hellspirytus (9) | Coin spins slower, so it can be timed: 50%, 25%, 10% speed ✅ |
| **Bell of Confusion** | Belphemead | Femme drinks two glasses | Fail chance falls: 30%, 10%, then never. Its thresholds conflict ⚠️ |
| **Breakthrough** | Satavodka | Smashes a glass and skips your turn | Gives Check cards: 50% chance, 1, then 2 ⚠️ |
| **Demon's Blessing** | Mammotreau | Multiplies one glass's ABV | ×2, ×3, ×4, ×5 ✅ |
| **Resetting Shot** | Leviavit | Swaps your hand for new cards | Per-level details conflict ⚠️ |
| **Pukey Kiss** | Asmoretto | Sends all intoxication you gain this turn to Femme. Your hand is empty after the next draw | Needs your max −4, rising to max −1. Adds Check cards ⚠️ |
| **Doping** | Beelzebourbon ❓ (by elimination) | Gives one Demon's Liver per glass you drink | Better Demon's Liver |
| **Demon's Liver** | From Doping | While held, reduces ABV you take by 1–4. Lasts about two turns ⚠️ | |
| **Bad Buzz** | ❓ | A status card; effect not found | |

## 6. Femme's Deception: changing rules (15)

Every **third glass Femme drinks**, she proposes a rule. Accept it, or pay **100–350 coins** to change it ✅. Up to two can be active at once ⚠️.

| Rule | Effect |
|---|---|
| Double | ABV, coins earned and spent, and progress to the next rule are doubled |
| Triple | ABV and coins are tripled; another rule comes next turn |
| Hellspirytus | Adds Hellspirytus (9) to the drinks ❓ (inferred) |
| Water Chaser | Adds Water (−3) to the drinks |
| Armageddon | Only Water and Hellspirytus are poured |
| Sudden Death | Only drinks of ABV 5 or more are poured |
| Brain Fog | Every card needs +20 intoxication |
| Chaos Trick | Every card in your hand becomes a random one |
| Limit | Only one random type of card can be used this turn |
| Trick Tax | Each card played costs 100 coins |
| Last Call | Only an Overkill beats Femme; otherwise she resets to her max −6 |
| Demon's Decree | Femme's drinks lower her intoxication instead of raising it |
| Astaquila | Halves Femme's intoxication and adds Astaquila with that ABV |
| Femme's Blessing | Your max drops by 10 unless your drink is stronger than hers |
| ❓ 15th rule | Not identified |

Tougher rules unlock at later story levels; sources disagree on which level gets which.

## 7. Coins

**Lineup reward ⚠️ (detailed formula from one source, partly matched by another):**

```text
(sum of the 3 ABVs + 5 per House Special) × match bonus, rounded down
match bonus: 1.5 if two ABVs match, 2 if all three match
```

Example: Hellspirytus, Hellmouth, Hellmouth = (9 + 1 + 1) × 1.5 = 16 coins.

- **Also earned from:** match wins, Overkills, discarded extra cards and hidden finds. Exact amounts not found.
- **Spent on:** Changes, changing Femme's rules, souls and Trick Tax.

This makes risky lineups pay more, so a safe reroll has a real price.

## 8. Souls: permanent upgrades (54)

Found while exploring between matches, then bought and swallowed.

| Type | Count | Price | Effect |
|---|---|---|---|
| Sin Souls | 35 (7 sins × 5 tiers) | 50 | I: unlocks the drink and card. II–IV: card levels 2, 3, MAX. V: that drink appears more often |
| Virtue Souls | 7 | 50 | +5 max intoxication each: Benevolent, Hopeful, Faithful, Just, Prudent, Courageous, Disciplined |
| Lost Souls | 3 | 50 or 10 ⚠️ | Raise Check, Cool Off and Double-Fist to levels 2, 3, MAX |
| Cursed Souls | 3 | 10 | +5, +8, +12 max intoxication, but tied to bad endings ⚠️ |
| One-round souls | 4 | 50 | Drunkard's: +6 max next round. Blessed: more starting cards next round. Miser's: more coins ❓. Fourth not found |
| Key Souls | 2 | Free | Silver and Golden: a key and +1 hand size each |

## 9. Player level

Drinking gives XP. Player level is separate from story level.

| Reward | When |
|---|---|
| Max intoxication | 15 at level 1, +1 per level, 34 at level 20 ✅ |
| Hand size | 2 at start, 3 at Lv 2, 4 at Lv 6, 5 at Lv 11, 6 at Lv 16, 7 at Lv 20 ⚠️ |
| Candles (lives) | Lv 3, 6 and 10 ✅ |
| Starting cards | 1 at Lv 6, 2 at Lv 15 ⚠️ |
| XP to level 20 | 125 on Normal, 191 on Hard ⚠️ |

## 10. Story levels

| Level | Femme's max (matches 1 / 2 / 3) ⚠️ | Notable event |
|---|---|---|
| 1 | 6 / 12 / 18 | Silver Soul and Key at the wall mirror |
| 2 | 36 / 42 / 48 | Golden Soul and Key at the same mirror |
| 3 | 66 / 72 / 78 | Femme swallows both keys; the exit door can end the story early |
| 4 | 108 / 138 / 168 | Final choice: Close Hell or Keep Toasting |

- **Exploring:** the bar includes a wall mirror, a restroom with a painting and stairs, an exit door and Femme's private room. Overkill wins are linked to the private room.
- **Goddess Fragment (third key):** use Pukey Kiss and win that same match.

### 99 Showdowns in Hell

- Unlocks after the PARADISE LOST ending.
- Start at player level 1 with 300 coins, 15 max and no candles. One loss ends the run ⚠️.
- Tip 400 coins to skip 5 rounds, or 800 to skip 10 ✅.
- Femme's max grows to 258 or 387 by round 99, depending on the source ⚠️.

## 11. Endings (11)

| Ending | Type | Trigger |
|---|---|---|
| Perdition | Bad | Lose with no candles left |
| Lussuria | Bad | Enter Femme's private room three times |
| Pandora's Box | Bad | Interact with the box ⚠️ |
| Cocytus | Bad | Open the door holding all three Cursed Souls |
| Behold, Hell Is Within You | Bad | Try to close Hell without the Fragment, or choose to fear reality |
| Self-Pollution | Bad | Use Cool Off until your max reaches 0 |
| Darling Died | Bad | Lose by Overkill with a candle left, then fall on the restroom stairs ⚠️ |
| Riveder le Stelle | "True?" | Leave through the door with fewer than 3 Cursed Souls ⚠️ |
| Goddess Regained | True | All three keys, clear Level 4, Close Hell |
| Paradise Lost | Happy | Same route, Keep Toasting |
| A Toast to Hell | Happy, secret | Clear round 99 |

## 12. What reviewers said

- **Worked:** Femme's personality, voice and animation; the player's expressive hands; the music; tactical cards mixed with changing rules; losses that still feel entertaining.
- **Didn't:** shallow long-term depth, too much luck in which drinks appear, repeated voice lines, and matches that blur together on the way to the best endings.

## 13. Roblox constraints

**Alcohol**
- Roblox's creator docs put alcohol under the **Restricted** label: players must be age-checked 18+, and so must the creator.
- The label must be granted **before** the content is added, and the questionnaire must disclose alcohol.
- An original fictional theme (cursed potions, poison, hot sauce, slime) could reach a wider audience. ❓ I found no official ruling on potions that behave like alcohol, so avoid drunk-style effects and wording and check the questionnaire first.

**Gambling**
- Playable gambling, including simulated gambling, is banned. Coins here are earned and spent, not wagered. Keep it that way, and never sell random outcomes for Robux without checking the paid random item rules.

**Copying**
- Clones appeared on Roblox within a week of release, and some have reportedly been removed. The developers had already cancelled a demo over cloning fears.
- Use original characters, art, music, names, card text and story. The general loop of hidden glasses and rising risk is a starting point; the exact card and rule set should be our own.

## 14. Open questions

- How Femme picks her glass
- Bad Buzz's effect, the 15th rule and the fourth one-round soul
- Exact coin payouts for wins and Overkills
- Resetting Shot and Bell of Confusion values per level
- Which rules appear at which story level

The quickest way to settle these is the Steam guides below, or an hour of playing with notes.

## Sources

- **Steam guides:** [cards](https://steamcommunity.com/sharedfiles/filedetails/?id=3853027718), [drinks, cards and endings](https://steamcommunity.com/sharedfiles/filedetails/?id=3855809992), [100% achievements](https://steamcommunity.com/sharedfiles/filedetails/?id=3853075165)
- **Turns and rules:** [Wikily](https://wikily.gg/drunken-goddess-reflux/rules), [fan rules guide](https://drunkengoddessreflux-guide.wiki/guides/drunken-goddess-reflux-rules), [how to play](https://drunkengoddess.org/guides/start/how-to-play/), [all 15 rules](https://drunkengoddessguide.com/femmes-rules/)
- **Cards:** [Destructoid](https://www.destructoid.com/all-cards-and-their-effects-in-drunken-goddess-reflux/), [Whisper of the House](https://www.whisperofthehouse.com/drunken-goddess-reflux/cards), [guidexon](https://guidexon.com/drunken-goddess-reflux-all-cards-effects/), [WikiTactics](https://drunkengoddess.wikitactics.com/cards/)
- **Drinks and coins:** [WikiTactics](https://drunkengoddess.wikitactics.com/drinks/), [Showgamer](https://showgamer.com/en/guides/9308-vse-napitki-v-drunken-goddess-reflux-krepost-karty-i-effekty), [gameplay wiki](https://drunkengoddessreflux.org/wiki/gameplay/)
- **Souls and levels:** [souls](https://goddessreflux.com/souls/), [levels](https://drunkengoddessguide.com/levels/), [beginner guide](https://drunken-goddess-reflux.com/beginner-guide/), [walkthrough](https://drunkengoddessguide.com/walkthrough/)
- **99 Showdowns:** [bo3.gg](https://bo3.gg/games/articles/drunken-goddess-reflux-99-showdowns-in-hell-how-to-unlock-it-what-a-loss-does-and-how-femme-scales), [meowdb](https://meowdb.com/db/drunken-goddess-reflux/99-showdowns-in-hell)
- **Endings:** [allthings.how](https://allthings.how/drunken-goddess-reflux-endings/), [Game Rant](https://gamerant.com/drunken-goddess-reflux-all-endings-how-get-them/)
- **Reviews and facts:** [Metacritic](https://www.metacritic.com/game/drunken-goddess-reflux/), [Hardcore Gamer](https://hardcoregamer.com/review-drunken-goddess-reflux/), [Final Weapon](https://finalweapon.net/2026/12/14/drunken-goddess-reflux-indie-game-review/), [Wikipedia](https://en.wikipedia.org/wiki/Drunken_Goddess_Reflux), [PC Gamer on sales](https://www.pcgamer.com/games/strategy/after-cancelling-its-planned-demo-over-ai-cloning-fears-drunken-goddess-reflux-sells-more-than-3-million-copies-in-just-2-weeks/)
- **Roblox:** [content maturity and compliance](https://create.roblox.com/docs/production/promotion/experience-guidelines), [content maturity labels](https://en.help.roblox.com/hc/en-us/articles/8862768451604-Content-Maturity-Ratings), [Dexerto on clones](https://www.dexerto.com/gaming/drunken-goddess-reflux-is-already-being-cloned-on-roblox-after-devs-copying-fears-3436451/)
