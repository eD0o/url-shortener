import { useState, useRef } from "react";

function UrlShortener() {

  const urlByCode = useRef(new Map<string, string>())
  const codeByUrl = useRef(new Map<string, string>())
  const shortUrlRef = useRef<HTMLParagraphElement>(null)

  const [originalUrl, setOriginalUrl] = useState("")
  const [shortCode, setShortCode] = useState("")
  const [isCopied, setIsCopied] = useState(false)

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if(!originalUrl) return

    const existingCode = codeByUrl.current.get(originalUrl)

    if (existingCode === undefined) {
      const newCode = crypto.randomUUID().split("-")[0]
      setShortCode(newCode)
      urlByCode.current.set(newCode, originalUrl)
      codeByUrl.current.set(originalUrl, newCode)
    }

    else setShortCode(existingCode)
  }

  async function handleCopy() {
    const url = shortUrlRef.current?.textContent
    if (url) {
      try {
        await navigator.clipboard.writeText(url)
        setIsCopied(true)
      }
      catch {
        console.log("Error: content not copied.")
      }
    }
  }

  return <>
    <form onSubmit={handleSubmit}>
      <label htmlFor="url">URL: </label>
      <input id="url" required name="url" type="url" placeholder="www.example.com" onChange={(event) => {
        setOriginalUrl(event.currentTarget.value);
        setShortCode("")
        setIsCopied(false)
      }}
      />
      <button type="submit">Short</button>
    </form >
    {shortCode &&
      <>
        <p ref={shortUrlRef}>{`${window.location.origin}/${shortCode}`}</p>
        <button onClick={handleCopy}>{isCopied ? "Copied" : "Copy"}</button>
      </>
    }

  </>
}

export default UrlShortener;