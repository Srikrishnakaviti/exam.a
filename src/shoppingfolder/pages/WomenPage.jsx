import React from 'react'
import Header from '../components/Header'
import WomanCollection from '../components/WomanCollection'
import { Ladies } from '../components/data'

const WomenPage = () => {
  return (
    <div>
      <Header />
      <WomanCollection ladiesFashion={Ladies} />
    </div>
  )
}

export default WomenPage
