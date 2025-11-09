import './App.css'
import Lottie from 'lottie-react'
import movieAnimation from "./movie.json"
function App() {

  return (
    <> {/*This thing is called fragment, it is used as placeholder for parent element*/}
    <div><LottieAnimation/></div>
    </>
  )
}

function LottieAnimation(){
  return(
    <div style={{width: 500, height: 500}}>
      <Lottie animationData={movieAnimation} loop autoplay/>
    </div>
  )
}
export default App
