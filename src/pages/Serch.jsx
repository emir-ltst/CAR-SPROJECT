import React from 'react'

const Serch = ({search, setSearch}) => {
  return (
    <div className="search-wrap">
    <input
      type="text"
      placeholder="Search car..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    </div>
  )
}

export default Serch