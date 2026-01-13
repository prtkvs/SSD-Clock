'use client';
import React from 'react';
import {useState, useEffect} from 'react';
import '../style.css'
import SegmentBars from './SegmentBars';

const DigitalSegment = () => {

  const [time,setTime] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(()=>{
        setTime(new Date());
    },1000);
    return () => clearInterval(interval)//cleanup function
  }, []);
  
const hours = String(time.getHours()).padStart(2, "0");
const minutes = String(time.getMinutes()).padStart(2, "0");
const seconds = String(time.getSeconds()).padStart(2, "0");
    
  return (
  <div>
    <div className="hour1">  <SegmentBars value={hours[0]} /> </div>

   <div className="hour2">  <SegmentBars value={hours[1]} /> </div>

 <div className="min1">  <SegmentBars value={minutes[0]} /> </div>
 <div className="min2">  <SegmentBars value={minutes[1]} /> </div>

 <div className="sec1">  <SegmentBars value={seconds[0]} /> </div>
 <div className="sec2">  <SegmentBars value={seconds[1]} /> </div>
  </div>
);
}

export default DigitalSegment