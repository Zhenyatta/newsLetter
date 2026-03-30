import { useState } from "react"
import './App.css'
import Main from "./components/Main"
import SubscribeModal from "./components/SubscribeModal"

function App() {
  const [modalOpen,setModalOpen]= useState(true)

  return (
    <>
      {modalOpen ? <SubscribeModal setModalOpen={setModalOpen} /> : <Main />}
    </>
  )
}

export default App
