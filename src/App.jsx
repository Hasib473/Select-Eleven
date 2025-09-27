
import './App.css'
import navImg from "/assets/logo.png";
import AvailablePlayers from "./components/AvailabalesPlayer/AvailablePlayers"
import SelectedPlayer from "./components/SelectedPlayers/SelectedPlayer"

function App() {


  return (
    <>
    <div className="shadow-sm ">
      <div className="navbar bg-base-100 max-w-10/12 mx-auto">
        <div className="flex-1">
          <img className='w-[60px] h-[60px]' src={navImg} alt="" />
        </div>
        <div className="flex-none">
          <button className="text-white bg-green-500 p-2  rounded-sm
          ">
          <span className='text-xl font-regular'>600000 </span>
          <span className='text-xl font-semibold'>Coin💰</span>
          </button>
          
        </div>
      </div>

      </div>

      <AvailablePlayers></AvailablePlayers>


      <SelectedPlayer></SelectedPlayer>
    </>
  )
}

export default App
