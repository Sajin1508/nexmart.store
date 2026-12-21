import {Link} from 'react-router-dom'
import './navBar.css'

function NavBar(){
   return(
    <>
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
     <section className='categories-container'>
                    <div className='categories'>
                        <ul>
                            <li>For You</li>
                            <li>Fashion</li>
                            <li>Mobiles</li>
                            <li>Electronics</li>
                            <li>Beauty</li>
                            <li>Home</li>
                        </ul>
                    </div>
        </section>
        </>
   )
}
export default NavBar;