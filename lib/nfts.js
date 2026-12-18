const HELIUS_URL = 'https://mainnet.helius-rpc.com/'
const MAX_NFTS = 300
const MAX_DESCRIPTION = 200

const isCompressed = (asset) => asset.compression?.compressed
const isKept = (asset) => !isCompressed(asset) && !asset.burnt

export const isAddress = (value) => {
  return typeof value === 'string' && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)
}

export const trimNft = (asset) => {
  const { name, symbol, description, attributes } = asset.content?.metadata ?? {}

  return {
    name,
    symbol,
    description: description?.slice(0, MAX_DESCRIPTION),
    attributes
  }
}

export const fetchNfts = async (wallet) => {
  const url = `${ HELIUS_URL }?api-key=${ encodeURIComponent(process.env.HELIUS_RPC_KEY) }`
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 'nfts',
      method: 'getAssetsByOwner',
      params: {
        ownerAddress: wallet,
        page: 1,
        limit: 1000,
        displayOptions: { showFungible: false }
      }
    })
  })

  if (!res.ok) throw new Error(`Helius answered ${ res.status }`)

  const { result, error } = await res.json()

  if (error) throw new Error(`Helius: ${ error.message }`)

  return result.items
    .filter(isKept)
    .slice(0, MAX_NFTS)
    .map(trimNft)
}
