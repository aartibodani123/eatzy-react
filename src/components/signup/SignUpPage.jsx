import React from 'react'
import SignUpForm from './left/SignUpForm'
import RightPanel from './right/RightPanel'
import { Link } from 'react-router-dom';
const SignUpPage = () => {
  return (
    <>
    <div className="signup-container">
        <div className="signup-card">
    
            <div className="left-panel">
                <SignUpForm />
                <p>
                  Already have an account <Link to="/login">Login</Link>
                </p>
            </div>

            <RightPanel />

        </div>
    </div>
    </>
  )
}

export default SignUpPage