import Navbar from "../components/nav"
import Footer from "../components/footer"
import { Link } from "react-router-dom";

const Login = () => {
    return (
        <>
            <Navbar />
            <main className="design">
                <section className="login-form">
                    <h3>Log In</h3>
                    <form action="/login" method="post">
                        <div className="row">
                            <label>User Name</label>
                            <input type="text" name="uid" placeholder="User Name/Email..." />
                        </div>
                        <div className="row">
                            <label>Password</label>
                            <input type="password" name="pwd" placeholder="Password..." />
                        </div>
                        <input type="submit" name="login-submit" value="Log In" />
                        <div className="row">
                            <p className="presslogin">
                                Don’t have an account? <Link to="/signup">Sign up</Link>
                            </p>
                        </div>
                    </form>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default Login
