import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Card from '@/components/Card'
import Icon from '@/components/Icon'
import { CARDS } from '@/lib/cards'

const READING_TEXT = 'Reading the stars in your wallet. This can take up to a minute.'

export default function Home() {
  const router = useRouter()
  const [wallet, setWallet] = useState('')
  const [reading, setReading] = useState(null)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const read = async (address) => {
    setLoading(true)
    setReading(null)
    setStatus(READING_TEXT)

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet: address })
      })

      const body = await res.json()

      if (!res.ok) throw new Error(body.error)

      setReading(body.reading)
      setStatus('')
      router.replace({ query: { wallet: address } }, undefined, { shallow: true })
    } catch (error) {
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!router.isReady) return

    const shared = router.query.wallet

    if (typeof shared !== 'string') return

    setWallet(shared)
    read(shared)
  }, [router.isReady])

  const onSubmit = (event) => {
    event.preventDefault()
    read(wallet.trim())
  }

  const share = async () => {
    await navigator.clipboard.writeText(location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <>
      <Head>
        <title>Crypto Personality</title>
        <meta name='description' content='A horoscope and roast read from your Solana NFTs.' />
      </Head>

      <main className='mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-6 py-12'>
        <header className='text-center'>
          <h1 className='text-4xl font-extrabold text-accent'>Crypto Personality</h1>
          <p className='mt-3 text-muted'>
            Paste a Solana wallet and get a horoscope and a roast read from its NFTs.
          </p>
        </header>

        <form onSubmit={onSubmit} className='flex flex-col gap-3 md:flex-row md:justify-center'>
          <input
            value={wallet}
            onChange={(event) => setWallet(event.target.value)}
            placeholder='Wallet address'
            aria-label='Wallet address'
            autoComplete='off'
            spellCheck='false'
            className='w-full rounded-full border-2 border-line bg-transparent px-5 py-3
              md:w-[420px]'
          />
          <button
            disabled={loading}
            className='rounded-full border-2 border-accent px-8 py-3 font-bold text-accent
              hover:bg-accent hover:text-bg disabled:opacity-50'
          >
            Read
          </button>
        </form>

        {status && <p className='text-center text-muted' role='status'>{status}</p>}

        {reading && (
          <article className='flex flex-col gap-6'>
            <div className='text-center'>
              <h2 className='text-3xl font-bold text-accent'>{reading.name}</h2>
              <p className='mx-auto mt-3 max-w-2xl'>{reading.about}</p>
              <p className='mt-3 text-2xl'>{reading.emojis}</p>
              <button
                type='button'
                onClick={share}
                className='mt-4 inline-flex items-center gap-2 text-accent hover:underline'
              >
                <Icon name='share' />
                {copied ? 'Link copied' : 'Copy link'}
              </button>
            </div>

            <div className='grid gap-6 md:grid-cols-2'>
              {CARDS.map(({ key, title, icon }) => (
                <Card key={key} title={title} icon={icon} value={reading[key]} />
              ))}
            </div>
          </article>
        )}

        <footer className='mt-auto text-center text-muted'>
          Made by{' '}
          <a href='https://x.com/SolanaJax' target='_blank' rel='noopener' className='underline'>
            Solana Jax
          </a>
        </footer>
      </main>
    </>
  )
}
