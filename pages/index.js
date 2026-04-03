import Head from 'next/head'
import HeroSection from '../components/HeroSection'

export default function Home() {
  return (
    <>
      <Head>
        <title>ItzFizz — Next-Gen Logistics</title>
        <meta name="description" content="Scroll-driven hero animation — ItzFizz logistics platform" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='6' fill='%23c8ff00'/><text x='50%25' y='55%25' text-anchor='middle' dominant-baseline='middle' font-family='sans-serif' font-weight='700' font-size='14' fill='black'>IF</text></svg>" />
      </Head>
      <HeroSection />
    </>
  )
}
