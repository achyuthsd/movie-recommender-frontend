import React, { useState ,useEffect} from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom'
const Homepage = () => {
// 
const handleNotify = () => {
    toast.info("Prompt cannot be empty!", {
      position: "top-center",
      autoClose: 2500,
      style: { color: "white" }
    });
  };

const [qu, setqu] = useState('')
const [m1, setm1] = useState('')
const [m2, setm2] = useState('')
const [m3, setm3] = useState('')
const [m4, setm4] = useState('')
const [m5, setm5] = useState('')
const [isVisible, setisVisible] = useState(false)
const [loading, setloading] = useState(false)
const API_KEY = '82d414f4'
let response;
let movieDetails
const navigate = useNavigate()

 
const sendreq = async ()=>{
  
if(qu == ''){
  handleNotify()
}
else{
    try {
    setloading(true)
 response = await axios.post('http://127.0.0.1:5000/recommend', {
      query: qu
    });
    
    const recommendedMovies = response.data; 
 
    const detailPromises = recommendedMovies.slice(0, 5).map(movie => 
      axios.get(`https://www.omdbapi.com/?t=${movie.title}&apikey=${API_KEY}`)
    );

    const detailResponses = await Promise.all(detailPromises);
     movieDetails = detailResponses.map(res => res.data);

    setm1(movieDetails[0]);
    setm2(movieDetails[1]);
    setm3(movieDetails[2]);
    setm4(movieDetails[3]);
    setm5(movieDetails[4]);

    console.log("Full Movie Details:", movieDetails);
    setqu('');
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
  finally{
    setloading(false)
    setisVisible(true)
  }
}

}
  return (
    <div className="min-h-screen bg-linear-to-tr from-[#1e102a] to-[#400177] w-[100] pt-[100px] relative pb-[300px]">
      <div className=' flex justify-center items-center flex-col '>
        <div className=' text-[60px] font-lexend animate-pulse bg-gradient-to-r from-[#e160e6] via-[#d012d7] to-[#f128ff] bg-clip-text text-transparent font-bold    drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] shadow-[#000000]'>
          Films<span className=''>Zo</span>
        </div>
        <div className='text-[#c5c4c4] text-[20px]'>
          Smart Movie Recommender
        </div>
        <div className='text-[#c5c4c4] mt-[20px] max-[431px]:text-center'>
          Discover movies you'll love, tailored to your taste
        </div>
        <div className='mt-[10px] text-[#c5c4c4] flex flex-row max-[431px]:flex-col max-[431px]:justify-center'>
          <div className='text-center'>1000+ Movies &nbsp;&nbsp;</div><span className='text-orange-400 max-[431px]:hidden'>|</span>&nbsp;&nbsp; <div className='text-center'>100+ Genres&nbsp; &nbsp;</div><span className='text-orange-400 max-[431px]:hidden'>|</span>&nbsp;&nbsp; <div>1000+ Smart Picks</div>
        </div>
      </div>
      <div className=' h-[100px] flex justify-center items-center flex-col'>
          <div>
            <input value={qu} type="text" className='w-[60vw] mt-[30px] h-[35px] bg-transparent border-1 border-white p-[10px] rounded-[15px] text-white max-[578px]:w-[90vw]' onChange={(e)=>{setqu(e.target.value)}} />
          </div>
          <div className='mt-[25px]'>
          <button className='text-white text-[15px] border-white border-1 p-[5px] rounded-[15px] w-[150px] hover:bg-white hover:text-black transition-all cursor-pointer drop-shadow-[0_0_10px_rgba(59,130,246,0.5)] shadow-blue-500' onClick={sendreq}>Find movies</button>
          </div>
      </div>

      <div className='min-h-[50px]  mt-[40px] flex justify-center'>

{loading ? <div className='loader'></div>:(
  <div className={isVisible ? "block" : "hidden"}>
          <div className='p-[20px] text-white text-[25px] pl-[100px] mb-[50px] max-[651px]:pl-[25px]'>Recommended For You:</div>
<div className=' min-h-[200px] '>
<div className=' w-[100vw] flex border-b 2 border-white hover:bg-[#220365] cursor-pointer transition max-[603px]:flex-col' onClick={()=>{navigate('/moviedetails',{state: m1})}}>
  <div className=' flex-1 min-h-[200px] flex justify-center items-center text-[25px] p-[20px] '>
     <img src={m1.Poster} alt="img not available" className='h-[300px]' />
  </div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white max-[603px]:text-[25px]'>{m1.Title}</div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white max-[603px]:text-[25px]'>{m1.Year}</div>
  </div>  
<div className=' w-[100vw] flex border-b 2 border-white hover:bg-[#220365] cursor-pointer transition max-[603px]:flex-col' onClick={()=>{navigate('/moviedetails',{state: m2})}}>
  <div className=' flex-1 min-h-[200px] flex justify-center items-center text-[25px] p-[20px]'>
     <img src={m2.Poster} alt="img not available" className='h-[300px]' />
  </div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m2.Title}</div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m2.Year}</div>
  </div>  
<div className=' w-[100vw] flex border-b 2 border-white hover:bg-[#220365] cursor-pointer transition max-[603px]:flex-col' onClick={()=>{navigate('/moviedetails',{state: m3})}}>
  <div className=' flex-1 min-h-[200px] flex justify-center items-center text-[25px] p-[20px]'>
     <img src={m3.Poster} alt="img not available" className='h-[300px]' />
  </div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m3.Title}</div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m3.Year}</div>
  </div>  
<div className=' w-[100vw] flex border-b 2 border-white hover:bg-[#220365] cursor-pointer transition max-[603px]:flex-col' onClick={()=>{navigate('/moviedetails',{state: m4})}}>
  <div className=' flex-1 min-h-[200px] flex justify-center items-center text-[25px] p-[20px]'>
     <img src={m4.Poster} alt="img not available" className='h-[300px] text-white' />
  </div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m4.Title}</div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m4.Year}</div>
  </div>  
<div className=' w-[100vw] flex border-b 2 border-white hover:bg-[#220365] cursor-pointer transition max-[603px]:flex-col' onClick={()=>{navigate('/moviedetails',{state: m5})}}>
  <div className=' flex-1 min-h-[200px] flex justify-center items-center text-[25px] p-[20px]'>
     <img src={m5.Poster} alt="img not available" className='h-[300px] text-white' />
  </div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m5.Title}</div>
  <div className=' flex-1 min-h-[100px] flex justify-center items-center text-[20px] p-[20px] text-white text-white max-[603px]:text-[25px]'>{m5.Year}</div>
  </div>  



  </div>
    </div>)}
      </div>
      <div className='h-[150px] text-white text-[13px] p-[20px] absolute bottom-0 left-0 w-full text-center'>
        Copyright &copy; 2026 | Designed by Achyuth
      </div>
      <ToastContainer />
    </div>
  )
}

export default Homepage
