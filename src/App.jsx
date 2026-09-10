import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { myRouter } from './router'

const App = () => {
  return (
    <div>
      <RouterProvider router={myRouter}/>
    </div>
  )
}

export default App