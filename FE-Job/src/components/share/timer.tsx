'use client'
import React, { useEffect, useState } from "react";
export default function Timer() {
    const [time, setTime] = useState<any>();
    useEffect(() => {
        let duration = 2;
        let endTime = new Date();
        endTime.setMinutes(endTime.getMinutes() + duration);
        let min = duration;
        let sec = 0;

        let interval = setInterval(() => {
            sec--;
            if (sec === -1) {
                sec = 59;
                min--;
            }
            let newValue = <><span className="minutes">{formatNumber(min)}</span>
                <span className="divider">:</span>
                <span className="seconds">{formatNumber(sec)}</span></>
            if ((min === 0) && (sec === 0)) {
                clearInterval(interval);
            }
            setTime(newValue);
        }, 1000);
    }, []);
    let formatNumber = (num: any) => {
        return num.toLocaleString("en-US", {
            minimumIntegerDigits: 2,
            useGrouping: false
        });
    }
    return <p className="Timer">{time}</p>;
}