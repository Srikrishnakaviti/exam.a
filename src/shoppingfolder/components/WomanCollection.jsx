import React from 'react'

const WomanCollection = (props) => {
  const data = props.ladiesFashion || {}
  const {title = 'Ladies Collection', image1, image2, image3, image4, image5, image6} = data
  return (
    <div className='collectionSection'>
      <div className='bannerBox'>
        <img src="/assets/LadiesBanner.gif" alt="Ladies banner" />
      </div>

      <h2>{title}</h2>
      <div className='menImages'>
        <div className='productItem'><img src={image1} alt="" /></div>
        <div className='productItem'><img src={image2} alt="" /></div>
        <div className='productItem'><img src={image3} alt="" /></div>
        <div className='productItem'><img src={image4} alt="" /></div>
        <div className='productItem'><img src={image5} alt="" /></div>
        <div className='productItem'><img src={image6} alt="" /></div>
      </div>
    </div>
  )
}

export default WomanCollection