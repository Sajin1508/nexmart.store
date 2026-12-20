import {Link} from 'react-router-dom'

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
                    <input type='text'/>
                    <input type='password'/>
                </div>
        </main>
        </div>
    )
}

export default LoginPage;