import {Link} from 'react-router-dom'
import './loginPage.css'

function LoginPage(){
    return(
        <div className='login-page-wrapper'>
        <div className="header-wrapper">
            <header>
                <nav>
                    <div className='logo'>
                        <a>Nexmart</a>
                    </div>
                    <ul>
                        <li><input type="text" className='nav-search-bar' placeholder='Search For Products'/></li>
                        <div className='desktop-nav-items'>
                        <li><button className='open-login-modal'><Link to={'/login'}>Login</Link></button></li>
                        <li><button>More</button></li>
                        <li><button>Cart</button></li>
                        <li><button>Wallet</button></li>
                        </div>
                    </ul>
                </nav>
            </header>
        </div>
        <main>
                <div className='login-container'>
                    <h3>Login/SignUp</h3>
                    <table>
                      <tr>
                        <td><label>Phone/Email : </label></td>
                       <td><input type='text'/></td>
                      </tr>
                      <tr>
                        <td><label>Password : </label></td>
                        <td><input type='password'/></td>
                      </tr>
                    </table>
                    <button>Login</button>
                    <ul>
                        <li>New User ? SignUp</li>
                        <li>Forgot Password ?</li>
                    </ul>
                </div>
        </main>
        </div>
    )
}

export default LoginPage;