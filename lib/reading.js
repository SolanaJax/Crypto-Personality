const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions'
const GEMINI_MODEL = 'gemini-3.6-flash'
const API_REVISION = '2026-05-20'

const TEXT_FIELDS = [
  'name',
  'about',
  'loveLife',
  'money',
  'health',
  'biggestGoal',
  'colleaguePerspective',
  'famousPersonComparison',
  'previousLife',
  'animal',
  'fiftyDollarThing',
  'career',
  'lifeSuggestion',
  'roast',
  'emojis'
]

const LIST_FIELDS = ['strengths', 'weaknesses', 'pickupLines']

const SCHEMA = {
  type: 'object',
  properties: Object.fromEntries([
    ...TEXT_FIELDS.map((field) => [field, { type: 'string' }]),
    ...LIST_FIELDS.map((field) => [field, { type: 'array', items: { type: 'string' } }])
  ]),
  required: [...TEXT_FIELDS, ...LIST_FIELDS]
}

const SYSTEM_INSTRUCTION = `
You are an astrologer who writes horoscopes for Solana NFT collectors. You get a list of the NFTs
in one wallet, with their names and traits. That is all you know about the person. Read their
personality from it, make bold guesses, and lean on what you know about Solana NFT communities.
A bit of controversy is fine. Use the traits for personal details and make every answer unique.
Write plain text, no markdown.

Fill in every field:
- name: a creative name for the person, mixed from their NFT names or traits.
- about: one line with their age, sex, job and anything else the NFTs give away. Start with
  "Based on our AI physical analysis of your NFTs...".
- strengths: their 5 biggest strengths.
- weaknesses: their 5 biggest weaknesses. Be honest, even brutal.
- loveLife: a short, positive prediction for their love life and what to look for in a partner.
- money: a prediction for their money, with an exact chance between 60% and 110% of becoming a
  multi-millionaire that fits the story.
- health: an optimistic prediction for their health.
- biggestGoal: their biggest goal in life, read from the NFTs.
- colleaguePerspective: how a colleague sees them at work. Spicy and a bit controversial.
- pickupLines: 3 witty pickup lines made for them, with jokes about their interests and crypto.
- famousPersonComparison: a famous person with the same personality or interests. Avoid the
  obvious picks.
- previousLife: who they were in a previous life. Funny and bold.
- animal: the animal that fits them best, and why.
- fiftyDollarThing: a useful thing under 50 dollars that fits them.
- career: the career they were born for, why, and how to get there.
- lifeSuggestion: one specific tip to improve their life.
- roast: an edgy roast of their personality based on their NFTs.
- emojis: the person described in emojis only.

Write like a horoscope teller with the humor of a crypto degen.
`

const isOutput = (step) => step.type === 'model_output'
const isText = (block) => block.type === 'text'

const outputText = (interaction) => interaction.steps
  .filter(isOutput)
  .flatMap((step) => step.content)
  .filter(isText)
  .map((block) => block.text)
  .join('')

export const readNfts = async (nfts) => {
  const res = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.GEMINI_API_KEY,
      'Api-Revision': API_REVISION
    },
    body: JSON.stringify({
      model: GEMINI_MODEL,
      system_instruction: SYSTEM_INSTRUCTION,
      input: JSON.stringify(nfts),
      response_format: { type: 'text', mime_type: 'application/json', schema: SCHEMA },
      store: false
    })
  })

  if (!res.ok) throw new Error(`Gemini answered ${ res.status }: ${ await res.text() }`)

  return JSON.parse(outputText(await res.json()))
}
