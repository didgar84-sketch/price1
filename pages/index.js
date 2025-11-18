import Link from 'next/link'
import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(r => r.json())

export default function Home() {
  const { data } = useSWR('/api/products', fetcher, { refreshInterval: 0 })
  return (
    <div className="container">
      <header className="header">
        <h1>PricePulse — MVP</h1>
        <div style={{marginLeft:'auto'}}>نسخهٔ MVP</div>
      </header>

      <section className="card">
        <h2>محصولات پیشنهادی</h2>
        <div className="product-grid" style={{marginTop:12}}>
          {data?.map(p => (
            <Link key={p.id} href={'/product/' + p.id} className="card link">
              <div>
                <img src={p.image} alt={p.title} style={{width:'100%', height:160, objectFit:'cover', borderRadius:6}}/>
                <h3>{p.title}</h3>
                <p>برند: {p.brand}</p>
                <p>آخرین قیمت: {p.prices[p.prices.length-1].price.toLocaleString('fa-IR')} تومان</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
