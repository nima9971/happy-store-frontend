
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './Auth.css'
import { useState } from 'react'
import axios from 'axios'
import Cookies from 'universal-cookie'
import { useNavigate } from 'react-router-dom'
import { BaseUrl, REGISTER } from '../API/Api'


export default function Register() {

    let nav = useNavigate()

    let cookie = new Cookies()
    

    let [Data, setData] = useState({
        name: "",
        email: "",
        password: "",
    })

    async function handleSubmit(e) {
        e.preventDefault()

        try{
            let res = await axios.post(`${BaseUrl}${REGISTER}`, Data)
            
            if (res.status === 200) {
                cookie.set("token", res.data.token)
                nav('/login')
            }
        }catch(error) {
            console.log(error)
        }
    }

    function handleChange(e) {
        setData({...Data, [e.target.name] : e.target.value})
    }

    // console.log(Data)

    return (
        <div className="parent">
            <div className="container">
                <div className="left-container">
                    <h1 className="left-header">Sign in & Sign up Page</h1>
                    <span><FontAwesomeIcon icon={'circle-check'} /> Access +1000 Seller</span>
                    <span><FontAwesomeIcon icon={'circle-check'} /> Access +100,000,000 Possible Customer</span>
                    <span><FontAwesomeIcon icon={'circle-check'} /> Micro Manage Your Salles Through Admin Panel</span>
                </div>
                <div className="Right-container">
                    <h2 className="right-header">Sign in</h2>
                    <span>Please sign in to create an account</span>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="name">Name:</label>
                        <input name='name' id="name" type="text" value={Data.name}  onChange={(e) => handleChange(e)}/>

                        <label htmlFor="email">Email:</label>
                        <input name='email' id="email" type="text" value={Data.email} onChange={(e) => handleChange(e)}/>

                        <label htmlFor="password">Password:</label>
                        <input name='password' id="password" type="password" value={Data.password} onChange={(e) => handleChange(e)}/>

                        <button type="submit">Sign In</button>
                    </form>
                </div>
            </div>
        </div>
    )
}