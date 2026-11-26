import React, { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../index.css';
import Error from '../components/Error';

function Loginscreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const navigate = useNavigate(); // React Router navigation hook

    async function Login() {
        const user = { email, password };

        try {
            setLoading(true);
            const result = (await axios.post('/api/users/login', user)).data;
            setLoading(false);

            localStorage.setItem('currentUser', JSON.stringify(result));

            navigate('/'); // Redirect to home without full page reload

        } catch (error) {
            console.log(error);
            setLoading(false);
            setError(true);
        }
    }

    return (
        <div>
            {loading && <p>Loading...</p>}
            <div className='row justify-content-center mt-1'>
                <div className='col-md-5 mt-5'>
                    {error && <Error message="INVALID" />}
                    
                    <Form className='bs'>
                        <h1 align="center">Login</h1><br />
                        <div className='mb-3'>
                            <input type='email' className='form-control' placeholder='Email'
                                onChange={(event) => setEmail(event.target.value)} value={email} /><br />

                            <input type='password' className='form-control' placeholder='Password'
                                onChange={(event) => setPassword(event.target.value)} value={password} /><br />

                            <Button className='btn btn-primary' onClick={Login}>Login</Button><br />
                            Don't Have an Account? <Link to='/Register'>Click Here</Link>
                        </div>
                    </Form>
                </div>
            </div>
        </div>
    );
}

export default Loginscreen;
