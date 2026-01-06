import { useEffect, useState } from "react"

const App = () => {
  const [startTime] = useState<number>(10)
  const [current, setCurrent] = useState<number>(startTime)
  const [isStopped, setIsStopped] = useState(false)

  useEffect(()=>{
    if(isStopped) return

    const intervalId = setInterval(() => {
        setCurrent(prev => (prev > 0) ? prev - 1 : prev)       
    }, 1000)
    
    return () => {clearInterval(intervalId)}
  }, [isStopped])

  const timeConvert = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    seconds = seconds % 60
    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`
  }

  return (
    <>
    <div className="timerWrapper">
      <div 
        className="rotateWrapper"
        style={{
          transform: `rotate(${(current / startTime)*360 * -1}deg)`
        }}
      ><div></div></div>
      <h1>{timeConvert(current)}</h1>
      <button onClick={()=>setIsStopped(prev => !prev)}>
        {isStopped ? "PLAY" : "STOP"}
      </button>
    </div>
    <div className="loadingStripe">
      <div style={{width: `${(startTime - current) / (startTime / 100)}%`}}>
      </div>
    </div>
    </>
  )
}

export default App