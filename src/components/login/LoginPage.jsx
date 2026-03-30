import React from 'react'
import LoginForm from './loginForm'
import RightPanel from '../signup/right/RightPanel'
import { Link } from 'react-router-dom';
import Logoimage from '../common/logoimage';


const LoginPage = () => {
  return (
    <>
    <div className="login-container">
        <div className='login-card'>
            <div className='left-panel'>

                <Logoimage/>
                <LoginForm />
                <p>
                    Don't have an account? <Link to="/signup">Signup</Link>
                </p>
            </div>
            <RightPanel />
        </div>

    </div>
    </>
  )
}

export default LoginPage