import axios from "axios"
import { useState } from "react"

function App() {

  const [url, setUrl] = useState("")
  const [shortenUrl, setShortenUrl] = useState()
  const [loading, setLoading] = useState(false)

  const onSubmitFunc = (e) => {
    e.preventDefault();

    if(url == "") return alert("Lütfen bir URL girin!")

    setLoading(true)

    axios.post("http://localhost:3000/shorten", {longUrl: url})
    .then((res)=>{
      setLoading(false)

      if(res.status == 400) return alert(res.data)
      else setShortenUrl(res.data)
    })
    .catch((error) => {
      setLoading(false)

      alert("Bağlanırken bir hata yaşandı...")
    })
  }

  const copyUrl = () => {
    navigator.clipboard.writeText(shortenUrl.trim().split(" ").at(-1))
    alert("Kopyalandı!")
  }

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center space-y-4 bg-blue-900">
      <h1 className="text-red-400 drop-shadow-red-400 drop-shadow-sm font-bold text-6xl">URL Kısaltma Aracı</h1>
      <form onSubmit={onSubmitFunc} className="w-full flex flex-col space-y-4 items-center justify-center">
        <input disabled={loading} onChange={(i)=>setUrl(i.target.value)} value={url} type="text" className="w-3/4 border-0 rounded-lg bg-gray-100 drop-shadow-lg px-4 py-2 text-lg text-black" placeholder="URL..." />
        <button disabled={loading} type="submit" className="px-4 py-2 rounded-lg bg-green-500 text-white font-bold hover:cursor-pointer shadow-md shadow-green-300">URL'ni Kısalt!</button>
      </form>
      {shortenUrl && 
      <div className="absolute top-10 w-3/4 bg-green-400 border-2 border-green-400 flex space-x-2 items-center justify-center py-4 rounded-xl text-xl">
        <h1 className="text-white font-bold">{shortenUrl}</h1>
        <button onClick={copyUrl} className="px-4 py-2 rounded-lg bg-red-500 text-white font-bold text-sm hover:cursor-pointer shadow-md shadow-red-300">Kopyala</button>

      </div>}
    </div>
  )
}

export default App
