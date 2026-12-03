import React from 'react'

const Card = ({image, imagesrc, title}) => {
  return (
    <div>
        <section className="card" style={{ maxWidth: '320px' }}>
 {image? <img src={imagesrc} className="card-img-top" alt="..."/>:null }
  
  <div className="card-body">
    <h4 className="card-title">{title}</h4>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    
  </div>
</section>
    </div>
  )
}

export default Card