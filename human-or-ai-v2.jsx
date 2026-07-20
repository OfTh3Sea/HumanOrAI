import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════
// HUMAN OR AI? — an OfTh3Sea game
// v2: 8 questions per round, difficulty ramps up, save & continue,
// highlighted tells, and counterpart examples after every answer.
//
// NOTE FOR MERISSA: Rounds 1–5 are written (40 prompts). The engine
// already supports 10 rounds — just add more round objects to ROUNDS.
// Before publishing, swap "human" samples for genuinely human writing
// (yours, your kids' dictated stories, friends' texts with permission).
//
// Text markup: phrases wrapped in « » get underlined in the reveal.
// ═══════════════════════════════════════════════════════════════════

const ROUNDS = [
  {
    name: "Warm-up",
    level: "Easy",
    items: [
      {
        cat: "Social media post",
        text: "Success isn't about working harder — «it's about working smarter». «It's not the hours you put in, it's what you put into the hours.» Remember: «growth isn't linear, progress isn't perfect», and every setback is a setup for a comeback.",
        answer: "ai",
        reliable: true,
        tell: "Stacked symmetry. Three tidy \u201cit's not X, it's Y\u201d constructions in a row is a classic AI rhythm. Humans usually break their own pattern before the third one.",
        alt: "\u201cworked 12 hours today and accomplished absolutely nothing. gonna try 6 tomorrow and see if the results are the same\u201d",
      },
      {
        cat: "Text message",
        text: "ok so update. the parking lot by the hyvee «smelled EXACTLY like the pool locker room from 4th grade» and now i can't stop thinking about mrs. dolan's whistle. «anyway got the milk»",
        answer: "human",
        reliable: true,
        tell: "Useless specificity. A detail this pointless and this concrete \u2014 then a hard swerve back to the errand \u2014 is how real memories actually behave.",
        alt: "\u201cQuick update: the store smelled unusual today \u2014 funny how scents can bring back childhood memories! Milk acquired. \u2705\u201d",
      },
      {
        cat: "Customer service reply",
        text: "Thank you for reaching out! «I completely understand your frustration», and «I sincerely apologize for any inconvenience this may have caused». Please know that your satisfaction is «our top priority».",
        answer: "ai",
        reliable: true,
        tell: "The apology formula stack: understand \u2192 apologize \u2192 priority, with zero mention of what actually went wrong or what happens next.",
        alt: "\u201cUgh, that's on us \u2014 sorry. Refund's on the way, should hit your account by Friday.\u201d",
      },
      {
        cat: "Story by a 5-year-old",
        text: "Once there was a dog and he was a police dog but also he could drive the boat. «The bad guy was a sandwich.» The end is that «everybody went to my birthday».",
        answer: "human",
        reliable: true,
        tell: "Real kid logic. AI imitating a child keeps the plot coherent underneath the silliness. Actual five-year-olds abandon the plot entirely and end at their own birthday.",
        alt: "\u201cOnce upon a time, a brave police dog learned that even sandwiches deserve kindness. They all became friends and celebrated together!\u201d",
      },
      {
        cat: "Product description",
        text: "Introducing the ultimate solution for «busy professionals and families alike». This «sleek, versatile» organizer «seamlessly integrates» into any lifestyle, «effortlessly combining» form and function.",
        answer: "ai",
        reliable: true,
        tell: "Adverb gloss: \u201cseamlessly,\u201d \u201ceffortlessly\u201d \u2014 plus an audience so broad it includes everyone alive. Nothing specific enough to be checked.",
        alt: "\u201cIt's a decent organizer. Holds my junk, doesn't tip over, looks fine on the counter.\u201d",
      },
      {
        cat: "Voicemail transcript",
        text: "Hey it's me, um, call me back \u2014 «not about the thing from before, a different thing». «Okay bye. Wait \u2014» no, that's it. Bye.",
        answer: "human",
        reliable: true,
        tell: "Self-interruption and \u201cthe thing\u201d \u2014 references that only work because both people share context. AI tends to spell things out.",
        alt: "\u201cHi! Just leaving a quick message \u2014 please call me back when you get a chance regarding a new matter. Thanks so much!\u201d",
      },
      {
        cat: "Work email",
        text: "«I hope this email finds you well.» I wanted to «touch base» and «circle back» regarding our previous conversation, and to «gently follow up» on potential next steps.",
        answer: "ai",
        reliable: true,
        tell: "Four politeness rituals, zero content. An entire email of throat-clearing with no actual question is a strong machine signal.",
        alt: "\u201cHey \u2014 any word on the contract? Client's asking.\u201d",
      },
      {
        cat: "Tweet",
        text: "my toddler just called the moon «\u201cthe night's doorbell\u201d» and honestly «poets are done, pack it up»",
        answer: "human",
        reliable: true,
        tell: "Reported kid-speech plus a throwaway exaggeration. The joke doesn't explain itself \u2014 AI usually can't resist adding a little bow on the end.",
        alt: "\u201cChildren have such a beautiful way of seeing the world \u2014 my toddler just called the moon 'the night's doorbell.' Pure poetry! \ud83c\udf19\u201d",
      },
    ],
  },
  {
    name: "Everyday messages",
    level: "Easy",
    items: [
      {
        cat: "Grocery note",
        text: "eggs, the GOOD tortillas «(green bag not blue bag DO NOT get blue bag)», something for lunches idk, «ask me before buying salmon again»",
        answer: "human",
        reliable: true,
        tell: "Household history leaking through: the blue-bag incident, the salmon incident. Lists written by real people carry grudges.",
        alt: "\u201cShopping list: eggs, tortillas (green package), assorted lunch items, salmon (optional \u2014 confirm first).\u201d",
      },
      {
        cat: "Recipe intro",
        text: "«Whether you're a busy parent looking for a quick weeknight dinner or a seasoned home chef» seeking to elevate a classic, this «versatile one-pan wonder» delivers rich flavors «the whole family will love».",
        answer: "ai",
        reliable: true,
        tell: "The \u201cwhether you're A or B\u201d opener that tries to include every possible reader. Real recipe writers tell you about the dish \u2014 or their grandmother.",
        alt: "\u201cMy grandma made this every Sunday and never once measured anything. Here's my best guess at what she was doing.\u201d",
      },
      {
        cat: "Product review",
        text: "Blender works fine but the little rubber ring under the blade «collects spinach in a way I can only describe as personal». Three stars. Would be five if I didn't have to «perform surgery every Tuesday».",
        answer: "human",
        reliable: true,
        tell: "A petty, specific grievance with a joke that isn't trying too hard. \u201cIn a way I can only describe as personal\u201d is a risk AI rarely takes unprompted.",
        alt: "\u201cGreat blender overall! One minor note: the blade assembly can trap leafy greens, so cleaning requires a little extra care. Four stars!\u201d",
      },
      {
        cat: "Morning post",
        text: "\u2600\ufe0f Rise and shine! «There's no better way to start the day than with gratitude and a fresh cup of coffee.» «Remember: every sunrise is a new beginning!»",
        answer: "ai",
        reliable: true,
        tell: "Greeting-card sentiment with an exclamation quota. No actual morning occurred in this post \u2014 no burnt toast, no traffic, no evidence of a life.",
        alt: "\u201ccoffee #3 and the sun is being extremely loud this morning\u201d",
      },
      {
        cat: "Work email",
        text: "Sorry for the delay \u2014 «the baby ate my keys. Not a metaphor.» Draft attached; «ignore page 4, I don't know what happened there».",
        answer: "human",
        reliable: true,
        tell: "Confessing a flaw in your own attachment (\u201cignore page 4\u201d) is deeply human. AI-drafted emails don't undermine their own work.",
        alt: "\u201cApologies for the delay! Please find the draft attached. Let me know if you have any questions or feedback on any section.\u201d",
      },
      {
        cat: "Dating bio",
        text: "Adventurer at heart with a passion for «making memories» and «living life to the fullest». Equally comfortable «hiking a mountain trail or enjoying a cozy night in». Let's «see where this journey takes us»!",
        answer: "ai",
        reliable: true,
        tell: "Every phrase could describe anyone. \u201cHiking OR cozy night in\u201d covers all humans who exist. Nothing here could be disproven.",
        alt: "\u201cI have strong opinions about gas station snacks and I will teach your dog to high-five.\u201d",
      },
      {
        cat: "Sports text",
        text: "we lost 11-2 but Deacon «touched the ball on purpose this time» so honestly? «season highlight»",
        answer: "human",
        reliable: true,
        tell: "Only a real parent celebrates \u201ctouched the ball on purpose\u201d during an 11-2 loss. The bar is specific, low, and loved.",
        alt: "\u201cTough game today \u2014 final score 11-2. But the kids showed great effort and heart, and that's what really counts! \u26be\u201d",
      },
      {
        cat: "Thank-you note",
        text: "Thank you so much for the thoughtful gift! It truly «means the world to me», and I feel «so incredibly blessed» to have you in my life. Your kindness «never ceases to amaze me».",
        answer: "ai",
        reliable: true,
        tell: "Three superlative formulas, and the gift itself is never mentioned. Real gratitude usually names the thing.",
        alt: "\u201cYou didn't have to do that and I'm obsessed with it. The candle is already half gone.\u201d",
      },
    ],
  },
  {
    name: "Stories & school",
    level: "Medium",
    items: [
      {
        cat: "Bedtime story ending",
        text: "And so Luna the owl learned that «being different was her greatest strength». From that day on, she «embraced her uniqueness», and the forest «was never the same again».",
        answer: "ai",
        reliable: true,
        tell: "The moral is announced instead of felt, and the arc closes perfectly. Human bedtime stories end because someone fell asleep, not because the theme resolved.",
        alt: "\u201cThe owl was weird and the other birds said so, and she said 'so what' and ate a mouse. Goodnight.\u201d",
      },
      {
        cat: "Journal entry",
        text: "Tuesday. «Nothing happened but it felt like a lot.»",
        answer: "human",
        reliable: true,
        tell: "A compressed contradiction that doesn't explain itself. AI journal entries almost always unpack the feeling; humans sometimes just leave it there.",
        alt: "\u201cTuesday: A quiet day on the surface, but sometimes the quiet days give us the most to reflect on.\u201d",
      },
      {
        cat: "History paragraph",
        text: "The Renaissance was «a transformative period» that «shaped the modern world in countless ways». Artists and thinkers alike «pushed the boundaries» of what was possible, «leaving a legacy that endures to this day».",
        answer: "ai",
        reliable: true,
        tell: "Sweeping claims, zero checkable facts. Not one name, date, painting, or invention survives contact with this paragraph.",
        alt: "\u201cThe Renaissance gave us perspective drawing, double-entry bookkeeping, and at least three Ninja Turtles.\u201d",
      },
      {
        cat: "Recipe note",
        text: "Bake 25 min. «Mine took 34 because my oven lies.» Start checking at 20 «if your oven also lies».",
        answer: "human",
        reliable: true,
        tell: "Accusing an appliance of dishonesty \u2014 twice \u2014 is lived experience talking. The advice comes from a specific kitchen, not a test kitchen.",
        alt: "\u201cBake for 25 minutes. Note: oven temperatures vary, so begin checking for doneness around the 20-minute mark.\u201d",
      },
      {
        cat: "Poem",
        text: "The morning light «breaks gently through the trees», / A «whispered promise» carried on the breeze, / And in that glow, «all worries drift away» \u2014",
        answer: "ai",
        reliable: true,
        tell: "Perfect meter, stock images, emotions with no owner. Nothing in it could only have been seen by one particular person on one particular morning.",
        alt: "\u201c6am. The dog stares. / The light does the thing on the wall / it only does in October.\u201d",
      },
      {
        cat: "Book review",
        text: "I didn't like a single person in this book and «I couldn't stop reading it». Five stars, «I feel sick».",
        answer: "human",
        reliable: true,
        tell: "Contradiction held without resolving it \u2014 loved the book, feels ill, five stars anyway. AI reviews want their feelings to be consistent.",
        alt: "\u201cWhile the characters are deeply flawed, the compelling narrative kept me turning pages. A challenging but rewarding read \u2014 five stars.\u201d",
      },
      {
        cat: "Parenting tip",
        text: "Remember, «every child develops at their own pace»! The key is to «create a safe, nurturing environment» where they feel «empowered to explore». «You've got this, mama!»",
        answer: "ai",
        reliable: true,
        tell: "A platitude sandwich with an engagement-bait sign-off. True, unfalsifiable, and useless \u2014 the signature flavor of generated advice.",
        alt: "\u201cThe pediatrician said 'he'll walk when he walks' and honestly that's the entire industry.\u201d",
      },
      {
        cat: "Weather complaint",
        text: "It's not even hot, it's just «personal». «The air has a grudge.»",
        answer: "human",
        reliable: true,
        tell: "Assigning motive to weather in seven words. AI can do whimsy when asked, but unprompted micro-absurdity like this leans strongly human.",
        alt: "\u201cWhat a scorcher out there today! Remember to stay hydrated and check on your elderly neighbors! \u2600\ufe0f\u201d",
      },
    ],
  },
  {
    name: "Getting sneaky",
    level: "Hard",
    items: [
      {
        cat: "School essay opening",
        text: "The Industrial Revolution changed society in many important ways. It transformed «how people worked, where they lived, and what they could buy». «In this essay, I will examine» three of the most significant changes.",
        answer: "human",
        reliable: false,
        tell: "Surprise \u2014 a real student wrote this. Formulaic structure is literally what school teaches. Accusing someone of using AI because their writing is \u201ctoo structured\u201d gets real kids in trouble. Style alone is not proof.",
        alt: "An AI version would look almost identical \u2014 which is exactly why teachers can't rely on vibes to catch it.",
      },
      {
        cat: "Product review",
        text: "Absolutely love this blender! «Sleek design, powerful motor, and incredibly easy to clean.» It has quickly become «an essential part of my morning routine». «Highly recommend»!",
        answer: "ai",
        reliable: false,
        tell: "All positives, zero specifics \u2014 that pattern leans AI. But plenty of real humans write reviews exactly this empty. Lean, don't conclude.",
        alt: "\u201cSmoothie every morning for 3 weeks. Loud enough to scare the cat but crushes frozen mango, which is all I ask.\u201d",
      },
      {
        cat: "LinkedIn post",
        text: "«Thrilled to announce» I've accepted a new position! «Grateful to everyone» who supported me «on this journey». Excited for «this next chapter».",
        answer: "human",
        reliable: false,
        tell: "A real person wrote this \u2014 because LinkedIn has trained humans to write like machines. When a genre has rigid conventions, individual voice disappears and detection falls apart.",
        alt: "An AI version would be word-for-word the same. On LinkedIn, everyone converges.",
      },
      {
        cat: "Text message",
        text: "omg yes totally!! «that works for me» \u2014 «see you then!» \ud83d\ude0a",
        answer: "ai",
        reliable: false,
        tell: "It was AI \u2014 but honestly, the only faint hint is how frictionless it is. Casual texting is now well within AI's range. This is a coin-flip zone.",
        alt: "\u201cyeah ok but if she brings the dog again I'm leaving early, fair warning\u201d",
      },
      {
        cat: "Nature paragraph",
        text: "Low tide pulled the bay back like a sheet, and the flats smelled of «iron and old rope»; a heron picked its way between the pools with «the boredom of a commuter».",
        answer: "human",
        reliable: false,
        tell: "Human \u2014 but only barely detectable. \u201cThe boredom of a commuter\u201d has the off-center specificity people produce, yet AI can land images like this too. Polished writing gives few footholds.",
        alt: "\u201cThe tide receded slowly, revealing glistening flats where a solitary heron moved gracefully between the shallow pools.\u201d",
      },
      {
        cat: "Nature paragraph",
        text: "The tide pool held its small world steady: anemones «closed like fists», a hermit crab dragging «its borrowed house» across the sand, the water so clear it seemed «less like a barrier than a lens».",
        answer: "ai",
        reliable: false,
        tell: "This was AI \u2014 and it's genuinely good. A skilled human produces sentences just like these. When prose is careful and polished, there is often no reliable tell at all.",
        alt: "\u201cPoked the anemone (sorry). It closed. The hermit crab wants nothing to do with any of us.\u201d",
      },
      {
        cat: "Apology text",
        text: "I'm really sorry \u2014 «I completely understand why you're upset», and «you have every right to feel that way». «I take full responsibility.»",
        answer: "ai",
        reliable: false,
        tell: "The validation formula leans AI \u2014 but therapy-speak has spread so widely that real people text exactly this now. Language trends erase tells fast.",
        alt: "\u201cI was a jerk and I knew it while I was doing it. I'm sorry. Can I call you?\u201d",
      },
      {
        cat: "Two-line poem",
        text: "I meant to water the plants all week. / «The cactus forgives me; the fern does not.»",
        answer: "human",
        reliable: true,
        tell: "Assigning two different moral characters to two houseplants \u2014 petty, specific, unexplained. This flavor of unprompted whimsy still leans reliably human. Enjoy this tell while it lasts.",
        alt: "\u201cA week of forgotten watering, / yet nature, patient teacher, forgives what we neglect.\u201d",
      },
    ],
  },
  {
    name: "Beyond the Tells",
    level: "Wisdom",
    beyond: true,
    items: [
      {
        cat: "Social media post",
        text: "ok this is gonna sound dumb but i «lowkey think my plant grows faster when i play it eminem»?? like «measurably»?? anyway",
        answer: "ai",
        reliable: false,
        tell: "The old tell was \u201ctypos and mess mean human.\u201d It's dead \u2014 AI fakes casual chaos on request. If you needed to know for real: check the account's history. One post is never enough evidence. A pattern over time is.",
        alt: "A human version could be identical. The words can't settle it \u2014 but a whole posting history sometimes can.",
      },
      {
        cat: "Professional email",
        text: "Hi Dana \u2014 attaching the revised budget. «Two changes since Friday»: printing costs came in lower, and I moved the venue deposit to March. «Flag anything that looks off» before Thursday.",
        answer: "human",
        reliable: false,
        tell: "Competent professional writing now reads as \u201cAI-polished,\u201d which is unfair to competent professionals. What actually resolves it here: you can reply and ask about the venue deposit. Real work has a person behind it who can answer follow-ups.",
        alt: "An AI draft would read nearly the same. The difference isn't the prose \u2014 it's that someone is accountable for the numbers.",
      },
      {
        cat: "Story opening",
        text: "The summer my sister stopped speaking, «our house learned a new kind of loud». Doors said what she wouldn't. «The kettle screamed for all of us.»",
        answer: "ai",
        reliable: false,
        tell: "Craft is no longer a human fingerprint \u2014 machines write beautifully now. So beauty can't be your test. What you can ask: who is the author, what's their body of work, what do they say about how they wrote it? Provenance, not polish.",
        alt: "A human author could absolutely have written this. That's why the question shifts from \u201chow good is it\u201d to \u201cwhere did it come from.\u201d",
      },
      {
        cat: "Tweet",
        text: "«Monday again» \ud83d\ude43",
        answer: "human",
        reliable: false,
        tell: "Two words and an emoji. There is no fingerprint here for anyone \u2014 human or machine. The real skill isn't guessing anyway; it's recognizing when there's simply not enough to go on and saying so.",
        alt: "Identical either way. \u201cNot enough evidence\u201d is a complete and correct answer.",
      },
      {
        cat: "Condolence message",
        text: "I keep thinking about how your mom «always sent everyone home with leftovers, no exceptions». «I'm so sorry.» I'm dropping off dinner Tuesday \u2014 «you don't have to come to the door».",
        answer: "ai",
        reliable: false,
        tell: "Sincerity can be synthesized \u2014 even the specific detail, even the gentle exit. What cannot be faked: whether the dinner actually shows up Tuesday. This is the whole lesson. Meaning lives in follow-through, not phrasing.",
        alt: "The human version isn't better words. It's the casserole on the porch.",
      },
      {
        cat: "Product review",
        text: "Bought this for my daughter's dorm. Survived one semester, «two moves, and something she refers to only as 'the incident'». Handle's a bit loose now but «it still works fine». Four stars.",
        answer: "human",
        reliable: false,
        tell: "Remember Round 1, where \u201c'the incident'\u201d-style specificity meant human? AI invents charming mystery details effortlessly now. If it mattered: a verified-purchase badge tells you more than any phrase in the text ever could.",
        alt: "An AI review could invent its own \u2018incident.\u2019 Fabricated specificity reads exactly like the real thing \u2014 so look outside the words for proof.",
      },
      {
        cat: "Journal entry",
        text: "Rained during the school run. Ellie counted «seventeen worms» on the sidewalk and «named the fat one Gerald». Late again. Worth it.",
        answer: "ai",
        reliable: false,
        tell: "AI invented Ellie, the worms, and Gerald \u2014 the exact \u201cuseless specificity\u201d that meant human back in Round 1. That's the arc of this whole game: the early tells degrade as quality rises. Only the parent knows if Gerald is real, which is the point.",
        alt: "A real parent's version would be indistinguishable. Detection can't reach inside someone's actual morning.",
      },
      {
        cat: "One last sentence",
        text: "«I wrote this sentence myself, and you still can't be sure.» That's the point.",
        answer: "human",
        reliable: false,
        tell: "A person really did write this. The final lesson: at the frontier, detection loses to disclosure. Ask where things came from. Reward people who are open about their process. And never, ever convict a real person on style alone.",
        alt: "There's an AI version of this sentence, and it's word-for-word identical. Which is exactly why honesty about process will matter more than any detector.",
      },
    ],
  },
];

// ——— Brand tokens (OfTh3Sea) ————————————————————————————————————
const C = {
  night: "#101E33",
  nightDeep: "#0A1524",
  seafoam: "#79DFC4",
  seafoamDim: "#3E7E70",
  star: "#F5D98B",
  blush: "#F2A9A0",
  fog: "#C6D3E3",
  ink: "#EAF2F1",
};

const LEVEL_COLOR = { Easy: "#79DFC4", Medium: "#F5D98B", Hard: "#F2A9A0", Expert: "#D9A9F2", Wisdom: "#D9A9F2" };

const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap');
.hoa-display { font-family: 'Baloo 2', system-ui, sans-serif; }
.hoa-body { font-family: 'Atkinson Hyperlegible', system-ui, sans-serif; }
@keyframes hoa-pop { 0% { transform: scale(.94); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
.hoa-pop { animation: hoa-pop .28s ease-out both; }
@media (prefers-reduced-motion: reduce) { .hoa-pop { animation: none; } }
`;

const SAVE_KEY = "hoa-progress-v2";

function Star({ style }) {
  return (
    <span aria-hidden="true" style={{ position: "absolute", color: C.star, opacity: 0.5, fontSize: 10, ...style }}>
      ✦
    </span>
  );
}

// Render sample text; after reveal, «marked» phrases get a wavy underline.
function SampleText({ text, revealed, answer }) {
  const parts = text.split(/«|»/);
  const markColor = answer === "ai" ? C.seafoam : C.blush;
  return (
    <p className="mt-2" style={{ fontSize: 17, lineHeight: 1.65 }}>
      {parts.map((p, i) =>
        i % 2 === 1 && revealed ? (
          <span
            key={i}
            style={{
              textDecoration: "underline wavy",
              textDecorationColor: markColor,
              textUnderlineOffset: 4,
              background: answer === "ai" ? "rgba(121,223,196,0.12)" : "rgba(242,169,160,0.12)",
              borderRadius: 4,
              padding: "0 2px",
            }}
          >
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </p>
  );
}

export default function HumanOrAI() {
  const [screen, setScreen] = useState("start"); // start | play | between | done
  const [roundIdx, setRoundIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [guess, setGuess] = useState(null);
  const [roundScore, setRoundScore] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [saved, setSaved] = useState(null); // {roundIdx, totalScore} | null
  const [saveMsg, setSaveMsg] = useState("");

  const totalItems = ROUNDS.reduce((n, r) => n + r.items.length, 0);
  const round = ROUNDS[roundIdx];
  const item = round.items[itemIdx];
  const answered = guess !== null;
  // In "Beyond the Tells" rounds, honesty scores: "unsure" is the wise answer.
  // A raw human/ai guess is treated as an overconfident call, even if it happens to match.
  const correct = answered && (round.beyond ? guess === "unsure" : guess === item.answer);
  const guessedRight = answered && guess === item.answer; // did their hunch match reality

  // Look for a saved game on load
  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get(SAVE_KEY);
        if (res && res.value) {
          const data = JSON.parse(res.value);
          if (data && data.roundIdx > 0 && data.roundIdx < ROUNDS.length) setSaved(data);
        }
      } catch (e) {
        // no save found — that's fine
      }
    })();
  }, []);

  const freshStart = () => {
    setRoundIdx(0);
    setItemIdx(0);
    setGuess(null);
    setRoundScore(0);
    setTotalScore(0);
    setScreen("play");
  };

  const resume = () => {
    if (!saved) return;
    setRoundIdx(saved.roundIdx);
    setTotalScore(saved.totalScore);
    setItemIdx(0);
    setGuess(null);
    setRoundScore(0);
    setScreen("play");
  };

  const pick = (g) => {
    if (answered) return;
    setGuess(g);
    const scores = round.beyond ? g === "unsure" : g === item.answer;
    if (scores) {
      setRoundScore((s) => s + 1);
      setTotalScore((s) => s + 1);
    }
  };

  const next = () => {
    setGuess(null);
    if (itemIdx + 1 < round.items.length) {
      setItemIdx(itemIdx + 1);
    } else if (roundIdx + 1 < ROUNDS.length) {
      setScreen("between");
    } else {
      clearSave();
      setScreen("done");
    }
  };

  const continueNextRound = () => {
    setRoundIdx(roundIdx + 1);
    setItemIdx(0);
    setRoundScore(0);
    setGuess(null);
    setScreen("play");
  };

  const saveAndExit = async () => {
    try {
      await window.storage.set(
        SAVE_KEY,
        JSON.stringify({ roundIdx: roundIdx + 1, totalScore })
      );
      setSaved({ roundIdx: roundIdx + 1, totalScore });
      setSaveMsg("Progress saved! Come back anytime.");
    } catch (e) {
      setSaveMsg("Couldn't save — but you can keep playing.");
    }
    setScreen("start");
  };

  const clearSave = async () => {
    try {
      await window.storage.delete(SAVE_KEY);
    } catch (e) {
      // nothing to clear
    }
    setSaved(null);
  };

  const shell = {
    minHeight: "100vh",
    background: `radial-gradient(1200px 600px at 80% -10%, ${C.night} 0%, ${C.nightDeep} 60%)`,
    color: C.ink,
    position: "relative",
    overflow: "hidden",
  };

  return (
    <div className="hoa-body" style={shell}>
      <style>{FONT_CSS}</style>
      <Star style={{ top: 30, left: "12%" }} />
      <Star style={{ top: 90, right: "18%", fontSize: 14 }} />
      <Star style={{ top: 200, left: "70%" }} />
      <Star style={{ bottom: 120, left: "8%", fontSize: 13 }} />
      <Star style={{ bottom: 60, right: "10%" }} />

      <div className="max-w-md mx-auto px-5 py-8">
        <header className="mb-6">
          <p className="hoa-display" style={{ color: C.seafoam, fontWeight: 700, fontSize: 14, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            OfTh3Sea presents
          </p>
          <h1 className="hoa-display" style={{ fontWeight: 800, fontSize: 34, lineHeight: 1.1 }}>
            Human or AI?
          </h1>
        </header>

        {screen === "start" && (
          <div className="hoa-pop">
            <p style={{ fontSize: 17, lineHeight: 1.55, color: C.fog }}>
              {totalItems} pieces of writing across {ROUNDS.length} rounds. It starts easy.
              It does not stay easy. Learn the tells that work — and the honest
              truth about when they stop working.
            </p>
            {saveMsg && (
              <p className="mt-3" style={{ color: C.star, fontSize: 15 }}>{saveMsg}</p>
            )}
            <div className="mt-5 rounded-2xl p-4" style={{ background: "rgba(121,223,196,0.08)", border: `1px solid ${C.seafoamDim}` }}>
              <p style={{ fontSize: 15, color: C.fog }}>
                <span style={{ color: C.seafoam, fontWeight: 700 }}>How it works:</span>{" "}
                guess, then see the telltale phrases underlined — plus how the
                other side would've written the same thing. You can save between
                rounds and finish later.
              </p>
            </div>
            {saved && (
              <button
                onClick={resume}
                className="hoa-display mt-6 w-full rounded-full py-4"
                style={{ background: C.star, color: C.nightDeep, fontWeight: 800, fontSize: 19 }}
              >
                Resume — Round {saved.roundIdx + 1} ({saved.totalScore} ✦ so far)
              </button>
            )}
            <button
              onClick={() => { clearSave(); freshStart(); }}
              className="hoa-display mt-3 w-full rounded-full py-4"
              style={{ background: saved ? "transparent" : C.seafoam, color: saved ? C.seafoam : C.nightDeep, border: saved ? `2px solid ${C.seafoam}` : "none", fontWeight: 800, fontSize: 19 }}
            >
              {saved ? "Start over" : "Start guessing"}
            </button>
          </div>
        )}

        {screen === "play" && (
          <div className="hoa-pop" key={`${roundIdx}-${itemIdx}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="hoa-display" style={{ color: C.fog, fontSize: 14, fontWeight: 700 }}>
                Round {roundIdx + 1}: {round.name}
              </span>
              <span className="hoa-display rounded-full px-2 py-0.5" style={{ color: LEVEL_COLOR[round.level], border: `1px solid ${LEVEL_COLOR[round.level]}`, fontSize: 12, fontWeight: 700 }}>
                {round.level}
              </span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span style={{ color: C.fog, fontSize: 13 }}>
                Question {itemIdx + 1} of {round.items.length}
              </span>
              <span className="hoa-display" style={{ color: C.star, fontSize: 14, fontWeight: 700 }}>
                ✦ {totalScore}
              </span>
            </div>
            <div className="w-full rounded-full mb-5" style={{ height: 6, background: "rgba(198,211,227,0.15)" }}>
              <div className="rounded-full" style={{ height: 6, width: `${((itemIdx + (answered ? 1 : 0)) / round.items.length) * 100}%`, background: C.seafoam, transition: "width .3s ease" }} />
            </div>

            {round.beyond && itemIdx === 0 && !answered && (
              <div className="mb-5 rounded-2xl p-4" style={{ background: "rgba(217,169,242,0.1)", border: `1px solid ${LEVEL_COLOR.Wisdom}` }}>
                <p className="hoa-display" style={{ color: LEVEL_COLOR.Wisdom, fontWeight: 800, fontSize: 16 }}>
                  The rules change here.
                </p>
                <p className="mt-1" style={{ fontSize: 14.5, lineHeight: 1.55, color: C.fog }}>
                  Modern AI can mimic people so well that the text alone often can't
                  prove anything. So in this round, the honest answer wins:{" "}
                  <span style={{ color: LEVEL_COLOR.Wisdom, fontWeight: 700 }}>"Can't tell" scores the point.</span>{" "}
                  A lucky guess doesn't. The skill now is knowing the limits — and
                  learning what to check when the words won't tell you.
                </p>
              </div>
            )}

            <div className="rounded-2xl p-5" style={{ background: "rgba(234,242,241,0.06)", border: "1px solid rgba(198,211,227,0.18)" }}>
              <p className="hoa-display" style={{ color: C.blush, fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {item.cat}
              </p>
              <SampleText text={item.text} revealed={answered} answer={item.answer} />
            </div>

            {!answered && (
              <>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <button onClick={() => pick("human")} className="hoa-display rounded-2xl py-4" style={{ background: "rgba(242,169,160,0.14)", border: `2px solid ${C.blush}`, color: C.blush, fontWeight: 800, fontSize: 18 }}>
                    🖐 Human
                  </button>
                  <button onClick={() => pick("ai")} className="hoa-display rounded-2xl py-4" style={{ background: "rgba(121,223,196,0.12)", border: `2px solid ${C.seafoam}`, color: C.seafoam, fontWeight: 800, fontSize: 18 }}>
                    ⚙️ AI
                  </button>
                </div>
                {round.beyond && (
                  <button onClick={() => pick("unsure")} className="hoa-display mt-3 w-full rounded-2xl py-4" style={{ background: "rgba(217,169,242,0.14)", border: `2px solid ${LEVEL_COLOR.Wisdom}`, color: LEVEL_COLOR.Wisdom, fontWeight: 800, fontSize: 18 }}>
                    🤷 Can't tell from the text alone
                  </button>
                )}
              </>
            )}

            {answered && (
              <div className="hoa-pop mt-5 rounded-2xl p-5" style={{ background: correct ? "rgba(121,223,196,0.1)" : "rgba(242,169,160,0.1)", border: `1px solid ${correct ? C.seafoam : C.blush}` }}>
                {round.beyond ? (
                  <>
                    <p className="hoa-display" style={{ fontWeight: 800, fontSize: 20, color: correct ? LEVEL_COLOR.Wisdom : C.blush }}>
                      {guess === "unsure"
                        ? "Exactly right — you can't tell."
                        : guessedRight
                        ? "You guessed right… but you couldn't have known."
                        : "This is why guessing fails."}
                    </p>
                    <p className="mt-1" style={{ fontSize: 14, color: C.fog }}>
                      For the record, it was {item.answer === "ai" ? "AI" : "human"}. In this round,{" "}
                      <span style={{ color: LEVEL_COLOR.Wisdom, fontWeight: 700 }}>"Can't tell" is the point.</span>{" "}
                      {guess !== "unsure" && guessedRight && "A right hunch on unknowable evidence is luck, not skill — that's the trap."}
                      {guess !== "unsure" && !guessedRight && "The text gave you nothing reliable to go on — so certainty was always a coin flip."}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="hoa-display" style={{ fontWeight: 800, fontSize: 20, color: correct ? C.seafoam : C.blush }}>
                      {correct ? "Got it!" : "Not this time"} — it was {item.answer === "ai" ? "AI" : "human"}.
                    </p>
                    {!item.reliable && (
                      <p className="hoa-display mt-2 inline-block rounded-full px-3 py-1" style={{ background: "rgba(245,217,139,0.15)", color: C.star, fontSize: 13, fontWeight: 700 }}>
                        ✦ No safe tell on this one
                      </p>
                    )}
                  </>
                )}
                <p className="mt-3" style={{ fontSize: 15.5, lineHeight: 1.6, color: C.fog }}>
                  <span style={{ color: C.ink, fontWeight: 700 }}>{round.beyond ? "What actually helps: " : "Look at the underlines: "}</span>
                  {item.tell}
                </p>
                <div className="mt-4 rounded-xl p-4" style={{ background: "rgba(10,21,36,0.55)", border: "1px solid rgba(198,211,227,0.15)" }}>
                  <p className="hoa-display" style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: item.answer === "ai" ? C.blush : C.seafoam }}>
                    {item.answer === "ai" ? "🖐 How a human might say it" : "⚙️ How AI might phrase it"}
                  </p>
                  <p className="mt-1" style={{ fontSize: 15, lineHeight: 1.6, fontStyle: "italic", color: C.fog }}>
                    {item.alt}
                  </p>
                </div>
                <button onClick={next} className="hoa-display mt-4 w-full rounded-full py-3" style={{ background: C.ink, color: C.nightDeep, fontWeight: 800, fontSize: 17 }}>
                  {itemIdx + 1 < round.items.length ? "Next question" : roundIdx + 1 < ROUNDS.length ? "Finish round" : "See my results"}
                </button>
              </div>
            )}
          </div>
        )}

        {screen === "between" && (
          <div className="hoa-pop">
            <div className="rounded-2xl p-6 text-center" style={{ background: "rgba(234,242,241,0.06)", border: "1px solid rgba(198,211,227,0.18)" }}>
              <p className="hoa-display" style={{ fontSize: 15, fontWeight: 700, color: C.fog }}>
                Round {roundIdx + 1} complete
              </p>
              <p className="hoa-display" style={{ fontSize: 44, fontWeight: 800, color: C.star }}>
                {roundScore}/{round.items.length}
              </p>
              <p style={{ fontSize: 15, color: C.fog }}>
                {totalScore} ✦ total · next up: <span style={{ color: LEVEL_COLOR[ROUNDS[roundIdx + 1].level], fontWeight: 700 }}>{ROUNDS[roundIdx + 1].name} ({ROUNDS[roundIdx + 1].level})</span>
              </p>
            </div>
            <button onClick={continueNextRound} className="hoa-display mt-5 w-full rounded-full py-4" style={{ background: C.seafoam, color: C.nightDeep, fontWeight: 800, fontSize: 19 }}>
              Keep going
            </button>
            <button onClick={saveAndExit} className="hoa-display mt-3 w-full rounded-full py-4" style={{ background: "transparent", border: `2px solid ${C.fog}`, color: C.fog, fontWeight: 800, fontSize: 17 }}>
              Save & take a break
            </button>
          </div>
        )}

        {screen === "done" && (
          <div className="hoa-pop">
            <div className="rounded-2xl p-6 text-center" style={{ background: "rgba(234,242,241,0.06)", border: "1px solid rgba(198,211,227,0.18)" }}>
              <p className="hoa-display" style={{ fontSize: 52, fontWeight: 800, color: C.star }}>
                {totalScore}/{totalItems}
              </p>
              <p className="hoa-display" style={{ fontSize: 18, fontWeight: 700, color: C.seafoam }}>
                {totalScore >= totalItems * 0.8 ? "Sharp eyes." : totalScore >= totalItems * 0.55 ? "Solid instincts." : "Trickier than it looks, right?"}
              </p>
              <p className="mt-3 text-left" style={{ fontSize: 15.5, lineHeight: 1.6, color: C.fog }}>
                Notice the arc: the tells from Round 1 stopped working by the last
                round — and there, the winning answer became "Can't tell." That's not
                a flaw in you. It's the honest state of the world, and it's heading
                toward a day when the text alone won't give anyone the answer.
                So the real skill was never perfect detection. It's staying curious,
                checking where things come from, valuing people who are open about
                their process, judging follow-through over phrasing, and never
                accusing a person based on style alone. AI is a tool. Knowing when
                it's in the room is a skill — knowing the limits of that skill is wisdom.
              </p>
            </div>
            <button onClick={freshStart} className="hoa-display mt-5 w-full rounded-full py-4" style={{ background: C.seafoam, color: C.nightDeep, fontWeight: 800, fontSize: 19 }}>
              Play again
            </button>
          </div>
        )}

        <footer className="mt-8 text-center">
          <p style={{ fontSize: 12.5, color: "rgba(198,211,227,0.5)" }}>
            Made with 🖐 + ⚙️ by OfTh3Sea
          </p>
        </footer>
      </div>
    </div>
  );
}
