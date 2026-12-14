# Psych Study Arcade

Pixel-art study games for intro psychology: chapters 1, 2, 3, 6-11, 15 and 16. You are a therapist, and your patient has a temper.
Right answers keep them calm. Every miss makes them angrier, until they turn into a monster and attack you.

| Game | How it plays |
|---|---|
| **Therapy Session** | Type the answer, crack the key word letter by letter, or pick it. Five right answers and a patient leaves happy. Missed questions come back. |
| **Walk-In Clinic** | Survival. Patients keep coming and get touchier. One attack ends the run. Accurate answers earn 50-500 points. |
| **Mind Map** | Find the answer on a map of the chapter's key words. |
| **Word Cracker** | Guess the hidden word from a clue, with colored letter feedback. |
| **Head-to-Head** | Multiplayer quiz race. |
| **Therapy Race** | Multiplayer. Everyone calms their own line of patients. First to calm them all wins. |

Pick a chapter, or **Pick several** to mix them. The single-player games run entirely in the browser, and progress is saved in your own browser only.

### The temper

Calm, uneasy, annoyed, furious, berserk: four misses and the patient attacks. Remembering the answer or cracking the key word calms
them by one step. Picking from the choices only keeps them where they are.

## Multiplayer

### Online

Play with nothing to install: <https://oyflo.github.io/psych-study-arcade/>. One player presses **Create a room** and sends the link.

- The room runs in the host's browser. If the host leaves, closes or reloads the tab, the room closes for everyone.
- A room holds up to 8 players.
- Browsers connect to each other directly, so people in a room can see each other's IP address. Play with people you know.
- Some school, work and mobile networks block direct connections, and there is no relay to fall back on.
- Finding each other uses [PeerJS](https://peerjs.com) (loaded from cdnjs) and its free public server, plus public STUN servers
  from Google and Cloudflare. They are only contacted when someone creates or joins an online room.
- Games are for fun, not for grades: typed answers are checked by each player's own page.

### On one Wi-Fi

Double-click **Start Server.command** on a Mac, or run `python3 server.py` (it needs Python 3). Everyone opens the "Others join at" address it
prints and joins with the 4-letter code. A room holds up to 30 players. If others can't connect on a recent Mac, turn on your terminal app
under System Settings > Privacy & Security > Local Network, then restart the server.

### Therapy Race

Typing the answer earns 300 points, the key word 200 and picking it 100. Every 500 points a patient leaves happy and the next one comes in.
Four misses and yours attacks: you lose what you earned with that patient. The host picks 2, 3, 5 or 10 patients.

## How it fits together

| File | Job |
|---|---|
| `office.js` | The picture: the office, the therapist and the patients. |
| `chapters.js` | Mixes several chapters into one set, for every game. |
| `modes/vs.js` | The multiplayer screens. Talks to a room through an adapter from `net.js`. |
| `net.js` | The adapters: `server.py` over HTTP, hosting in this browser, or joining another browser. |
| `engine.js` | The room rules for online play. A port of `server.py`: change the rules in both. |
| `server.py` | The room rules for play on one Wi-Fi. |
| `data/` | The questions, one file per chapter. The format is in `data/SCHEMA.md`. |

Inspired by the mechanics of farflung.game, Wordle and krillion.io. Not affiliated with any of them.
