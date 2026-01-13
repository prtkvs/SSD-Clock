import Image from "next/image";
import ClockBox from "./components/ClockBox";
import "./style.css"
import DigitalSegment from "./components/DigitalSegment";
export default function Home() {
  return <>
  <h1 className="heading">Seven Segment Clock</h1>
  <ClockBox/>
  <DigitalSegment/>
  </>
}
