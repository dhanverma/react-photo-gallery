import React from 'react'

const Navbar = ({setSearch , search}) => {
  return (
    <div>
      <div className="flex items-center justify-between p-5 bg-[#beb177]">
        <div className='text-2xl font-bold'>Photu Gallery</div>
        <input 
        onChange={(e)=>setSearch(e.target.value)}
        placeholder='Search' 
        value={search}
        type="search" 
        name="search" 
        id="search" 
        className='border rounded-lg px-2'
        />
      </div>
    </div>
  )
}

export default Navbar
