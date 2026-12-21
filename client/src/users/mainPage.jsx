import './mainPage.css'
import Navbar from '../navBar';

function MainPage(){
    return(
        <div className="mainpage-wrapper">
        <Navbar/>
         {/* <div className='login-modal'>
                        <ul>
                            <li>My Profile</li>
                            <li>Nexmart Pass</li>
                            <li>Orders</li>
                            <li>Wishlist</li>
                            <li>Rewards</li>
                            <li>24 X 7 Customer Support</li>
                        </ul>
        </div> */}
        <main>
            <h3>For You</h3>
            <div className='products-wrapper'>
                <div className='products-container'>
                   <div className='no-products-container'>
                    <article>
                        <h3>No Products Found</h3>
                        <p>There Are No Products Listed</p>
                    </article>
                   </div>
                </div>
            </div>
            <h3>
                New & Upcomming Launches
            </h3>
        </main>
        <footer>
            <div className='footer-container'>
                <div className='about-container'>
                <ul>
                    <li>ABOUT</li>
                    <li>Contact Us</li>
                    <li>About Us</li>
                </ul>
            </div>
            <div className='help-container'>
                <ul>
                    <li>HELP</li>
                    <li>Payments</li>
                    <li>Shipping</li>
                    <li>Cancelation & Returns</li>
                    <li>FAQ</li>
                </ul>
            </div>
            </div>
        </footer>

        </div>
    )
}

export default MainPage;