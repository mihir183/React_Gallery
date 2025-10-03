import React from "react";

function CardUI({title,desc,profile}){
    return(
        <>
            <div className="col col-md-4 col-lg-3">
                <div className="card shadow">
                    <img src={profile} alt="" width="100%" height={300} />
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