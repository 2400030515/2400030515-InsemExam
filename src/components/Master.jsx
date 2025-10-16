import React from 'react'
import { Route,Routes,Link } from 'react-router-dom'

import Electronics from './Electronics'
import Fashion from './Fashion'
import Kids from './Kids'
const Master = () => {
  return (
    <div>
    <Link to="/electronics" style={{marginRight:200}}>Electronics:</Link>
    <Link to="/fashion" style={{marginRight:200}}>Fashion:</Link>
    <Link to="/kids" style={{marginRight:200}}>Kids:</Link>

    <Routes>
      <Route path="/electronics" element={<Electronics></Electronics>}></Route>
      <Route path="/fashion" element={<Fashion></Fashion>}></Route>
      <Route path="/kids" element={<Kids></Kids>}></Route>
    </Routes>
    </div>
  )
}

export default Master
