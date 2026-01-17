import { useNavigate } from "react-router-dom"

const Home = () => {

  const navigate = useNavigate();

  return (
    <div className='Home_Page'>
      <h1>Home Page</h1>
      <button onClick={() => { navigate('/Products') }}>Visit Products</button>
    </div>
  )
}

export default Home
