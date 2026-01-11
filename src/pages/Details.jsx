import React from 'react'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
const Details = () => {
    const location = useLocation()
    const mov = location.state
    const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-linear-to-tr from-[#1e102a] to-[#400177] w-[100] relative flex max-[1280px]:flex-col overflow-hidden">
      <div className=' h-screen  w-[30vw] border-r-1 border-white flex justify-center p-[50px] max-[1280px]:border-none max-[1280px]:w-screen max-[1280px]:h-[650px] overflow-auto'>
        <div className='w-[300px]  h-[450px]'>
        <img src={mov.Poster} alt="gxcgxcg" className='border-white border-3'/>
        <div className='text-white mt-[10px] text-[30px]  text-center' >
            {mov.Title}
        </div>
        <div className='text-white mt-[10px] text-[30px]  text-center' >
            {mov.Year}
        </div>
        </div>
      </div>
      <div className=' h-screen w-[70vw] p-[100px] text-white text-[20px] flex flex-col gap-[15px] whitespace-pre-wrap overflow-auto max-[1280px]:border-none max-[1280px]:w-screen max-[1280px]:gap-[20px] max-[1280px]:p-[20px] max-[1280px]:text-[15px]' >
<div><span className='text-[#f9e509]'>Name:   </span>{mov.Title}</div>
<div><span className='text-[#f9e509]'>Director:   </span>   {mov.Director}</div>
<div><span className='text-[#f9e509]'>Actors:   </span>   {mov.Actors}
</div>
<div><span className='text-[#f9e509]'>Genre:   </span>   {mov.Genre}</div>
<div><span className='text-[#f9e509]'>Language:   </span>   {mov.Language}</div>
<div><span className='text-[#f9e509]'>Released:   </span>  {mov.Released}</div>
<div><span className='text-[#f9e509]'>Runtime:   </span>  {mov.Runtime}</div>
<div><span className='text-[#f9e509]'>Plot:  </span>
    <div className=' pl-[30px] text-[17px]'>
{mov.Plot}
    </div>
</div>
<div><span className='text-[#f9e509]'>Box-Office:   </span>  {mov.BoxOffice}</div>
<div><span className='text-[#f9e509]'>Rated:   </span>  {mov.Rated}</div>
<div className='max-[1280px]:flex max-[1280px]:justify-center max-[1280px]:w-screen max-[1280px]:flex-col'>

<div className='flex justify-center-safe gap-[20px]'>


<div className=''>
    <a 
  href={`https://www.google.com/search?q=${mov.Title} ${mov.Year} movie`} 
  target="_blank" 
  rel="noreferrer"
  className='text-white rounded-[15px] p-[1px] pl-[10px] pr-[10px] border-2 border-white text-[16px] flex w-[150px] justify-center h-fit hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.5)] mt-[10px] hover:text-black hover:bg-white transition-colors'
>
  Search web <span className="material-symbols-outlined">
search
</span>
</a>
</div>
<div>
    <button className='cursor-pointer text-white rounded-[15px] p-[1px] pl-[10px] pr-[10px] border-2 border-white text-[16px] flex w-[150px] justify-center h-fit hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.5)] mt-[10px] hover:text-black hover:bg-white transition-colors' onClick={()=>{navigate('/')}}><span className="material-symbols-outlined ">
arrow_back
</span>Go Back</button>
</div>
</div>
</div>
      </div>

    </div>
  )
}

export default Details
