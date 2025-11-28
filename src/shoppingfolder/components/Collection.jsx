import React from 'react'

const Collection = (props) => {
  const data = props.collectionData || {}
  const {title = 'Collection',image1,image2,image3,image4,image5,image6,price1,price2,price3,price4,price5,price6} = data

  return (
    <div className='collectionSection'>
      <h2>{title}</h2>
      
      <div className='menImages'>
        <div className='productItem'>
          <img src={image1} alt="" />
          <h6>{price1}</h6>
        </div>
        <div className='productItem'>
          <img src={image2} alt="" />
          <h6>{price2}</h6>
        </div>
        <div className='productItem'>
          <img src={image3} alt="" />
          <h6>{price3}</h6>
        </div>
        <div className='productItem'>
          <img src={image4} alt="" />
          <h6>{price4}</h6>
        </div>
        <div className='productItem'>
          <img src={image5} alt="" />
          <h6>{price5}</h6>
        </div>
        <div className='productItem'>
          <img src={image6} alt="" />
          <h6>{price6}</h6>
        </div>
      </div>
    </div>
  )
}

export default Collection