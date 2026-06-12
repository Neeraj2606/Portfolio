import { useEffect, useState } from 'react'

export function useTypewriter(words: string[]) {
  const [text, setText] = useState('')

  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let timer: ReturnType<typeof setTimeout>

    function tick() {
      const word = words[wordIndex]
      setText(word.slice(0, charIndex))

      let delay = deleting ? 45 : 90
      if (!deleting && charIndex === word.length) {
        delay = 1800
        deleting = true
      } else if (deleting && charIndex === 0) {
        deleting = false
        wordIndex = (wordIndex + 1) % words.length
        delay = 350
      } else {
        charIndex += deleting ? -1 : 1
      }
      timer = setTimeout(tick, delay)
    }
    tick()
    return () => clearTimeout(timer)
  }, [words])

  return text
}
