import {Link} from 'react-router-dom'
import NavBar from './navBar';
import './loginPage.css'

function LoginPage(){
    return(
        <>
        <div className='login-header'>
            <NavBar/>
        </div>
        <div className='login-page-wrapper'>
        <main className='login-main'>
                <div className='login-container'>
                    <h3>Login/SignUp</h3>
                    <table>
                    <tbody>
                      <tr>
                        <td><label>Phone/Email : </label></td>
                       <td><input type='text' placeholder='Email/Phone'/></td>
                      </tr>
                      <tr>
                        <td><label>Password : </label></td>
                        <td><input type='password' placeholder='Password'/></td>
                      </tr>
                    </tbody>
                    </table>
                    
                    <button>Login</button>
                    <ul>
                        <li>New User ? <Link to={'/register'}>Signup</Link></li>
                        <li>Forgot Password ?</li>
                    </ul>
                </div>
        </main>
        </div>
        </>
    )
}

export default LoginPage;