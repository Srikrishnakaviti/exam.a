import React from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collection from '../components/Collection'
import Footer from '../components/Footer'
import {Gents,Ladies} from '../components/data'
import { useState } from 'react'
import WomanCollection from '../components/WomanCollection'


const MainPage = () => {
  
  const[gentsFashion,setGentsFashion]=useState(Gents)
  const[ladiesFashion,setLadiesFashion]=useState(Ladies)
  console.log(Ladies)
  return (
    
    <div>
        <Header/>
        <Banner/>
  <Collection collectionData={gentsFashion} />
  <WomanCollection ladiesFashion={ladiesFashion}/>
        <Footer/>
    </div>
  )
}

export default MainPage