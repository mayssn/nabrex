import {useState} from 'react'
import Home from './pages/Home/Home'

export type Lang = 'en' | 'ar'

export default function App() {
  const [lang, setLang] = useState<Lang>('en')

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Home lang={lang} setLang={setLang} />
    </div>
  )
}
