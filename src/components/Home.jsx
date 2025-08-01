import homeImg from '../assets/homeimg.png';
import './Home.css'

const HomePage = () => {
    return(
        <>
            <h1>Welcome to the Crewmate Creator!</h1>
            <p>Here is where you can create your own set of crewmates before sending them off into space!</p>
            <img src={homeImg} alt="pic didn't load" className='homeImage'/>
        </>
    )
}

export default HomePage