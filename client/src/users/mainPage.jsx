import './mainPage.css'

function MainPage(){
    return(
        <div className="mainpage-wrapper">
        <div className="header-wrapper">
            <header>
                <nav>
                    <div className='logo'>
                        <a>Nexmart</a>
                    </div>
                    <ul>
                        <li><input type="text" className='nav-search-bar' placeholder='Search For Products'/></li>
                        <div className='desktop-nav-items'>
                        <li>Login</li>
                        <li>More</li>
                        <li>Cart</li>
                        <li>Wallet</li>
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