import React from 'react'
import { Bookmark } from 'lucide-react'
const Card = (props) => {
  return (
    <div className="card">
        {/*---------------------------------------------logo ------------------------------------------*/}
        <div className="card__logo">
            <img src={props.logo} alt="logo" />
            <button>Save <Bookmark size={10}/> </button>
        </div>
        {/* ---------------------------------------------title and time-------------------------------- */}
        <div className="card__title">
            <h3>{props.company}<span>{props.time}</span></h3>
            
                <h2>{props.post}</h2>
            <div className="card__skills">
                <p>{props.tag1}</p>
                <p>{props.tag2}</p>
            </div>
        </div>
        {/* ---------------------------------------------salary and location-------------------------------- */}
        <div className="card__tags">
            <div>
                <p>{props.pay}</p>
                <span>{props.location}</span>
            </div>
            <div>
                <button>Apply Now</button>
            </div>
        </div>


    </div>
  )
}

export default Card

