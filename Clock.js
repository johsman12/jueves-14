import React, {useState, useEffect} from 'react';
import 'Clock.css'
import { clear } from 'react-native/types_generated/Libraries/LogBox/Data/LogBoxData';

function Clock(){
    const [time, sertime] = useState(new Date());

    useEffect(()=>{
        const timeId = setInterval(()=>
            setTimeout(new Date()),1000);
            return () => clearInterval(timeId);
    }, []);

    return(
        <div className= "clock-container">
            <h2>{time,toLocaleDatestring()}</h2>
        </div>

    );


}

export default Clock; 