import NavBar from "./navBar";
import './registerPage.css';

function RegisterPage(){
    return(
        <>
        <header className="reg-page-header">
            <NavBar/>
        </header>
        <main className="reg-page-wrapper">
            <div className="reg-page-container">
             <h1>Signup</h1>
             <table>
                <tbody>
                    <tr>
                        <td><label>Name :</label></td>
                        <td><input type="text" placeholder="Name"/></td>
                    </tr>
                    <tr>
                        <td><label>Email :</label></td>
                        <td><input type="text" placeholder="Email"/></td>
                    </tr>
                    <tr>
                        <td><label>Phone :</label></td>
                        <td><input type="text" placeholder="Phone"/></td>
                    </tr>
                    <tr>
                        <td><label>Password :</label></td>
                        <td><input type="text" placeholder="Password"/></td>
                    </tr>
                    <tr>
                        <td><label>Confirm Password :</label></td>
                        <td><input type="text" placeholder="Confirm Password"/></td>
                    </tr>
                </tbody>
             </table>
             <button>Signup</button>
             <p className="account-create-status"></p>
             </div>
        </main>
        </>
    )
}

export default RegisterPage;