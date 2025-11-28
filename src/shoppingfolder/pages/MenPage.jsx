import React from 'react'
import Header from '../components/Header'
import Collection from '../components/Collection'
import { Gents } from '../components/data'

const MenPage = () => {
  return (
    <div>
      <Header />
      <Collection collectionData={Gents} />
    </div>
  )
}

export default MenPage
