import React from "react";
import data from '../data'
import CardUI from "./CardUI";
const Gallery= ()=>{
    return(
        <>
            <div className="container mt-3">
                <div className="row g-4">
                    {
                        data.map((ele)=>(
                            <CardUI title={ele.title} desc={ele.desc} profile={ele.profile}/>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Gallery