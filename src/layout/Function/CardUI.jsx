import React from "react";

function CardUI({title,desc,profile}){
    return(
        <>
            <div className="col">
                <div className="card">
                    <img src={profile} alt="" />
                    <div className="card-body">
                        <h3>{title}</h3>
                        <p>{desc}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CardUI;