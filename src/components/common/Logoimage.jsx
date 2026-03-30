import React from 'react'
import logo from "../../assets/logo.png"
import "../../styles/logo.css";
const Logoimage = () => {
  return (
    <div className="logo-container">
  <img src={logo} alt="Logo" className="logo-img" />
</div>
  )
}

export default Logoimage