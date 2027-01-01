
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './Auth.css'
import Cookies from 'universal-cookie'
import axios from 'axios'
import { BaseUrl, LOGIN } from '../API/Api'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'


export default function Login() {


    let nav = useNavigate()

    let cookie = new Cookies()
    

    let [Data, setData] = useState({
        email: "",
        password: "",
    })
    

    async function handleSubmit(e) {
        e.preventDefault()

        try{
            let res = await axios.post(`${BaseUrl}${LOGIN}`, Data)
            
            if (res.status === 200) {
                cookie.set("token", res.data.token)
                window.location.pathname= "/dashboard"
            }
        }catch(error) {
            console.log(error)
        }
    }

    function handleChange(e) {
        setData({...Data, [e.target.name] : e.target.value})
    }



    return (
        <div className="parent">
            <div className="container">
                <div className="left-container">
                    <h1 className="left-header">Login Page</h1>
                    <span><FontAwesomeIcon icon={'circle-check'} /> Access +1000 Seller</span>
                    <span><FontAwesomeIcon icon={'circle-check'} /> Access +100,000,000 Possible Customer</span>
                    <span><FontAwesomeIcon icon={'circle-check'} /> Micro Manage Your Salles Through Admin Panel</span>
                </div>
                <div className="Right-container">
                    <h2 className="right-header">Login</h2>
                    <span>Please Login to access your account</span>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="email">Email:</label>
                        <input id="email" type="text" name='email' value={Data.email} onChange={handleChange}/>

                        <label htmlFor="password">Password:</label>
                        <input id="password" type="password" name='password' value={Data.password} onChange={handleChange}/>

                        <button type="submit">Login</button>
                    </form>
                </div>
            </div>
        </div>
    )
}