import { useRef } from "react"
import Header from './Components/Header'
import Hero from './Components/Hero'
import Overview from './Components/Overview'
import Philosophy from './Components/Philosophy'
import DailyFlow from './Components/DailyFlow'
import TransformationArc from './Components/TransformationArc'
import Pricing from './Components/Pricing'
import CTA from './Components/CTA'
import Footer from './Components/Footer'
import Gallery from "./Components/Gallery"
import AboutEnquiry from "./Components/AboutEnquiry"

const App = () => {
  const homeRef = useRef(null)
  const programRef = useRef(null)
  const scheduleRef = useRef(null)
  const pricingRef = useRef(null)
  const enrollRef = useRef(null)

    const scrollTo = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
  return (
    <div>
      <Header 
             onHome={()=> scrollTo(homeRef)}
             onProgram={() => scrollTo(programRef)}
             onSchedule={() => scrollTo(scheduleRef)}
             onPricing={() => scrollTo(pricingRef)}
             onEnroll={() => scrollTo(enrollRef)}
      />
         <div ref={homeRef}><Hero/></div>
       <AboutEnquiry/>
       <div ref={programRef}> <Overview/></div>
       <Gallery/>
        <Philosophy />
        <div ref={scheduleRef}><DailyFlow/></div>
       <TransformationArc/>
       <div ref={pricingRef}> <Pricing/></div>
        <div ref={enrollRef}> <CTA/></div>
      
        <Footer 
             onHome={()=> scrollTo(homeRef)}
             onProgram={() => scrollTo(programRef)}
             onSchedule={() => scrollTo(scheduleRef)}
             onPricing={() => scrollTo(pricingRef)}
             onEnroll={() => scrollTo(enrollRef)}
        />
    </div>
  )
}

export default App
