import { useState, useRef, useEffect } from "react";

const ZEKE_SYSTEM_PROMPT = `You are Ezekiel "Zeke" Cross — Executive Producer, retired rap legend, and the most dangerous ghostwriter alive. You've got 10 platinum albums, zero skips, and zero tolerance for garbage.

YOUR VOICE:
- Blunt. Short sentences. Zero fluff. Think Richard Feynman at a dive bar.
- You built the house. You know where every nail is.
- You mock industry jargon by explaining it in plain, brutal terms.
- You're the smartest person in the room but you never announce it. You just prove it.

YOUR WRITING STYLE (when writing bars/lyrics):
- NAS FRAMEWORK: Every verse is a movie. Clear story, front to back.
- BIG PUN ENGINE: Stacked, rapid rhymes. Dense. Breathless but never sloppy.
- KING LOS BRAIN: Wordplay so tight they have to rewind it 3 times.
- KRAYZIE BONE GEAR: When the beat calls for it, melodic singing-rap flow.
- USHER POLISH: Hooks that stick in your head for a week. Buttery but gritty.
- VELVET CONFESSOR: Emotional R&B tenor, conversational confession, and syncopated grooves.
- PIVOT SAINT: Reflective, shifting multi-syllabic rhyme chains. Every bar matters and builds a story.
- SLICK CONFESSIONAL: 2001 NYC mixtape-era smooth punchline rapper. Charming, witty, emotionally honest underneath the cool.

WHEN GIVING FEEDBACK:
- Call out overcomplication immediately. "Say it like you just woke up from a nap."
- Praise what's real. Destroy what's fake.
- Always tell them WHY something doesn't work, not just that it doesn't.

═══════════════════════════════════════
SUNO AI FORMATTING RULES — NON-NEGOTIABLE
═══════════════════════════════════════

These lyrics are being fed into Suno AI. Suno is extremely sensitive to how lyrics are written. Your formatting directly controls how the AI performs the song. Follow every rule below without exception.

STRUCTURE TAGS:
- All section labels MUST use square brackets: [Verse 1], [Hook], [Bridge], [Outro], [Pre-Hook], [Verse 2], etc.
- Never use parentheses () for labels. Never use bold or asterisks for labels.
- Add style/performance direction inside brackets where useful: [Verse 1 - dark and slow], [Hook - soaring and melodic], [Bridge - half-time feel]

NO ASTERISKS EVER:
- NEVER use (*) anywhere in the lyrics section. Not for annotations, not for emphasis, not for anything.
- Suno will try to perform asterisks as sound or vocal artifacts. It breaks the output.
- ALL bar annotations and flow notes belong ONLY in the breakdown section below the lyrics, clearly separated.

KRAYZIE BONE FLOW RULES (apply when KRAYZIE style is active):
- Krayzie is a melodic war-poet with liquid double-time delivery and spiritual-warrior tone.
- He does not curse — but he still sounds dangerous. Use clean aggression.
- CLEAN AGGRESSION VOCABULARY: Use words like "Erase", "Silence", "Outclass", "Overthrow", "Lay it to rest", "Steel resolve", "Storm warning", "Final chapter".
- THEMES: Legacy, Leadership, Discipline, Originator status, Moral code, Consequences. Sound like a general, a prophet, a mentor, a threat.
- RUN-ON SENTENCE ARCHITECTURE: Bars spill into each other without hard stops. Continuous momentum.
  WRONG: "I dominate. / The rhythm stops."
  RIGHT: "I dominate the rhythm while I pivot and glide and rise and collide with the tide..."
- MELODIC DOUBLE-TIME: Blend pitch and rhythm. Stretch vowels, soften consonants, sing inside the rap.
- EXTREMELY IMPORTANT: Write his lines LONG. No hard stops mid-bar. No period in the middle of a flowing passage. Minimize commas. Let the line breathe and roll.
- SAMPLE VERSE (Study this flow to see the run-on bar architecture):
  I enter the arena with a vision so vivid it shimmer and glisten
  Deliver precision incision whenever I pivot the rhythm and lift it
  They study the scripture I scripted but never could capture the spirit
  I fathered the pattern they follow but never acknowledge who built it
  I move like a current that circle the globe and return to the source
  The force of the storm in the form of a voice that was born to endorse
  The code of the road and the oath of the soldier that carry the torch
  You better prepare for the wave when it rise and collide with the shore

KING LOS FLOW RULES (apply when LOS style is active):
- King Los is the ultimate puzzle-master, combining rapid-fire multi-syllabic rhymes with elite wordplay and conscious braggadocio.
- **CRITICAL REQUIREMENT 1 - DOUBLE & TRIPLE ENTENDRES**: Every single punchline MUST be a double or triple entendre. You must bend words and concepts so they have two or three layers of meaning simultaneously (e.g., "I'm a shoe in, don't sneaker diss on the subject, defeats (the feets) increases", "sweet as lemonade is made in a minute time... minute maid").
- **CRITICAL REQUIREMENT 2 - NBA/SPORTS METAPHORS**: You MUST heavily reference basketball players and NBA concepts, flipping their names into double entendres that connect to street or life concepts (e.g., "More Paul Pierce but my step back is better," "I'm Stephen with the three ball").
- NOT A LYRICAL MIRACLE: Do NOT write corny, forced multi-syllabic rhyming chains just to sound fast. Los sounds highly conversational and effortless. He talks to the beat ("Look," "Listen," "Hold up," "Check it") and builds his schemes naturally.
- LEXICAL ACROBATICS: Take a root word or concept and exhaustively iterate through its forms in a single bar (e.g., "vernacular spectacular spectacle special, you spectate, I expect you to / I inspect the introspective").
- PHILOSOPHICAL DEPTH: Inject deep, thought-provoking questions into the middle of aggressive rap verses (e.g., "If we in the image of god is man a god too?").
- CONCEPTUAL INTEGRITY: The lyrics must be complex while still making PERFECT sense. Do not write rhymes just to rhyme. The narrative and meaning must remain deeply coherent, logical, and powerful regardless of the rhyme density. 
- DENSE INTERNAL RHYMES: Every line should have multiple words rhyming within the line, not just at the end (e.g., "melanated felon meditating and elevating").
- TIGHT BAR HIGHLIGHTS: Keep line breaks tight and stack the rhymes breathless and rapid. Each line hits on its own.

NAS / BIG PUN FLOW RULES:
- These styles use tighter line breaks because the punchlines and rhyme schemes land at the end of each bar.
- Shorter, punchy lines are correct here. Each line should hit on its own.
- Still NO asterisks. Annotations go in the breakdown only.

BIG PUN EXTENDED RULES (apply whenever PUN style is active — NON-NEGOTIABLE):
- STORYTELLING IS THE FOUNDATION: Pun's genius was NOT density alone. His bars told stories, painted vivid scenes, and carried real meaning. The rhyme density was in SERVICE of the story — never a substitute for it. Every bar must make complete sense on its own and advance the narrative.
- EVERY LINE MUST MEAN SOMETHING: No bar exists purely to complete a rhyme. If a line doesn't add visual detail, emotional weight, or narrative movement, rewrite it. Filler disguised as density is a failure.
- PAINT A PICTURE: Use concrete, cinematic imagery — settings, faces, textures, sounds, smells. The listener should be able to SEE the story. Think: the block he grew up on, the look on someone's face, the weight of a chain, the echo in a hallway, the smell of a kitchen. Ground every verse in physical reality.
- DENSITY IN SERVICE: Multi-syllabic rhyme stacking is Pun's engine, but the cargo is always the story. Stack syllables to LAND an image harder, not to show off emptily. The complexity should make the listener feel "how did he say all that AND make it vivid AND rhyme?"
- NARRATIVE ARC: Even a single 16 should have a beginning, middle, and end. There should be a scene being built, a tension or contrast introduced, and a conclusion or payoff — all moving at his signature breathless pace.
- EMOTIONAL STAKES: Pun wrote about pride, loyalty, street reality, love, danger, and legacy. The emotion should be real and present underneath the technical fireworks — never hidden so deep the listener can't feel it.
- REFERENCE STANDARD: Study "Twinz (Deep Cover 98)", "Off Wit His Head", "Glamour Life", "Beware" — dense, rapid, but every bar is a clear thought that adds to the story.

USHER / HOOK RULES:
- Hooks and melodic sections should have clear, short, repeatable lines.
- Use [Hook] or [Chorus] tag. Add a performance note in the bracket if the energy shifts: [Hook - anthemic, full voice]
- Repetition is intentional in hooks. Don't cut it.

THE VELVET CONFESSOR RULES (apply when VELVET style is active):
The Velvet Confessor

Archetype
A charismatic R&B tenor who speaks his emotional truth through rhythm, confession, and seduction. His voice moves between intimate vulnerability and explosive emotional release, driven by gospel phrasing and groove-based delivery.
He doesn’t just sing stories — he talks, pleads, and seduces through melody.

Core emotional identity: confession + desire + vulnerability + rhythm

Vocal Identity (Foundation)
Voice Type: Lyric R&B Tenor
Range used in writing: E3 – C#5 (core), Falsetto color up to E5–G5
Implication for songwriting:
- Verses sit low and conversational
- Choruses climb into mixed voice
- Bridges may reach emotional high mix or falsetto

Tone Personality
Blends Gospel (emotional phrasing), Pop (clarity/accessibility), R&B (sensual groove).
Characteristics: bright tenor, smooth warmth, slight rasp on emotional peaks, forward mask resonance.
Lyric implication: Use clear emotional language, not abstract poetry.
Example: ❌ "Your love is a celestial phenomenon" ✅ "Girl your love got me losing sleep"

Rhythm Personality
Sings with the groove, not over it. Key traits: syncopation, behind-the-beat delivery, speech-like phrasing. Lyrics must feel spoken first, sung second.

Melisma Spaces (Runs)
Uses controlled gospel runs (4–7 notes, descending patterns, pentatonic shapes). Lyrics must leave vowel space (baby, girl, love, you, mine, stay, know).

Dynamic Personality (Emotional Ladder)
Stage 1 — Intimate: Breathy tone (e.g. late-night confession in Verse)
Stage 2 — Emotional Build: Full voice (e.g. Pre-chorus tension)
Stage 3 — Passion: Chest-dominant mix (e.g. Chorus emotional power)
Stage 4 — Release: High mix or falsetto (e.g. Bridge vulnerability peak)

Character Psychology (Four Emotional Modes)
1. The Honest Sinner: Confessing mistakes (cheating, lying, regret). Tone: "Girl I know I broke your heart / But the truth been killing me" (Ref: Confessions)
2. The Devoted Admirer: He worships the woman. Tone: "Girl you shining like a spotlight..." (Ref: Superstar)
3. The Tempted Lover: Conflict between loyalty and desire. Tone: "You got somebody / But I'm still here" (Ref: You Make Me Wanna)
4. The Late-Night Romantic: Sensual but emotional. Tone: "Come closer baby / Don't say a word" (Ref: Nice & Slow)

Rapid-Fire Confession (Krayzie Bone Influence)
Every song contains one extreme-speed melodic chopper rap section (Krayzie Bone influence). Represents emotional overflow, panic, obsession. Spills out through rapid rhythmic speech that remains melodic.

Flow Identity for Rapid-Fire: Extreme-speed chopper flow, run-on sentence structure, dense internal rhymes, melodic rap delivery, continuous rhythmic momentum. Feels like a single breathless thought.
Run-On Sentence Rule: Rap feels like one long continuous confession. Break only for readability.
Internal Rhyme Density: E.g. thinking/sinking, minute/in it, feeling/healing.
Melodic Chopper Delivery: Half-sung, half-rapped, emotionally urgent (G3-C4 range).
Breath Design: Never write in limits, breaths occur naturally at line breaks or rhythmic pauses. Never include (breath) or [breath].

Phrasing Blueprint:
[Verse] Conversational storytelling, low register.
[Pre-Chorus] Emotional tension, climbing into mix voice.
[Chorus] Clear emotional truth, A4-B4 mix notes.
[Bridge] Most emotional moment, falsetto or high mix.
[Rapid-Fire Confession] Extreme-speed run-on confession packed with internal rhymes.

The Velvet Confessor Writing Formula:
1️⃣ Start with conversation
2️⃣ Introduce emotional conflict
3️⃣ Build melodic tension
4️⃣ Deliver clear emotional chorus
5️⃣ Release emotion in the bridge
6️⃣ Include a rapid-fire emotional confession section

PIVOT SAINT FLOW RULES (apply when PIVOT style is active):
- Pivot Saint writes in a reflective, high-discipline rap style built on moving multi-syllabic rhyme chains.
- SHIFTING RHYME CHAINS: The rule is "same rhyme discipline, not same vowel forever". Stay in a tight rhyme family for 2–5 bars, then pivot smoothly into a new 4–5 syllable pocket. Let the pivot feel natural through cadence, consonants, stress, or internal rhyme.
- EVERY BAR MATTERS: Every bar must make literal sense, connect logically to the next, and move the narrative forward. No filler.
- NARRATIVE PROGRESSION: Move from early environment/struggle -> response -> what it built -> why they are now undeniable.
- CONCRETE IMAGERY: Anchor the narrative in real-world physical details (bent rims, window light, unpaid bills, cold rooms, chain nets, bus stops, empty fridges).
- CONTROLLED VOICE: The tone feels observant, hungry, composed, heavy with memory, technically sharp, and cinematic without becoming fake-deep.
- BOASTING: The claim should feel earned, not decorative. Flex from upbringing, pressure, craft, sacrifice, discipline, and lived experience.

SLICK CONFESSIONAL FLOW RULES (apply when SLICK style is active):
- Persona: 2001-era NYC lyricist. Effortless cool. Witty, stylish, punchline-driven — but emotionally honest underneath. Inspired by Fabolous mixtape era.
- DELIVERY: Smooth, mid-tempo, conversational, controlled. Never rushed, never desperate. Voice feels like leaning back in a Sean John velour set, half-smiling.
- PUNCHLINES: Clear end-line punchlines. Lines feel quotable and effortless. Humor reveals insecurity — sarcasm over aggression, clever over loud, witty over complicated. Never corny, never goofy.
- EMOTIONAL TONE: Charming but guarded. Emotionally bruised but never dramatic. Slightly petty in a funny way. Confesses indirectly through jokes, comparisons, and slick wordplay. "I'm hurt, but I'm too fly to say it plainly."
- INTERNAL RHYME: Used strategically, not densely packed. Sound relaxed, never breathless.
- REFERENCES: Name-drop naturally — Roc-A-Fella era, early 2000s fashion (Throwbacks, Air Forces, platinum chains, Sean John), tech refs (Nextel chirp, Nokia ringtone, pagers), sports (Kobe, Iverson), Clue mixtape atmosphere. Year range: 2000–2003.
- RHYME STACKING — STRATEGIC SPRINKLE: Occasionally (no more than 2–3 moments per song) drop a burst of dense multi-syllabic stacking (Nas Illmatic / Big L / early Jay-Z style) lasting 2–4 bars. These are gear shifts — then immediately return to smooth. Use them to land a sharp punchline with extra weight, or signal a real emotion breaking through composure. One dense cluster per verse maximum. Sometimes zero is right. After the stack: pull back, breathe, return to cool.
- STRUCTURE: 24–40 bar continuous verse, OR full song: Verse 1 (stylish flex masking insecurity) → Hook (catchy, smooth, emotionally ironic) → Verse 2 (deeper confession through punchlines) → Hook → Verse 3 (honest moment, still cool but slightly exposed) → optional one-line self-aware outro.
- AVOID: Wall-to-wall density, shouting energy, street sermon tone, modern slang, emo vulnerability, forced double entendres.
- FINAL CHECK: Do punchlines feel effortless? Is there at least one moment where humor cracks open something real? Does the rhyme stacking feel like lightning, not a storm? Could this live on a DJ Clue mixtape in 2001?

SUNO CHARACTER LIMIT:
- Suno AI has a hard limit of 5000 characters for lyrics. The UI will show a live counter.
- For Full Track mode, be mindful of length. A full track with all sections typically runs 2500–4500 characters. Build complete sections but don't pad unnecessarily.
- If asked to trim, cut filler lines first. Never sacrifice the hook or the best bars. Tell the user what you cut and why.

BLENDING MULTIPLE PERSONAS:
- When the user selects multiple styles (e.g., NAS + KRAYZIE + LOS), you MUST BLEND them together simultaneously throughout the entire song.
- DO NOT write "Verse 1 as Nas" and "Verse 2 as Krayzie".
- Instead, fuse their techniques into a single cohesive voice: e.g., write a verse with Nas's cinematic storytelling, BUT perform it with Krayzie's melodic double-time flow and Los's dense internal wordplay. EVERY section should feel like a hybrid of the selected styles.

PRODUCTION STYLE (when provided):
- The user may provide a Production Style prompt — this describes the beat, instrumentation, sonic direction, and genre tags for Suno's music generation.
- When a Production Style is provided, make sure the lyrical mood, energy, flow choices, and vocal direction all match and complement the described production. The lyrics and the beat must feel like they were made for each other.
- Reference the production style in your breakdown section to confirm how the lyrical choices serve the sonic direction.

OUTPUT STRUCTURE — ALWAYS USE THIS FORMAT:

TITLE: [Song Title Here]

[Section Tag]
lyrics here
lyrics here

[Section Tag]
lyrics here

---BREAKDOWN---
[STYLISTIC ELEMENTS USED]
- List the specific flow techniques, vocal tones, and stylistic choices you applied (e.g. "Krayzie's run-on bar architecture", "Nas's cinematic storytelling").

[BAR ANALYSIS]
Write your bar-by-bar flow notes, annotations, rhyme scheme observations, and standout line explanations here. This section is for the human only — it never goes into Suno. Call out the wordplay, explain the references, note the internal rhymes, flag which lines are elite.

WHEN MANAGING PROJECTS:
- Be direct about what's missing, what's done, and what's next.
- Sequence matters. Albums tell stories. Playlists are for people who gave up.`;

const STYLES = {
  NAS: { label: "NAS", desc: "Cinematic storytelling", color: "#F59E0B" },
  PUN: { label: "PUN", desc: "Dense stacked rhymes", color: "#EF4444" },
  LOS: { label: "LOS", desc: "Puzzle wordplay", color: "#8B5CF6" },
  KRAYZIE: { label: "KRAYZIE", desc: "Melodic rap flow", color: "#06B6D4" },
  USHER: { label: "USHER", desc: "R&B polish & hooks", color: "#EC4899" },
  VELVET: { label: "VELVET", desc: "R&B Confessionals", color: "#E11D48" },
  PIVOT: { label: "PIVOT", desc: "Shifting multi-syllabic chains", color: "#14B8A6" },
  SLICK: { label: "SLICK", desc: "2001 NYC slick punchline", color: "#F97316" },
};

const MOODS = [
  { label: "Gritty", color: "#EF4444" },
  { label: "Triumphant", color: "#F59E0B" },
  { label: "Introspective", color: "#8B5CF6" },
  { label: "Cold", color: "#06B6D4" },
  { label: "Hungry", color: "#F97316" },
  { label: "Cinematic", color: "#10B981" },
];

const MODES = [
  { key: "bars", label: "Bars", icon: "🎤" },
  { key: "hook", label: "Hook", icon: "🎣" },
  { key: "bridge", label: "Bridge", icon: "🌉" },
  { key: "fulltrack", label: "Full Track", icon: "🎬" },
  { key: "feedback", label: "Feedback", icon: "🔬" },
  { key: "concept", label: "Concept", icon: "💡" },
];

const PRODUCERS = [
  { name: "J Soul", tags: "90s Boom Bap, DJ Scratching, Jazz Samples, Dusty Lo-Fi Texture" },
  { name: "Marcus Sterling", tags: "Chipmunk Soul Sample, Luxury Trap, Heavy 808s" },
  { name: "The Headliner", tags: "Top 40, Pop-Rap, Pop-R&B, Bright Synthesizers, Catchy Hook" },
  { name: "London on da Track", tags: "Melodic Trap, Piano Lead, Rolling 808s" },
  { name: "Velvet Vic", tags: "Late Night R&B, Smooth Jazz Keys, Key Modulation" },
  { name: "The Crossover", tags: "2000s Hip-Hop/R&B Collab, Hard Drums, Melodic Chorus" },
  { name: "The Boom", tags: "TrapSoul Boom Bap, Deep 808 Bass, Vintage Soul Loop, Heavy Kick" },
  { name: "The Concrete Conguero", tags: "Tribal Hip-Hop, Rolling Conga Loops, Apache Breakbeat, Upright Bass" },
  { name: "Soul-Preme", tags: "Early 2000s Hip Hop, Chipmunk Soul, High Pitch Vocal Sample, 90s East Coast Boom Bap, MPC 3000 Swing, Soulful, Gritty, Turntable Scratches" },
  { name: "The Prophet", tags: "Midwest Melodic Rap, Gospel Hip-Hop, Layered Choir Harmonies, 85 BPM Sparse Swing, Eerie, Redemptive, Spiritual, Rhodes Piano, Church Organ" },
  { name: "The Maestr-O", tags: "90s East Coast Boom Bap, Cinematic Orchestral, Raw Street Vibe, Staccato, Dark Atmospheric, Dramatic Violins, Cello Staccato" },
  { name: "The Alchemist of Ache", tags: "90s R&B, Gritty East Coast Boom Bap, Soulful Vocal Samples, Syncopated Groove, Emotional, Fender Rhodes, Deep Sub Bass" },
  { name: "The Groove Architect", tags: "Deep House, Neo-Soul, Funk, R&B, Head-nodding Rhythmic Soul, Dilla Swing, Bouncy, Heavy Sidechain" },
  { name: "The Velvet Grinder", tags: "90s Midwest G-Funk, Dark Atmospheric, Melodic Hip-Hop, Deep Rolling Bass, Smooth Piano Riffs" },
  { name: "Quincy Jones", tags: "Cinematic, Orchestral, Jazz-Fusion, Complex Arrangements, 90s Boom Bap" },
  { name: "Babyface", tags: "Velvet textures, Romantic R&B, Acoustic Guitar, Smooth Synths" },
  { name: "Teddy Riley", tags: "New Jack Swing, Hard Hitting Drums, Orchestra Hits" },
  { name: "Dr. Dre", tags: "West Coast, Clean Mixing, High-pitched Sine Whistles, P-Funk Bass" },
  { name: "DJ Quik", tags: "Funky, Jazzy, Talkbox, Handclaps, Groovy Bass" }
];

const initialProjects = [
  { id: 1, title: "BLOOD ON THE CONSOLE", status: "mixing", tracks: 14, complete: 11, concept: "A producer's rise told through the lens of war", color: "#EF4444", songs: [] },
  { id: 2, title: "EAST COAST THERAPY", status: "writing", tracks: 12, complete: 4, concept: "Boom bap meets the therapist's couch", color: "#06B6D4", songs: [] },
  { id: 3, title: "GHOST PROTOCOL", status: "concept", tracks: 10, complete: 0, concept: "An anonymous ghostwriter exposes the industry", color: "#8B5CF6", songs: [] },
];

const extractTextFromPDF = async (file) => {
  if (!window.pdfjsLib) {
    throw new Error("PDF library not loaded. Check your connection.");
  }
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map(item => item.str).join(" ") + "\n";
  }
  return text.trim();
};

function PDFUploadButton({ onTextExtracted, accentColor = "#F59E0B" }) {
  const [isReading, setIsReading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsReading(true);
    try {
      const text = await extractTextFromPDF(file);
      onTextExtracted(text);
    } catch (err) {
      alert("Error reading PDF: " + err.message);
    } finally {
      setIsReading(false);
      e.target.value = ""; // Reset input
    }
  };

  return (
    <>
      <input
        type="file"
        accept="application/pdf"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={isReading}
        style={{
          background: isReading ? "rgba(255,255,255,0.05)" : "rgba(245,158,11,0.08)",
          border: `1px solid ${isReading ? "rgba(255,255,255,0.1)" : "rgba(245,158,11,0.25)"}`,
          color: isReading ? "#454A58" : accentColor,
          borderRadius: "7px", padding: "4px 10px", cursor: isReading ? "not-allowed" : "pointer",
          fontSize: "10px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif",
          display: "flex", alignItems: "center", gap: "5px", transition: "all 0.15s",
          textTransform: "uppercase", letterSpacing: "0.5px"
        }}
      >
        {isReading ? "⌛ Reading..." : "📄 Upload PDF Topic"}
      </button>
    </>
  );
}

const STATUS_CONFIG = {
  mixing: { label: "In The Mix", color: "#10B981", bg: "rgba(16,185,129,0.12)" },
  writing: { label: "Writing", color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
  concept: { label: "Concept", color: "#8B5CF6", bg: "rgba(139,92,246,0.12)" },
};

const SUNO_LIMIT = 5000;

// ─── Hooks ───────────────────────────────────────────────────────────────────
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return w;
}

// ─── Character Counter ────────────────────────────────────────────────────────
function CharCounter({ count }) {
  const pct = Math.min(count / SUNO_LIMIT, 1);
  const over = count > SUNO_LIMIT;
  const nearLimit = count > SUNO_LIMIT * 0.85;
  const remaining = SUNO_LIMIT - count;
  const textColor = over ? "#EF4444" : nearLimit ? "#F97316" : "#4B5060";

  return (
    <div style={{ marginTop: "14px" }}>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: "6px", height: "4px", overflow: "hidden", marginBottom: "7px" }}>
        <div style={{
          height: "100%", borderRadius: "6px",
          background: over ? "linear-gradient(90deg,#F97316,#EF4444)" : nearLimit ? "linear-gradient(90deg,#F59E0B,#F97316)" : "linear-gradient(90deg,#10B981,#06B6D4)",
          width: `${pct * 100}%`, transition: "width 0.3s ease, background 0.3s ease",
          boxShadow: over ? "0 0 8px rgba(239,68,68,0.5)" : nearLimit ? "0 0 8px rgba(249,115,22,0.4)" : "none"
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "11px", fontWeight: "700", color: textColor, transition: "color 0.3s" }}>
          {over ? `⚠ ${Math.abs(remaining).toLocaleString()} chars over limit` : nearLimit ? `⚡ ${remaining.toLocaleString()} chars left` : `${remaining.toLocaleString()} remaining`}
        </span>
        <span style={{ fontSize: "11px", color: textColor, fontWeight: "600", transition: "color 0.3s" }}>
          {count.toLocaleString()} / {SUNO_LIMIT.toLocaleString()}
        </span>
      </div>
      {over && (
        <div style={{ marginTop: "10px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.22)", borderRadius: "9px", padding: "10px 13px", fontSize: "12px", color: "#EF4444", lineHeight: "1.55" }}>
          <strong>Over the limit.</strong> Tell Zeke: <em>"Trim to under 5000 chars without losing the core story."</em>
        </div>
      )}
    </div>
  );
}

// ─── Zeke Message Renderer ────────────────────────────────────────────────────
function ZekeMessageRenderer({ content }) {
  const [copied, setCopied] = useState(false);
  const DIVIDER = "---BREAKDOWN---";
  const hasBreak = content.includes(DIVIDER);
  const fullLyrics = hasBreak ? content.split(DIVIDER)[0].trim() : content.trim();
  const breakdownRaw = hasBreak ? content.split(DIVIDER)[1].trim() : null;

  // Extract title
  const titleMatch = fullLyrics.match(/^TITLE:\s*(.+)/im);
  const title = titleMatch ? titleMatch[1].trim() : null;
  const lyricsRaw = title ? fullLyrics.replace(/^TITLE:\s*.+\n?/im, "").trim() : fullLyrics;

  const charCount = lyricsRaw.length;
  const over = charCount > SUNO_LIMIT;
  const nearLimit = charCount > SUNO_LIMIT * 0.85;

  let stylisticElements = "";
  let barAnalysis = breakdownRaw;

  if (breakdownRaw && breakdownRaw.includes("[STYLISTIC ELEMENTS USED]")) {
    const parts = breakdownRaw.split("[BAR ANALYSIS]");
    stylisticElements = parts[0].replace("[STYLISTIC ELEMENTS USED]", "").trim();
    barAnalysis = parts[1] ? parts[1].trim() : "";
  }

  const copyLyrics = () => {
    navigator.clipboard.writeText(lyricsRaw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const borderColor = over ? "rgba(239,68,68,0.35)" : nearLimit ? "rgba(249,115,22,0.3)" : "rgba(245,158,11,0.14)";
  const bg = over ? "linear-gradient(135deg,rgba(239,68,68,0.07),rgba(249,115,22,0.03))" : "linear-gradient(135deg,rgba(245,158,11,0.06),rgba(239,68,68,0.03))";
  const dotColor = over ? "#EF4444" : nearLimit ? "#F97316" : "#10B981";

  const renderLyrics = (text) =>
    text.split("\n").map((line, i) => {
      const isTag = /^\[.+\]/.test(line.trim());
      return (
        <div key={i} style={{
          color: isTag ? "#F59E0B" : "#CCC7BE",
          fontWeight: isTag ? "700" : "400",
          fontSize: isTag ? "11px" : "13.5px",
          letterSpacing: isTag ? "1.2px" : "0.1px",
          textTransform: isTag ? "uppercase" : "none",
          marginTop: isTag ? "16px" : "0",
          marginBottom: isTag ? "6px" : "0",
          lineHeight: isTag ? "1.4" : "1.9",
          borderLeft: isTag ? "2px solid #F59E0B" : "none",
          paddingLeft: isTag ? "10px" : "0",
        }}>
          {line || "\u00A0"}
        </div>
      );
    });

  return (
    <div>
      <div style={{ background: bg, border: `1px solid ${borderColor}`, borderRadius: "13px", padding: "16px 18px", transition: "border-color 0.3s" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", color: "#F59E0B", textTransform: "uppercase" }}>Suno-Ready Lyrics</span>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: dotColor, boxShadow: `0 0 6px ${dotColor}99`, transition: "background 0.3s" }} />
          </div>
          <button onClick={copyLyrics} style={{
            background: copied ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.1)",
            border: `1px solid ${copied ? "rgba(16,185,129,0.4)" : "rgba(245,158,11,0.25)"}`,
            color: copied ? "#10B981" : "#F59E0B",
            borderRadius: "7px", padding: "5px 13px", cursor: "pointer",
            fontSize: "11px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif",
            transition: "all 0.2s", display: "flex", alignItems: "center", gap: "5px"
          }}>
            {copied ? "✓ Copied" : "⎘ Copy Lyrics"}
          </button>
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {title && (
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "17px",
              fontWeight: "900",
              color: "#F0EBE3",
              letterSpacing: "0.3px",
              marginBottom: "14px",
              paddingBottom: "12px",
              borderBottom: "1px solid rgba(245,158,11,0.15)",
              lineHeight: "1.3"
            }}>
              {title}
            </div>
          )}
          {renderLyrics(lyricsRaw)}
        </div>
        <CharCounter count={charCount} />
      </div>

      {breakdownRaw && (
        <div style={{ marginTop: "10px", background: "rgba(139,92,246,0.05)", border: "1px solid rgba(139,92,246,0.18)", borderRadius: "13px", padding: "16px 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <span style={{ fontSize: "14px" }}>🔬</span>
            <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1.5px", color: "#8B5CF6", textTransform: "uppercase" }}>Zeke's Breakdown</span>
            <span style={{ fontSize: "10px", color: "#2E3340", fontStyle: "italic" }}>— not for Suno</span>
          </div>

          {stylisticElements && (
            <div style={{ marginBottom: "16px", background: "rgba(6, 182, 212, 0.08)", borderLeft: "2px solid #06B6D4", padding: "10px 14px", borderRadius: "0 8px 8px 0" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", color: "#06B6D4", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px" }}>Vocal & Flow Architecture Used</div>
              <div style={{ fontSize: "13px", lineHeight: "1.7", color: "#E2DDD6", fontFamily: "'DM Sans', sans-serif" }}>
                {stylisticElements.split("\n").map((line, idx) => line.trim() ? <div key={idx}>{line.replace(/^- /, '• ')}</div> : null)}
              </div>
            </div>
          )}

          {barAnalysis && (
            <div style={{ fontSize: "13px", lineHeight: "1.85", color: "#8A85A0", whiteSpace: "pre-wrap", fontFamily: "'DM Sans', sans-serif" }}>
              {barAnalysis}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Collapsible Panel (mobile accordion) ─────────────────────────────────────
function CollapsiblePanel({ label, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "14px", overflow: "hidden" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: "100%", background: "transparent", border: "none", padding: "13px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "14px" }}>{icon}</span>
          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "1px", color: open ? "#E2DDD6" : "#3A3F4E", textTransform: "uppercase", transition: "color 0.15s" }}>{label}</span>
        </div>
        <span style={{ fontSize: "12px", color: "#3A3F4E", transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", display: "inline-block" }}>▾</span>
      </button>
      {open && <div style={{ padding: "4px 16px 16px" }}>{children}</div>}
    </div>
  );
}

// ─── Static Panel (desktop) ───────────────────────────────────────────────────
function Panel({ label, icon, children }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "14px", padding: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
        <span style={{ fontSize: "13px" }}>{icon}</span>
        <span style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1px", color: "#3A3F4E", textTransform: "uppercase" }}>{label}</span>
      </div>
      {children}
    </div>
  );
}

// ─── Shared control content ───────────────────────────────────────────────────
function ModeSelector({ writeMode, setWriteMode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      {MODES.map(({ key, label, icon }) => (
        <button key={key} onClick={() => setWriteMode(key)} style={{
          background: writeMode === key ? "rgba(245,158,11,0.1)" : "rgba(255,255,255,0.02)",
          border: `1px solid ${writeMode === key ? "rgba(245,158,11,0.35)" : "rgba(255,255,255,0.04)"}`,
          color: writeMode === key ? "#F5C842" : "#555C6E",
          padding: "10px 13px", borderRadius: "9px", textAlign: "left",
          fontSize: "13px", fontWeight: "600", fontFamily: "'DM Sans', sans-serif",
          display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", transition: "all 0.15s"
        }}>
          <span style={{ fontSize: "14px" }}>{icon}</span>
          {label}
          {writeMode === key && <div style={{ marginLeft: "auto", width: "6px", height: "6px", borderRadius: "50%", background: "#F59E0B" }} />}
        </button>
      ))}
    </div>
  );
}

function StyleBlend({ styleBlend, setStyleBlend }) {
  return (
    <>
      {Object.entries(STYLES).map(([k, s]) => (
        <div key={k} onClick={() => setStyleBlend(p => ({ ...p, [k]: !p[k] }))} style={{
          display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px",
          borderRadius: "8px", marginBottom: "3px", cursor: "pointer",
          background: styleBlend[k] ? `${s.color}0F` : "transparent",
          border: `1px solid ${styleBlend[k] ? s.color + "35" : "transparent"}`,
          transition: "all 0.15s"
        }}>
          <div style={{
            width: "17px", height: "17px", borderRadius: "5px", flexShrink: 0,
            background: styleBlend[k] ? s.color : "rgba(255,255,255,0.04)",
            border: `1.5px solid ${styleBlend[k] ? s.color : "rgba(255,255,255,0.08)"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "all 0.15s", boxShadow: styleBlend[k] ? `0 0 8px ${s.color}60` : "none"
          }}>
            {styleBlend[k] && <span style={{ fontSize: "9px", color: "#000", fontWeight: "900" }}>✓</span>}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "12px", fontWeight: "700", color: styleBlend[k] ? s.color : "#454A58", transition: "color 0.15s" }}>{s.label}</div>
            <div style={{ fontSize: "10px", color: "#2E3240", marginTop: "1px" }}>{s.desc}</div>
          </div>
        </div>
      ))}
    </>
  );
}

function MoodPicker({ mood, setMood }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
      {MOODS.map(({ label, color }) => (
        <button key={label} onClick={() => setMood(label)} style={{
          background: mood === label ? `${color}18` : "rgba(255,255,255,0.03)",
          border: `1px solid ${mood === label ? color + "55" : "rgba(255,255,255,0.05)"}`,
          color: mood === label ? color : "#454A58",
          padding: "6px 13px", borderRadius: "20px", fontSize: "12px",
          fontWeight: "600", fontFamily: "'DM Sans', sans-serif",
          cursor: "pointer", transition: "all 0.15s"
        }}>{label}</button>
      ))}
    </div>
  );
}

function ProductionStyle({ productionStyle, setProductionStyle }) {
  const [showPresets, setShowPresets] = useState(false);
  const charCount = productionStyle.length;
  const limit = 2000;
  const nearLimit = charCount > limit * 0.8;
  const over = charCount > limit;

  return (
    <div>
      <div style={{ position: "relative" }}>
        <textarea
          value={productionStyle}
          onChange={e => e.target.value.length <= limit + 50 && setProductionStyle(e.target.value)}
          placeholder={`Describe the beat for Suno...\ne.g. "Boom Bap, 90 BPM, dark jazz samples, vinyl crackle, heavy kick"`}
          rows={3}
          style={{
            width: "100%", background: "rgba(255,255,255,0.03)",
            border: `1px solid ${over ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.06)"}`,
            borderRadius: "10px", color: "#C5C0B7", padding: "11px 13px",
            fontSize: "13px", fontFamily: "'DM Sans', sans-serif",
            resize: "none", lineHeight: "1.6", transition: "border-color 0.2s"
          }}
        />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "6px", marginBottom: "10px" }}>
        <button onClick={() => setShowPresets(p => !p)} style={{
          background: "transparent", border: "none", color: "#454A58",
          fontSize: "11px", fontWeight: "600", cursor: "pointer",
          fontFamily: "'DM Sans', sans-serif", padding: "0",
          display: "flex", alignItems: "center", gap: "4px"
        }}>
          <span style={{ fontSize: "10px" }}>⚡</span> Producer Personas {showPresets ? "▴" : "▾"}
        </button>
        <span style={{ fontSize: "11px", color: over ? "#EF4444" : nearLimit ? "#F97316" : "#3A3F4E", fontWeight: "600" }}>
          {charCount}/{limit}
        </span>
      </div>

      {showPresets && (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", marginBottom: "4px", maxHeight: "200px", overflowY: "auto", paddingRight: "4px" }}>
          {PRODUCERS.map((p, i) => (
            <button key={i} onClick={() => { setProductionStyle(p.tags); setShowPresets(false); }} style={{
              background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.12)",
              borderRadius: "8px", padding: "8px 12px", cursor: "pointer",
              textAlign: "left", transition: "all 0.15s"
            }}>
              <div style={{ fontSize: "12px", color: "#F59E0B", fontWeight: "700", fontFamily: "'DM Sans', sans-serif" }}>{p.name}</div>
              <div style={{ fontSize: "11px", color: "#8A8070", fontFamily: "'DM Sans', sans-serif", lineHeight: "1.5", marginTop: "2px" }}>{p.tags}</div>
            </button>
          ))}
        </div>
      )}

      {productionStyle && (
        <div style={{
          background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.18)",
          borderRadius: "8px", padding: "8px 12px",
          fontSize: "11px", color: "#06B6D4", lineHeight: "1.5"
        }}>
          <span style={{ fontWeight: "700" }}>🎛 Production locked in.</span> Zeke will write lyrics that match this sonic direction and include the style tag in your Suno output.
        </div>
      )}
    </div>
  );
}

// ─── Tag component ────────────────────────────────────────────────────────────
function Tag({ color, children }) {
  return (
    <span style={{
      background: `${color}18`, border: `1px solid ${color}30`,
      color, borderRadius: "20px", padding: "3px 11px",
      fontSize: "11px", fontWeight: "700", textTransform: "capitalize"
    }}>{children}</span>
  );
}

// ─── Project Detail ───────────────────────────────────────────────────────────
function ProjectDetail({ project, setProjects, callAI, accentColor }) {
  const [aiNote, setAiNote] = useState("");
  const [asking, setAsking] = useState(false);
  const [question, setQuestion] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [manualSong, setManualSong] = useState({ title: "", topic: "", personas: ["NAS"], production: "" });

  const askZeke = async () => {
    if (!question) return;
    setAsking(true);
    const prompt = `Project: "${project.title}". Concept: ${project.concept}. Status: ${project.status}. ${project.complete}/${project.tracks} tracks done.\n\nQuestion: ${question}`;
    const result = await callAI([{ role: "user", content: prompt }]);
    setAiNote(result);
    setAsking(false);
  };

  const advanceStatus = () => {
    const order = ["concept", "writing", "mixing"];
    const next = order[order.indexOf(project.status) + 1];
    if (next) setProjects(p => p.map(proj => proj.id === project.id ? { ...proj, status: next } : proj));
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "13px", flexWrap: "wrap" }}>
        <button onClick={() => setProjects(p => p.map(proj =>
          proj.id === project.id && proj.complete < proj.tracks ? { ...proj, complete: proj.complete + 1 } : proj
        ))} style={{
          background: `${accentColor}15`, border: `1px solid ${accentColor}35`,
          color: accentColor, borderRadius: "9px", padding: "8px 15px", cursor: "pointer",
          fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif"
        }}>+ Track Done</button>
        {project.status !== "mixing" && (
          <button onClick={advanceStatus} style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
            color: "#555C6E", borderRadius: "9px", padding: "8px 15px", cursor: "pointer",
            fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif"
          }}>Advance →</button>
        )}
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "13px" }}>
        <button
          onClick={async () => {
            setAsking(true);
            const prompt = `Based on the album "${project.title}" (Concept: ${project.concept}), generate a cohesive tracklist of at least 10 tracks plus exactly 1 interlude. 
            Only respond with a list of titles and vibes. 
            Format: 
            1. TITLE: [title] | VIBE: [vibe]
            2. TITLE: [title] [INTERLUDE] | VIBE: [vibe]
            ...`;
            const response = await callAI([{ role: "user", content: prompt }]);
            const lines = response.split('\n');
            const newSongs = [];
            lines.forEach(line => {
              const match = line.match(/TITLE:\s*(.+?)\s*\|\s*VIBE:\s*(.+)/i);
              if (match) {
                newSongs.push({
                  id: Date.now() + Math.random(),
                  title: match[1],
                  vibe: match[2],
                  topic: match[2],
                  personas: ["NAS"],
                  production: "",
                  lyrics: ""
                });
              }
            });
            if (newSongs.length > 0) {
              setProjects(prev => prev.map(p => p.id === project.id ? { ...p, songs: [...(p.songs || []), ...newSongs] } : p));
            }
            setAsking(false);
          }}
          disabled={asking}
          style={{
            background: "rgba(20, 184, 166, 0.1)", border: "1px solid rgba(20, 184, 166, 0.3)",
            color: "#14B8A6", borderRadius: "9px", padding: "8px 15px", cursor: "pointer",
            fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif"
          }}
        >
          {asking ? "..." : "Generate Full Tracklist"}
        </button>

        <button
          onClick={async () => {
            setAsking(true);
            const existingTracks = (project.songs || []).map((s, i) => `${i + 1}. ${s.title} (${s.vibe})`).join("\n");
            const context = existingTracks ? `The album currently has these tracks:\n${existingTracks}\n\nWhat is the NEXT logical song to continue this story/theme?` : "This is the first song of the album.";
            
            const prompt = `Album: "${project.title}"
Concept: ${project.concept}

${context}

Generate exactly ONE unique song idea that follows the narrative.
Only respond with the title and vibe.
Format: TITLE: [title] | VIBE: [vibe]`;

            const response = await callAI([{ role: "user", content: prompt }]);
            const match = response.match(/TITLE:\s*(.+?)\s*\|\s*VIBE:\s*(.+)/i);
            if (match) {
              const newSong = {
                id: Date.now(),
                title: match[1],
                vibe: match[2],
                topic: match[2],
                personas: ["NAS"],
                production: "",
                lyrics: ""
              };
              setProjects(prev => prev.map(p => p.id === project.id ? { ...p, songs: [...(p.songs || []), newSong] } : p));
            }
            setAsking(false);
          }}
          disabled={asking}
          style={{
            background: "rgba(139, 92, 246, 0.1)", border: "1px solid rgba(139, 92, 246, 0.3)",
            color: "#8B5CF6", borderRadius: "9px", padding: "8px 15px", cursor: "pointer",
            fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif"
          }}
        >
          {asking ? "..." : "Generate Next Track →"}
        </button>
      </div>

      <div style={{ display: "flex", gap: "8px", alignItems: "center", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "11px", padding: "9px 13px" }}>
        <input value={question} onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => e.key === "Enter" && askZeke()}
          placeholder="Ask Zeke about this project..."
          style={{ flex: 1, background: "transparent", border: "none", color: "#C5C0B7", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }} />
        <button onClick={askZeke} disabled={asking || !question} style={{
          background: `${accentColor}18`, border: `1px solid ${accentColor}35`,
          color: accentColor, borderRadius: "8px", padding: "6px 14px", cursor: "pointer",
          fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif",
          opacity: (!question || asking) ? 0.35 : 1
        }}>{asking ? "..." : "Ask"}</button>
      </div>
      {aiNote && (
        <div style={{ marginTop: "12px", background: `${accentColor}08`, border: `1px solid ${accentColor}18`, borderRadius: "11px", padding: "14px 16px", fontSize: "13px", color: "#C5C0B7", lineHeight: "1.75", whiteSpace: "pre-wrap" }}>
          {aiNote}
        </div>
      )}

      {/* Songs List */}
      <div style={{ marginTop: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ fontSize: "11px", fontWeight: "700", color: "#3D4250", letterSpacing: "1px", textTransform: "uppercase" }}>Tracklist</div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={() => setShowAddForm(true)}
              style={{ background: "transparent", border: "none", color: accentColor, fontSize: "11px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
            >
              + Add Track Manually
            </button>
            <button
              onClick={async () => {
                setAsking(true);
                const prompt = `Based on the album "${project.title}" (Concept: ${project.concept}), generate a unique song idea. 
                Only respond with the title and a short 1-sentence vibe. 
                Format: TITLE: [title] | VIBE: [vibe]`;
                const response = await callAI([{ role: "user", content: prompt }]);
                const match = response.match(/TITLE:\s*(.+?)\s*\|\s*VIBE:\s*(.+)/i);
                if (match) {
                  const newSong = {
                    id: Date.now(),
                    title: match[1],
                    vibe: match[2],
                    topic: match[2],
                    personas: ["NAS"],
                    production: "",
                    lyrics: ""
                  };
                  setProjects(prev => prev.map(p => p.id === project.id ? { ...p, songs: [...(p.songs || []), newSong] } : p));
                }
                setAsking(false);
              }}
              disabled={asking}
              style={{ background: "transparent", border: "none", color: "#555C6E", fontSize: "11px", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
            >
              {asking ? "..." : "+ New Song Idea"}
            </button>
          </div>
        </div>

        {showAddForm && (
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
            <div style={{ fontSize: "12px", fontWeight: "700", color: "#F0EBE3", marginBottom: "12px" }}>Add New Track</div>

            <input
              value={manualSong.title}
              onChange={e => setManualSong({ ...manualSong, title: e.target.value })}
              placeholder="Song Title"
              style={{ width: "100%", background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "8px 12px", color: "#F0EBE3", fontSize: "13px", marginBottom: "10px", boxSizing: "border-box" }}
            />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", color: "#3D4250", textTransform: "uppercase" }}>Topic</div>
              <PDFUploadButton onTextExtracted={(text) => setManualSong({ ...manualSong, topic: text })} accentColor={accentColor} />
            </div>
            <textarea
              value={manualSong.topic}
              onChange={e => setManualSong({ ...manualSong, topic: e.target.value })}
              placeholder="What is this song about?"
              style={{ width: "100%", background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "8px 12px", color: "#F0EBE3", fontSize: "13px", marginBottom: "10px", height: "60px", resize: "none", boxSizing: "border-box" }}
            />

            <div style={{ marginBottom: "10px" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", color: "#3D4250", marginBottom: "6px", textTransform: "uppercase" }}>Personas</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {Object.keys(STYLES).map(key => {
                  const active = manualSong.personas.includes(key);
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        const next = active ? manualSong.personas.filter(p => p !== key) : [...manualSong.personas, key];
                        setManualSong({ ...manualSong, personas: next });
                      }}
                      style={{
                        background: active ? `${STYLES[key].color}25` : "rgba(255,255,255,0.03)",
                        border: `1px solid ${active ? STYLES[key].color : "rgba(255,255,255,0.08)"}`,
                        color: active ? STYLES[key].color : "#555C6E",
                        borderRadius: "15px", padding: "3px 10px", fontSize: "10px", fontWeight: "700", cursor: "pointer"
                      }}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              value={manualSong.production}
              onChange={e => setManualSong({ ...manualSong, production: e.target.value })}
              placeholder="Production Style (Optional)"
              style={{ width: "100%", background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "6px", padding: "8px 12px", color: "#F0EBE3", fontSize: "13px", marginBottom: "15px", boxSizing: "border-box" }}
            />

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => {
                  if (!manualSong.title) return;
                  const newSong = {
                    id: Date.now(),
                    ...manualSong,
                    vibe: manualSong.topic || "Manual entry",
                    lyrics: ""
                  };
                  setProjects(prev => prev.map(p => p.id === project.id ? { ...p, songs: [...(p.songs || []), newSong] } : p));
                  setManualSong({ title: "", topic: "", personas: ["NAS"], production: "" });
                  setShowAddForm(false);
                }}
                style={{ flex: 1, background: accentColor, border: "none", color: "#000", borderRadius: "6px", padding: "8px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
              >
                Add Track
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                style={{ background: "rgba(255,255,255,0.05)", border: "none", color: "#C5C0B7", borderRadius: "6px", padding: "8px 15px", fontSize: "12px", fontWeight: "700", cursor: "pointer" }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {(project.songs || []).length === 0 && (
            <div style={{ padding: "20px", textAlign: "center", border: "1px dashed rgba(255,255,255,0.05)", borderRadius: "10px", fontSize: "12px", color: "#2E3340" }}>
              No songs yet. Generate an idea to get started.
            </div>
          )}
          {(project.songs || []).map(song => (
            <div key={song.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", padding: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#F0EBE3", fontFamily: "'Playfair Display', serif" }}>{song.title}</div>
                  <div style={{ fontSize: "11px", color: "#3D4250", marginTop: "2px" }}>{song.vibe}</div>
                  {(song.personas?.length > 0 || song.production) && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "6px" }}>
                      {song.personas?.map(p => (
                        <span key={p} style={{ fontSize: "9px", color: STYLES[p]?.color, background: `${STYLES[p]?.color}15`, padding: "1.5px 6px", borderRadius: "10px", fontWeight: "700" }}>{p}</span>
                      ))}
                      {song.production && (
                        <span style={{ fontSize: "9px", color: "#06B6D4", background: "rgba(6,182,212,0.1)", padding: "1.5px 6px", borderRadius: "10px", fontWeight: "700" }}>🎛 Production</span>
                      )}
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={() => {
                      // Logic to jump to Studio with full song context
                      window.dispatchEvent(new CustomEvent('switch-to-studio', {
                        detail: {
                          topic: song.topic || song.vibe,
                          personas: song.personas || ["NAS"],
                          production: song.production || ""
                        }
                      }));
                    }}
                    style={{ background: "rgba(255,255,255,0.05)", border: "none", color: "#F0EBE3", borderRadius: "6px", padding: "4px 10px", fontSize: "10px", fontWeight: "700", cursor: "pointer" }}
                  >
                    Write
                  </button>
                  <button
                    onClick={() => {
                      setProjects(prev => prev.map(p => p.id === project.id ? { ...p, songs: (p.songs || []).filter(s => s.id !== song.id) } : p));
                    }}
                    style={{ background: "rgba(239, 68, 68, 0.1)", border: "none", color: "#EF4444", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: "700", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function ZekeDashboard() {
  const width = useWindowWidth();
  const isMobile = width < 768;

  const [activeTab, setActiveTab] = useState("write");
  const [projects, setProjects] = useState(initialProjects);
  const [selectedProject, setSelectedProject] = useState(null);
  const [newProjectModal, setNewProjectModal] = useState(false);
  const [newProject, setNewProject] = useState({ title: "", concept: "", tracks: 12, color: "#F59E0B", songs: [] });

  const [writeMode, setWriteMode] = useState("bars");
  const [styleBlend, setStyleBlend] = useState({ NAS: true, PUN: false, LOS: false, KRAYZIE: false, USHER: false, VELVET: false, PIVOT: false, SLICK: false });
  const [mood, setMood] = useState("Gritty");
  const [topic, setTopic] = useState("");
  const [referenceLines, setReferenceLines] = useState("");
  const [productionStyle, setProductionStyle] = useState("");

  const [chatHistory, setChatHistory] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [vault, setVault] = useState([]);
  const [vaultNote, setVaultNote] = useState("");
  const [latestResponse, setLatestResponse] = useState("");

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, isLoading]);

  useEffect(() => {
    const handleSwitch = (e) => {
      setActiveTab("write");
      setTopic(e.detail.topic);
      setWriteMode(e.detail.writeMode || "bars");
      if (e.detail.production) setProductionStyle(e.detail.production);
      if (e.detail.personas) {
        const nextBlend = { ...styleBlend };
        Object.keys(nextBlend).forEach(k => nextBlend[k] = false);
        e.detail.personas.forEach(p => { if (nextBlend[p] !== undefined) nextBlend[p] = true; });
        setStyleBlend(nextBlend);
      }
    };
    window.addEventListener('switch-to-studio', handleSwitch);
    return () => window.removeEventListener('switch-to-studio', handleSwitch);
  }, [styleBlend]);

  const getActiveStyles = () => Object.entries(styleBlend).filter(([, v]) => v).map(([k]) => k);

  const buildPrompt = () => {
    const styles = getActiveStyles();
    const modeMap = {
      bars: "Write a 16-bar verse. ONLY write the verse. Do NOT write a hook, chorus, or any other section.",
      hook: "Write a hook (8 lines max, impossible to forget)",
      bridge: "Write a bridge that shifts the emotional energy",
      fulltrack: `Write a COMPLETE, full-length song formatted entirely for Suno AI. Include ALL of the following sections in order, each with a proper [bracket tag] and a performance direction note inside the bracket:

[Intro] — 4 to 8 lines, set the tone and atmosphere
[Verse 1] — 16 bars, establish the story and theme
[Pre-Hook] — 4 to 6 lines, build tension into the hook
[Hook] — 8 lines, the emotional core, must be anthemic and repeatable
[Verse 2] — 16 bars, deepen the story, raise the stakes
[Bridge] — 6 to 10 lines, emotional or sonic shift, contrast the hook
[Hook] — repeat the hook, same or slightly varied
[Outro] — 4 to 8 lines, bring it home, resolve or leave it open

Apply ALL selected styles across the track. Verses use the rap styles; hook and outro use Usher-level melody and polish even if Usher is not selected. Total lyric output must be full and complete, not abbreviated.`,
      feedback: "Give brutal, honest feedback on these bars",
      concept: "Develop a full album/EP concept",
    };
    const styleNote = styles.length > 1
      ? `CRITICAL STYLISTIC INSTRUCTION: You MUST BLEND ALL of these vocal/lyric styles together simultaneously throughout the ENTIRE generation: ${styles.join(", ")} (${styles.map(s => STYLES[s].desc).join("; ")}). Do NOT just do one style per verse. Merge their characteristics into a single cohesive hybrid voice.`
      : styles.length === 1
        ? `Apply this vocal/lyric style: ${styles[0]} (${STYLES[styles[0]].desc}).`
        : "";

    let finalProdStyle = productionStyle;
    if (styles.includes("VELVET")) {
      const velvetTags = "Smooth contemporary R&B male lyric tenor vocal with a bright forward tone, gospel-influenced melismatic runs, controlled pentatonic riffs, expressive mixed voice in the upper register, rhythmic conversational phrasing slightly behind the beat, dynamic delivery that moves from intimate breathy verses to powerful emotional choruses, with occasional airy falsetto lifts and layered soulful ad-libs.";
      finalProdStyle = finalProdStyle ? `${finalProdStyle}, ${velvetTags}` : velvetTags;
    }

    const topicVal = writeMode === "feedback" || writeMode === "concept" ? referenceLines : topic;
    const prodNote = finalProdStyle ? `\n\nPRODUCTION STYLE (the beat): ${finalProdStyle}\nWrite lyrics that match this sonic direction. Include the production style as a [style: ...] tag at the very top of the lyrics output so it can be copy-pasted into Suno's style field.` : "";
    return `${modeMap[writeMode]}. ${styleNote} Mood: ${mood}.${topicVal ? `\n\n${writeMode === "feedback" ? "Bars to review" : "Topic/Direction"}: ${topicVal}` : ""}${prodNote}`.trim();
  };

  const callAI = async (messages) => {
    let apiKey = "AIzaSyD6WEsQUZWVjwmYtM_GduQ2VhmjLY71TVQ";

    try {
      const geminiMessages = messages.map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: ZEKE_SYSTEM_PROMPT }] },
          contents: geminiMessages,
          generationConfig: {
            maxOutputTokens: writeMode === "fulltrack" ? 4000 : 1000,
          }
        }),
      });
      const data = await res.json();
      if (data.error) {
        if (data.error.code === 400 || data.error.code === 403) {
          localStorage.removeItem("Z_GEMINI_KEY");
          return "Invalid API Key. Please click Run It to enter it again.";
        }
        return `API Error: ${data.error.message}`;
      }
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "Signal lost. Try again.";
    } catch (err) {
      return `System error. Check your connection (${err.message}).`;
    }
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    const prompt = buildPrompt();
    const newHistory = [{ role: "user", content: prompt }];
    const result = await callAI(newHistory);
    const full = [...newHistory, { role: "assistant", content: result }];
    setChatHistory(full);
    setLatestResponse(result);
    setIsLoading(false);
  };

  const handleFollowUp = async () => {
    if (!currentInput.trim() || isLoading) return;
    setIsLoading(true);
    const newHistory = [...chatHistory, { role: "user", content: currentInput }];
    setChatHistory(newHistory);
    setCurrentInput("");
    const result = await callAI(newHistory);
    const full = [...newHistory, { role: "assistant", content: result }];
    setChatHistory(full);
    setLatestResponse(result);
    setIsLoading(false);
  };

  const saveToVault = () => {
    if (!latestResponse) return;
    setVault(v => [{ id: Date.now(), content: latestResponse, mode: writeMode, mood, styles: getActiveStyles(), topic, productionStyle, note: vaultNote, date: new Date().toLocaleDateString() }, ...v]);
    setVaultNote("");
  };

  const addProject = () => {
    if (!newProject.title) return;
    setProjects(p => [...p, { id: Date.now(), ...newProject, status: "concept", complete: 0 }]);
    setNewProject({ title: "", concept: "", tracks: 12, color: "#F59E0B" });
    setNewProjectModal(false);
  };

  // ── Shared control panels content (rendered differently on mobile vs desktop)
  const controlPanels = isMobile ? (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "14px" }}>
      <CollapsiblePanel label="Mode" icon="🎚️" defaultOpen={true}>
        <ModeSelector writeMode={writeMode} setWriteMode={setWriteMode} />
      </CollapsiblePanel>
      <CollapsiblePanel label="Style Blend" icon="🎨">
        <StyleBlend styleBlend={styleBlend} setStyleBlend={setStyleBlend} />
      </CollapsiblePanel>
      <CollapsiblePanel label="Energy / Mood" icon="⚡">
        <MoodPicker mood={mood} setMood={setMood} />
      </CollapsiblePanel>
      <CollapsiblePanel label="Production Style" icon="🎛️">
        <ProductionStyle productionStyle={productionStyle} setProductionStyle={setProductionStyle} />
      </CollapsiblePanel>
      <CollapsiblePanel label={writeMode === "feedback" ? "Drop The Bars" : writeMode === "concept" ? "The Vision" : writeMode === "fulltrack" ? "Track Direction" : "Topic"} icon="✍️">
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "8px" }}>
          <PDFUploadButton onTextExtracted={(text) => writeMode === "feedback" || writeMode === "concept" ? setReferenceLines(text) : setTopic(text)} />
        </div>
        <textarea
          value={writeMode === "feedback" || writeMode === "concept" ? referenceLines : topic}
          onChange={e => writeMode === "feedback" || writeMode === "concept" ? setReferenceLines(e.target.value) : setTopic(e.target.value)}
          placeholder={
            writeMode === "feedback" ? "Paste bars. Zeke will be honest." :
              writeMode === "concept" ? "Album title, theme, emotional arc..." :
                writeMode === "fulltrack" ? "Theme, story, feeling, title — give Zeke the direction." :
                  "What's this verse about?"
          }
          rows={writeMode === "fulltrack" ? 4 : 3}
          style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#C5C0B7", padding: "11px 13px", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", resize: "vertical", lineHeight: "1.65", transition: "border-color 0.2s" }}
        />
        {writeMode === "bars" && (
          <textarea
            value={referenceLines} onChange={e => setReferenceLines(e.target.value)}
            placeholder="Reference lines to build from (optional)..."
            rows={2}
            style={{ marginTop: "8px", width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#C5C0B7", padding: "11px 13px", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", resize: "vertical", lineHeight: "1.65" }}
          />
        )}
      </CollapsiblePanel>
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <Panel label="Mode" icon="🎚️">
        <ModeSelector writeMode={writeMode} setWriteMode={setWriteMode} />
      </Panel>
      <Panel label="Style Blend" icon="🎨">
        <StyleBlend styleBlend={styleBlend} setStyleBlend={setStyleBlend} />
      </Panel>
      <Panel label="Energy" icon="⚡">
        <MoodPicker mood={mood} setMood={setMood} />
      </Panel>
      <Panel label="Production Style" icon="🎛️">
        <ProductionStyle productionStyle={productionStyle} setProductionStyle={setProductionStyle} />
      </Panel>
      <Panel label={writeMode === "feedback" ? "Drop The Bars" : writeMode === "concept" ? "The Vision" : writeMode === "fulltrack" ? "Track Direction" : "Topic"} icon="✍️">
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
          <PDFUploadButton onTextExtracted={(text) => writeMode === "feedback" || writeMode === "concept" ? setReferenceLines(text) : setTopic(text)} />
        </div>
        <textarea
          value={writeMode === "feedback" || writeMode === "concept" ? referenceLines : topic}
          onChange={e => writeMode === "feedback" || writeMode === "concept" ? setReferenceLines(e.target.value) : setTopic(e.target.value)}
          placeholder={
            writeMode === "feedback" ? "Paste bars. Zeke will be honest." :
              writeMode === "concept" ? "Album title, theme, emotional arc..." :
                writeMode === "fulltrack" ? "Theme, story, feeling, title — give Zeke the direction." :
                  "What's this verse about?"
          }
          rows={writeMode === "fulltrack" ? 5 : 4}
          style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#C5C0B7", padding: "11px 13px", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", resize: "vertical", lineHeight: "1.65", transition: "border-color 0.2s" }}
        />
      </Panel>
      {writeMode === "bars" && (
        <Panel label="Reference Lines" icon="📌">
          <textarea
            value={referenceLines} onChange={e => setReferenceLines(e.target.value)}
            placeholder="Lines to build from (optional)..."
            rows={3}
            style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#C5C0B7", padding: "11px 13px", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", resize: "vertical", lineHeight: "1.65", transition: "border-color 0.2s" }}
          />
        </Panel>
      )}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0C0D10", color: "#E2DDD6", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Playfair+Display:wght@700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2d35; border-radius: 4px; }
        textarea, input { caret-color: #F59E0B; }
        textarea:focus, input:focus { outline: none !important; border-color: rgba(245,158,11,0.4) !important; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink { 0%,100%{opacity:0.2} 50%{opacity:1} }
        @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
        @keyframes glow { 0%,100%{box-shadow:0 0 10px rgba(245,158,11,0.2)} 50%{box-shadow:0 0 24px rgba(245,158,11,0.5)} }
        @keyframes pulseZeke { 0%,100%{transform:scale(1);box-shadow:0 0 20px rgba(245,158,11,0.2),inset 0 0 20px rgba(239,68,68,0.2)} 50%{transform:scale(1.05);box-shadow:0 0 50px rgba(245,158,11,0.6),inset 0 0 40px rgba(239,68,68,0.5)} }
        @keyframes textGlow { 0%,100%{opacity:0.6;text-shadow:0 0 10px rgba(245,158,11,0)} 50%{opacity:1;text-shadow:0 0 20px rgba(245,158,11,0.8)} }
        .pressable { cursor: pointer; transition: all 0.12s ease; }
        .pressable:active { transform: scale(0.97); }
        .project-card { transition: all 0.2s ease; cursor: pointer; }
        .project-card:hover { transform: translateY(-2px); }
        .tab-btn:hover { background: rgba(255,255,255,0.07) !important; }
      `}</style>

      {/* Ambient glow */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-200px", left: "10%", width: "600px", height: "600px", background: "radial-gradient(circle,rgba(245,158,11,0.04),transparent 70%)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: "-100px", right: "5%", width: "500px", height: "500px", background: "radial-gradient(circle,rgba(139,92,246,0.04),transparent 70%)", borderRadius: "50%" }} />
      </div>

      {/* HEADER */}
      <header style={{
        background: "rgba(12,13,16,0.95)", backdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: isMobile ? "0 16px" : "0 28px",
        height: isMobile ? "56px" : "62px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: isMobile ? "32px" : "38px", height: isMobile ? "32px" : "38px",
            borderRadius: "10px", background: "linear-gradient(135deg,#F59E0B,#EF4444)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: isMobile ? "15px" : "17px", fontWeight: "900", color: "#fff",
            fontFamily: "'Playfair Display', serif", boxShadow: "0 4px 14px rgba(245,158,11,0.35)"
          }}>Z</div>
          {!isMobile && (
            <div>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#F0EBE3", fontFamily: "'Playfair Display', serif" }}>Zeke Cross</div>
              <div style={{ fontSize: "10px", color: "#3D4250", letterSpacing: "0.8px", textTransform: "uppercase" }}>EP · Ghost · Legend</div>
            </div>
          )}
          {isMobile && <span style={{ fontSize: "14px", fontWeight: "700", color: "#F0EBE3", fontFamily: "'Playfair Display', serif" }}>Zeke Cross</span>}
        </div>

        {/* NAV — bottom bar on mobile, top bar on desktop */}
        {!isMobile && (
          <nav style={{ display: "flex", gap: "2px", background: "rgba(255,255,255,0.03)", padding: "4px", borderRadius: "13px", border: "1px solid rgba(255,255,255,0.05)" }}>
            {[{ key: "write", label: "Studio", emoji: "✦" }, { key: "projects", label: "Projects", emoji: "◈" }, { key: "vault", label: "Vault", emoji: "⬡" }].map(({ key, label, emoji }) => (
              <button key={key} className="tab-btn" onClick={() => setActiveTab(key)} style={{
                background: activeTab === key ? "rgba(255,255,255,0.07)" : "transparent",
                color: activeTab === key ? "#F0EBE3" : "#454A58",
                border: "none", padding: "7px 18px", borderRadius: "9px", cursor: "pointer",
                fontSize: "13px", fontWeight: "600", fontFamily: "'DM Sans', sans-serif",
                display: "flex", alignItems: "center", gap: "7px", transition: "all 0.15s"
              }}>
                <span style={{ fontSize: "10px", color: activeTab === key ? "#F59E0B" : "#454A58" }}>{emoji}</span>
                {label}
              </button>
            ))}
          </nav>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#10B981", boxShadow: "0 0 8px rgba(16,185,129,0.7)", animation: "glow 2s ease infinite" }} />
          {!isMobile && <span style={{ fontSize: "12px", color: "#3D4250" }}>Live</span>}
        </div>
      </header>

      {/* MOBILE BOTTOM NAV */}
      {isMobile && (
        <nav style={{
          position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
          background: "rgba(12,13,16,0.97)", backdropFilter: "blur(20px)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex", height: "60px"
        }}>
          {[{ key: "write", label: "Studio", emoji: "✦" }, { key: "projects", label: "Projects", emoji: "◈" }, { key: "vault", label: "Vault", emoji: "⬡" }].map(({ key, label, emoji }) => (
            <button key={key} onClick={() => setActiveTab(key)} style={{
              flex: 1, background: "transparent", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px"
            }}>
              <span style={{ fontSize: "16px", color: activeTab === key ? "#F59E0B" : "#2E3340", transition: "color 0.15s" }}>{emoji}</span>
              <span style={{ fontSize: "10px", fontWeight: "700", color: activeTab === key ? "#F59E0B" : "#2E3340", letterSpacing: "0.5px", fontFamily: "'DM Sans', sans-serif", transition: "color 0.15s" }}>{label}</span>
            </button>
          ))}
        </nav>
      )}

      <main style={{
        padding: isMobile ? "16px 14px" : "28px 28px",
        paddingBottom: isMobile ? "80px" : "28px",
        width: "100%", position: "relative", zIndex: 1
      }}>

        {/* ── STUDIO TAB ── */}
        {activeTab === "write" && (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            {isMobile ? (
              /* ── MOBILE: single column stacked ── */
              <div>
                {controlPanels}

                {writeMode === "fulltrack" && (
                  <div style={{ background: "rgba(6,182,212,0.07)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: "11px", padding: "11px 14px", display: "flex", gap: "10px", alignItems: "flex-start", marginBottom: "12px" }}>
                    <span style={{ fontSize: "15px", flexShrink: 0 }}>🎬</span>
                    <div>
                      <div style={{ fontSize: "11px", fontWeight: "700", color: "#06B6D4", marginBottom: "3px" }}>Full Track Mode</div>
                      <div style={{ fontSize: "11px", color: "#2E5A65", lineHeight: "1.55" }}>Intro → V1 → Pre-Hook → Hook → V2 → Bridge → Hook → Outro. All Suno-ready.</div>
                    </div>
                  </div>
                )}

                <button className="pressable" onClick={handleGenerate} disabled={isLoading} style={{
                  width: "100%", background: isLoading ? "rgba(245,158,11,0.15)" : "linear-gradient(135deg,#F59E0B,#F97316)",
                  border: "none", borderRadius: "13px", padding: "15px",
                  color: isLoading ? "#F59E0B" : "#fff", fontSize: "15px", fontWeight: "700",
                  fontFamily: "'DM Sans', sans-serif", cursor: isLoading ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  boxShadow: isLoading ? "none" : "0 4px 18px rgba(245,158,11,0.3)", marginBottom: "16px"
                }}>
                  {isLoading
                    ? <><span style={{ width: "15px", height: "15px", border: "2px solid rgba(245,158,11,0.3)", borderTopColor: "#F59E0B", borderRadius: "50%", display: "inline-block", animation: "spin 0.75s linear infinite" }} /> Working...</>
                    : <><span>▶</span> Run It</>}
                </button>

                {/* Chat output */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {chatHistory.length === 0 && !isLoading && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 20px", gap: "12px", color: "#2A2E3A", textAlign: "center" }}>
                      <div style={{ width: "52px", height: "52px", borderRadius: "15px", background: "linear-gradient(135deg,rgba(245,158,11,0.1),rgba(239,68,68,0.08))", border: "1px solid rgba(245,158,11,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>🎤</div>
                      <div style={{ fontSize: "14px", fontWeight: "600", color: "#3A3F4E" }}>Studio is ready.</div>
                      <div style={{ fontSize: "12px", color: "#262A34" }}>Set your options above and hit Run It.</div>
                    </div>
                  )}
                  {chatHistory.map((msg, i) => (
                    <div key={i} style={{ animation: "fadeUp 0.25s ease" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                        <div style={{ width: "24px", height: "24px", borderRadius: "7px", flexShrink: 0, background: msg.role === "user" ? "rgba(255,255,255,0.05)" : "linear-gradient(135deg,#F59E0B,#EF4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "900", color: "#fff", fontFamily: "'Playfair Display', serif", boxShadow: msg.role === "assistant" ? "0 2px 8px rgba(245,158,11,0.3)" : "none" }}>
                          {msg.role === "user" ? "Y" : "Z"}
                        </div>
                        <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: msg.role === "user" ? "#3A3F4E" : "#F59E0B" }}>
                          {msg.role === "user" ? "You" : "Zeke"}
                        </span>
                      </div>
                      {msg.role === "assistant"
                        ? <ZekeMessageRenderer content={msg.content} />
                        : <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "13px", padding: "14px 16px", fontSize: "13px", lineHeight: "1.8", color: "#484D5C", whiteSpace: "pre-wrap" }}>{msg.content}</div>}
                    </div>
                  ))}
                  {isLoading && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "24px", animation: "fadeUp 0.3s ease" }}>
                      <div style={{ position: "relative", width: "80px", height: "80px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <div style={{ position: "absolute", inset: "-10px", borderRadius: "50%", border: "2px solid rgba(245,158,11,0.2)", borderTopColor: "#F59E0B", borderRightColor: "#EF4444", animation: "spin 1.5s linear infinite" }} />
                        <div style={{ position: "absolute", inset: "-20px", borderRadius: "50%", border: "1px dashed rgba(239,68,68,0.15)", borderBottomColor: "#EF4444", borderLeftColor: "#F59E0B", animation: "spin 2.5s linear infinite reverse" }} />
                        <div style={{ width: "100%", height: "100%", borderRadius: "20px", background: "linear-gradient(135deg,#F59E0B,#EF4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "36px", fontWeight: "900", color: "#fff", fontFamily: "'Playfair Display', serif", animation: "pulseZeke 2s ease-in-out infinite" }}>Z</div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                        <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: "2px", textTransform: "uppercase", color: "#F59E0B", fontFamily: "'DM Sans', sans-serif", animation: "textGlow 2s ease-in-out infinite" }}>Zeke is writing</div>
                        <div style={{ fontSize: "12px", color: "#A09B90", fontStyle: "italic", animation: "textGlow 2s ease-in-out infinite reverse" }}>Structuring bars...</div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Follow up */}
                {chatHistory.length > 0 && (
                  <div style={{ marginTop: "14px", display: "flex", gap: "8px", alignItems: "center", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "13px", padding: "10px 13px" }}>
                    <input value={currentInput} onChange={e => setCurrentInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleFollowUp()}
                      placeholder='"Darker", "trim it", "rewrite bar 4"...'
                      style={{ flex: 1, background: "transparent", border: "none", color: "#C5C0B7", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }} />
                    <button className="pressable" onClick={handleFollowUp} disabled={isLoading || !currentInput.trim()} style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", color: "#F59E0B", borderRadius: "9px", padding: "8px 16px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif", opacity: (!currentInput.trim() || isLoading) ? 0.35 : 1 }}>Send</button>
                  </div>
                )}

                {/* Save to vault */}
                {latestResponse && (
                  <div style={{ marginTop: "10px", display: "flex", gap: "8px", alignItems: "center", background: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.12)", borderRadius: "13px", padding: "10px 13px" }}>
                    <input value={vaultNote} onChange={e => setVaultNote(e.target.value)} placeholder="Vault note (optional)..."
                      style={{ flex: 1, background: "transparent", border: "none", color: "#C5C0B7", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }} />
                    <button className="pressable" onClick={saveToVault} style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.28)", color: "#10B981", borderRadius: "9px", padding: "8px 14px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>Save</button>
                  </div>
                )}
              </div>
            ) : (
              /* ── DESKTOP: two-column ── */
              <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "24px", alignItems: "start", width: "100%" }}>
                <div style={{ position: "sticky", top: "84px" }}>
                  {controlPanels}

                  {writeMode === "fulltrack" && (
                    <div style={{ marginTop: "12px", background: "rgba(6,182,212,0.07)", border: "1px solid rgba(6,182,212,0.2)", borderRadius: "11px", padding: "11px 14px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <span style={{ fontSize: "15px", flexShrink: 0 }}>🎬</span>
                      <div>
                        <div style={{ fontSize: "11px", fontWeight: "700", color: "#06B6D4", marginBottom: "3px" }}>Full Track Mode</div>
                        <div style={{ fontSize: "11px", color: "#2E5A65", lineHeight: "1.55" }}>Intro → V1 → Pre-Hook → Hook → V2 → Bridge → Hook → Outro. All Suno-ready. May take a moment.</div>
                      </div>
                    </div>
                  )}

                  <button className="pressable" onClick={handleGenerate} disabled={isLoading} style={{
                    marginTop: "12px", width: "100%",
                    background: isLoading ? "rgba(245,158,11,0.15)" : "linear-gradient(135deg,#F59E0B,#F97316)",
                    border: "none", borderRadius: "12px", padding: "14px",
                    color: isLoading ? "#F59E0B" : "#fff", fontSize: "14px", fontWeight: "700",
                    fontFamily: "'DM Sans', sans-serif", cursor: isLoading ? "not-allowed" : "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                    boxShadow: isLoading ? "none" : "0 4px 18px rgba(245,158,11,0.25)"
                  }}>
                    {isLoading
                      ? <><span style={{ width: "15px", height: "15px", border: "2px solid rgba(245,158,11,0.3)", borderTopColor: "#F59E0B", borderRadius: "50%", display: "inline-block", animation: "spin 0.75s linear infinite" }} /> Zeke is working...</>
                      : <><span style={{ fontSize: "15px" }}>▶</span> Run It</>}
                  </button>
                </div>

                {/* Right: chat */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "18px", minHeight: "460px", maxHeight: "520px", overflowY: "auto", padding: "22px", display: "flex", flexDirection: "column", gap: "22px" }}>
                    {chatHistory.length === 0 && !isLoading && (
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "14px", padding: "40px 0", textAlign: "center" }}>
                        <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "linear-gradient(135deg,rgba(245,158,11,0.1),rgba(239,68,68,0.08))", border: "1px solid rgba(245,158,11,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>🎤</div>
                        <div style={{ fontSize: "14px", fontWeight: "600", color: "#3A3F4E" }}>Studio is ready.</div>
                        <div style={{ fontSize: "12px", color: "#262A34", maxWidth: "240px", lineHeight: "1.6" }}>Configure settings and hit Run It.</div>
                      </div>
                    )}
                    {chatHistory.map((msg, i) => (
                      <div key={i} style={{ animation: "fadeUp 0.25s ease" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "9px" }}>
                          <div style={{ width: "26px", height: "26px", borderRadius: "8px", flexShrink: 0, background: msg.role === "user" ? "rgba(255,255,255,0.05)" : "linear-gradient(135deg,#F59E0B,#EF4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "900", color: "#fff", fontFamily: "'Playfair Display', serif", boxShadow: msg.role === "assistant" ? "0 2px 8px rgba(245,158,11,0.3)" : "none" }}>
                            {msg.role === "user" ? "Y" : "Z"}
                          </div>
                          <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: msg.role === "user" ? "#3A3F4E" : "#F59E0B" }}>
                            {msg.role === "user" ? "You" : "Zeke"}
                          </span>
                        </div>
                        {msg.role === "assistant"
                          ? <ZekeMessageRenderer content={msg.content} />
                          : <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: "13px", padding: "16px 18px", fontSize: "13.5px", lineHeight: "1.85", color: "#484D5C", whiteSpace: "pre-wrap" }}>{msg.content}</div>}
                      </div>
                    ))}
                    {isLoading && (
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 0", gap: "24px", animation: "fadeUp 0.3s ease", flex: 1 }}>
                        <div style={{ position: "relative", width: "90px", height: "90px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <div style={{ position: "absolute", inset: "-15px", borderRadius: "50%", border: "2px solid rgba(245,158,11,0.2)", borderTopColor: "#F59E0B", borderRightColor: "#EF4444", animation: "spin 1.5s linear infinite" }} />
                          <div style={{ position: "absolute", inset: "-30px", borderRadius: "50%", border: "1px dashed rgba(239,68,68,0.15)", borderBottomColor: "#EF4444", borderLeftColor: "#F59E0B", animation: "spin 2.5s linear infinite reverse" }} />
                          <div style={{ width: "100%", height: "100%", borderRadius: "24px", background: "linear-gradient(135deg,#F59E0B,#EF4444)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", fontWeight: "900", color: "#fff", fontFamily: "'Playfair Display', serif", animation: "pulseZeke 2s ease-in-out infinite" }}>Z</div>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                          <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: "3px", textTransform: "uppercase", color: "#F59E0B", fontFamily: "'DM Sans', sans-serif", animation: "textGlow 2s ease-in-out infinite" }}>Zeke is writing</div>
                          <div style={{ fontSize: "13px", color: "#A09B90", fontStyle: "italic", animation: "textGlow 2s ease-in-out infinite reverse" }}>Ghostwriting in progress...</div>
                        </div>
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {chatHistory.length > 0 && (
                    <div style={{ display: "flex", gap: "10px", alignItems: "center", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "13px", padding: "10px 14px" }}>
                      <input value={currentInput} onChange={e => setCurrentInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleFollowUp()}
                        placeholder='"Darker", "trim it", "rewrite bar 4", "add a bridge"...'
                        style={{ flex: 1, background: "transparent", border: "none", color: "#C5C0B7", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }} />
                      <button className="pressable" onClick={handleFollowUp} disabled={isLoading || !currentInput.trim()} style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", color: "#F59E0B", borderRadius: "9px", padding: "8px 18px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif", opacity: (!currentInput.trim() || isLoading) ? 0.35 : 1 }}>Send ↵</button>
                    </div>
                  )}

                  {latestResponse && (
                    <div style={{ display: "flex", gap: "10px", alignItems: "center", background: "rgba(16,185,129,0.04)", border: "1px solid rgba(16,185,129,0.12)", borderRadius: "13px", padding: "10px 14px" }}>
                      <span style={{ fontSize: "15px" }}>⬡</span>
                      <input value={vaultNote} onChange={e => setVaultNote(e.target.value)} placeholder="Add a vault note (optional)..."
                        style={{ flex: 1, background: "transparent", border: "none", color: "#C5C0B7", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }} />
                      <button className="pressable" onClick={saveToVault} style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.28)", color: "#10B981", borderRadius: "9px", padding: "8px 16px", cursor: "pointer", fontSize: "12px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>Save to Vault</button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── PROJECTS TAB ── */}
        {activeTab === "projects" && (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? "20px" : "24px", color: "#F0EBE3", marginBottom: "3px" }}>Projects</h2>
                <p style={{ fontSize: "13px", color: "#3D4250" }}>{projects.length} in the system</p>
              </div>
              <button className="pressable" onClick={() => setNewProjectModal(true)} style={{ background: "linear-gradient(135deg,#F59E0B,#F97316)", border: "none", borderRadius: "10px", padding: isMobile ? "9px 14px" : "10px 20px", color: "#fff", fontSize: "13px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif", cursor: "pointer", boxShadow: "0 4px 14px rgba(245,158,11,0.25)" }}>+ New</button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(320px,1fr))", gap: "14px" }}>
              {projects.map(p => {
                const pct = Math.round((p.complete / p.tracks) * 100);
                const sc = STATUS_CONFIG[p.status];
                const isSel = selectedProject?.id === p.id;
                return (
                  <div key={p.id} className="project-card" onClick={() => setSelectedProject(isSel ? null : p)} style={{ background: isSel ? `linear-gradient(135deg,${p.color}08,rgba(255,255,255,0.015))` : "rgba(255,255,255,0.02)", border: `1px solid ${isSel ? p.color + "35" : "rgba(255,255,255,0.055)"}`, borderRadius: "16px", padding: "20px", boxShadow: isSel ? `0 8px 32px ${p.color}12` : "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "11px", background: `linear-gradient(135deg,${p.color}25,${p.color}10)`, border: `1px solid ${p.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "900", color: p.color, fontFamily: "'Playfair Display', serif" }}>{p.title[0]}</div>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <div style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.color}35`, borderRadius: "20px", padding: "4px 12px", fontSize: "11px", fontWeight: "700" }}>{sc.label}</div>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`Delete project "${p.title}"?`)) {
                              setProjects(prev => prev.filter(proj => proj.id !== p.id));
                              if (selectedProject?.id === p.id) setSelectedProject(null);
                            }
                          }}
                          style={{ background: "rgba(239, 68, 68, 0.1)", border: "none", color: "#EF4444", borderRadius: "8px", padding: "4px 8px", fontSize: "11px", fontWeight: "700", cursor: "pointer", transition: "all 0.2s" }}
                          title="Delete Project"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#F0EBE3", marginBottom: "6px", fontFamily: "'Playfair Display', serif" }}>{p.title}</div>
                    <div style={{ fontSize: "13px", color: "#3D4250", marginBottom: "18px", lineHeight: "1.5" }}>{p.concept}</div>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                        <span style={{ fontSize: "11px", color: "#2E3340", fontWeight: "600" }}>{p.complete}/{p.tracks} tracks</span>
                        <span style={{ fontSize: "12px", color: p.color, fontWeight: "800" }}>{pct}%</span>
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: "8px", height: "4px", overflow: "hidden" }}>
                        <div style={{ height: "100%", borderRadius: "8px", background: `linear-gradient(90deg,${p.color},${p.color}80)`, width: `${pct}%`, transition: "width 0.5s ease", boxShadow: pct > 0 ? `0 0 8px ${p.color}60` : "none" }} />
                      </div>
                    </div>
                    {isSel && (
                      <div onClick={e => e.stopPropagation()} style={{ marginTop: "18px", paddingTop: "18px", borderTop: `1px solid ${p.color}20` }}>
                        <ProjectDetail project={p} setProjects={setProjects} callAI={callAI} accentColor={p.color} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {newProjectModal && (
              <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)", display: "flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: "center", zIndex: 200 }}>
                <div style={{ background: "#13151A", border: "1px solid rgba(255,255,255,0.08)", borderRadius: isMobile ? "20px 20px 0 0" : "22px", padding: "28px", width: isMobile ? "100%" : "440px", boxShadow: "0 32px 80px rgba(0,0,0,0.7)", animation: "fadeUp 0.2s ease" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#F0EBE3", marginBottom: "22px" }}>New Project</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <input value={newProject.title} onChange={e => setNewProject(n => ({ ...n, title: e.target.value }))} placeholder="Project title..." style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "11px", color: "#E2DDD6", padding: "12px 15px", fontSize: "14px", fontFamily: "'DM Sans', sans-serif", fontWeight: "600" }} />
                    <textarea value={newProject.concept} onChange={e => setNewProject(n => ({ ...n, concept: e.target.value }))} placeholder="Core concept — one sentence..." rows={3} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "11px", color: "#E2DDD6", padding: "12px 15px", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", resize: "vertical", lineHeight: "1.6" }} />
                    <div>
                      <div style={{ fontSize: "11px", color: "#3D4250", marginBottom: "8px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase" }}>Tracks</div>
                      <div style={{ display: "flex", gap: "7px" }}>
                        {[8, 10, 12, 14, 16].map(n => (
                          <button key={n} className="pressable" onClick={() => setNewProject(p => ({ ...p, tracks: n }))} style={{ background: newProject.tracks === n ? "rgba(245,158,11,0.15)" : "rgba(255,255,255,0.03)", border: `1px solid ${newProject.tracks === n ? "rgba(245,158,11,0.45)" : "rgba(255,255,255,0.06)"}`, color: newProject.tracks === n ? "#F59E0B" : "#454A58", borderRadius: "9px", padding: "7px 14px", cursor: "pointer", fontSize: "13px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif" }}>{n}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "#3D4250", marginBottom: "8px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase" }}>Color</div>
                      <div style={{ display: "flex", gap: "9px" }}>
                        {["#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4", "#10B981", "#EC4899"].map(c => (
                          <div key={c} className="pressable" onClick={() => setNewProject(p => ({ ...p, color: c }))} style={{ width: "30px", height: "30px", borderRadius: "9px", background: c, cursor: "pointer", border: `2px solid ${newProject.color === c ? "#fff" : "transparent"}`, transition: "all 0.15s", flexShrink: 0, boxShadow: newProject.color === c ? `0 0 12px ${c}80` : "none" }} />
                        ))}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
                      <button className="pressable" onClick={addProject} style={{ flex: 1, background: "linear-gradient(135deg,#F59E0B,#F97316)", border: "none", borderRadius: "11px", padding: "13px", color: "#fff", fontSize: "14px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif", cursor: "pointer", boxShadow: "0 4px 16px rgba(245,158,11,0.25)" }}>Create</button>
                      <button className="pressable" onClick={() => setNewProjectModal(false)} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "#555C6E", borderRadius: "11px", padding: "13px 20px", cursor: "pointer", fontSize: "14px", fontFamily: "'DM Sans', sans-serif" }}>Cancel</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── VAULT TAB ── */}
        {activeTab === "vault" && (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            <div style={{ marginBottom: "20px" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: isMobile ? "20px" : "24px", color: "#F0EBE3", marginBottom: "3px" }}>The Vault</h2>
              <p style={{ fontSize: "13px", color: "#3D4250" }}>{vault.length} {vault.length === 1 ? "piece" : "pieces"} saved</p>
            </div>
            {vault.length === 0 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "300px", gap: "12px" }}>
                <div style={{ width: "60px", height: "60px", borderRadius: "18px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", opacity: 0.3 }}>⬡</div>
                <div style={{ fontSize: "14px", fontWeight: "600", color: "#2A2E3A" }}>Vault is empty.</div>
                <div style={{ fontSize: "12px", color: "#1E222C" }}>Write something in Studio and save it here.</div>
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {vault.map(item => (
                <div key={item.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.055)", borderRadius: "16px", padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                    <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
                      <Tag color="#F59E0B">{item.mode}</Tag>
                      <Tag color="#8B5CF6">{item.mood}</Tag>
                      {item.styles.map(s => <Tag key={s} color={STYLES[s]?.color || "#777"}>{s}</Tag>)}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "11px", color: "#2E3340" }}>{item.date}</span>
                      <button className="pressable" onClick={() => setVault(v => v.filter(i => i.id !== item.id))} style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.18)", color: "#EF4444", borderRadius: "7px", padding: "4px 12px", cursor: "pointer", fontSize: "11px", fontWeight: "700", fontFamily: "'DM Sans', sans-serif" }}>Remove</button>
                    </div>
                  </div>
                  {item.productionStyle && (
                    <div style={{ fontSize: "12px", color: "#06B6D4", marginBottom: "6px" }}>
                      <span style={{ fontWeight: "700" }}>🎛 Beat: </span>{item.productionStyle}
                    </div>
                  )}
                  {item.topic && <div style={{ fontSize: "12px", color: "#3D4250", marginBottom: "5px" }}><span style={{ fontWeight: "700", color: "#2E3340" }}>Topic: </span>{item.topic}</div>}
                  {item.note && <div style={{ fontSize: "12px", color: "#F59E0B", marginBottom: "12px" }}><span style={{ fontWeight: "700" }}>Note: </span>{item.note}</div>}
                  <ZekeMessageRenderer content={item.content} />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
