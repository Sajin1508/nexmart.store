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
        <hr/>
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
        <div className='horizontal-line'></div>
        <main>
            <h3>For You</h3>
            <div className='products-wrapper'>
                <div className='products-container'>
                    
                </div>
            </div>
        </main>
        </div>
    )
}

export default MainPage;