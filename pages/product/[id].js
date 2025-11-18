import { useRouter } from 'next/router'
import useSWR from 'swr'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)
const fetcher = (url) => fetch(url).then(r => r.json())

export default function Product() {
  const router = useRouter()
  const { id } = router.query
  const { data } = useSWR(id ? '/api/products/' + id : null, fetcher)
  if (!data) return <div className="container">در حال بارگذاری...</div>

  const labels = data.prices.map(p => p.date)
  const values = data.prices.map(p => p.price / 1000000) // show in million toman for readability
  const chartData = {
    labels,
    datasets: [
      {
        label: 'قیمت (میلیون تومان)',
        data: values,
        fill: false,
        tension: 0.2,
      }
    ]
  }
  return (
    <div className="container">
      <header className="header">
        <h1>{data.title}</h1>
        <a href="/" style={{marginLeft:'auto'}} className="link">بازگشت</a>
      </header>

      <section style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:16}}>
        <div className="card">
          <img src={data.image} alt={data.title} style={{width:'100%', height:360, objectFit:'cover', borderRadius:6}}/>
          <h3 style={{marginTop:12}}>تحلیل قیمت</h3>
          <p>کد محصول: {data.sku}</p>
          <div style={{height:300}}>
            <Line data={chartData} />
          </div>
        </div>

        <aside className="card">
          <h4>آخرین قیمت</h4>
          <p style={{fontSize:18, fontWeight:700}}>{(data.prices[data.prices.length-1].price).toLocaleString('fa-IR')} تومان</p>
          <h4 style={{marginTop:12}}>توصیهٔ ساده</h4>
          <p>این نسخهٔ MVP یک توصیهٔ ساده تولید می‌کند: اگر قیمت اخیر کمتر از میانگین ۳ ماه اخیر باشد، پیشنهاد خرید می‌دهد.</p>
          <div style={{marginTop:10, padding:10, background:'#f8fafc', borderRadius:6}}>
            <strong>تصمیم:</strong> { (() => {
              const avg = data.prices.reduce((s,p)=>s+p.price,0)/data.prices.length
              return (data.prices[data.prices.length-1].price <= avg) ? 'Buy Now — پیشنهاد خرید' : 'Wait — بهتر است منتظر بمانید'
            })() }
          </div>
        </aside>
      </section>
    </div>
  )
}
