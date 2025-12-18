import {useState} from 'react'
import Home from './pages/Home/Home'

export default function App() {
  const [lang, setLang] = useState<'en' | 'ar'>('en')

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Home lang={lang} setLang={setLang} />
    </div>
  )
}
