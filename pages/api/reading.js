import { fetchNfts, isAddress } from '@/lib/nfts'
import { readNfts } from '@/lib/reading'

const handler = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })

  const { wallet } = req.body ?? {}

  if (!isAddress(wallet)) return res.status(400).json({ error: 'That is not a Solana address.' })

  try {
    const nfts = await fetchNfts(wallet)

    if (!nfts.length) {
      const error = 'This wallet holds no NFTs to read. '
        + 'Compressed NFTs are skipped, as most are spam.'

      return res.status(404).json({ error })
    }

    const reading = await readNfts(nfts)

    return res.status(200).json({ reading })
  } catch (error) {
    console.error(error)

    return res.status(502).json({ error: 'The oracle could not read this wallet. Try again.' })
  }
}

export default handler
