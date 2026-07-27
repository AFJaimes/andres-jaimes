import 'styles/pageStyle.scss'
import { ThemeProvider } from 'contexts/ThemeContext'
import { LanguageProvider } from 'contexts/LanguageContext'

function MyApp({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <Component {...pageProps} />
      </ThemeProvider>
    </LanguageProvider>
  )
}

export default MyApp
