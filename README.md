# Crypto Personality

Paste a Solana wallet and get a horoscope and a roast read from the NFTs it holds: a made-up
name, strengths and weaknesses, love life, money, a famous twin, pickup lines and more.

Results can be shared as a link: `/?wallet=<address>` runs the reading for that wallet.

## Run it

You need Node 20.9 or newer, a [Gemini API key](https://aistudio.google.com/apikey) and a
[Helius API key](https://www.helius.dev/) (the free plan works).

1. Copy `.env.example` to `.env` and fill in both keys.
2. Install and start it:

```sh
npm install
npm run dev
```

3. Open http://localhost:3000.

## How it works

1. `lib/nfts.js` fetches the wallet's NFTs with Helius `getAssetsByOwner`. Compressed and burnt
   NFTs are skipped, since nearly all compressed NFTs are spam airdrops. Each NFT is cut down to
   its name, symbol, description and traits, at most 300 of them, to keep the prompt small.
2. `lib/reading.js` sends that list to Gemini (`gemini-3.6-flash`) with a JSON schema, so the
   answer always has the same fields. Requests are sent with `store: false`.
3. `pages/index.js` shows each field as a card.

## Deploying

The `/api/reading` route spends your Gemini and Helius credits on every reading. If you put it
online, add rate limiting or a spending cap first.

## Credits

Icons are from [Font Awesome Free](https://fontawesome.com/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## License

MIT, see [LICENSE](LICENSE).
