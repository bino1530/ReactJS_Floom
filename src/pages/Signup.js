import { Link } from "react-router-dom";
import Navbar from "../components/nav";
import Footer from "../components/footer";

const SignUp = () => {
  return (
    <>
      <Navbar />
      <main className="design">
        <div className="grid">
          <section className="signup-form">
            <h3>Sign Up</h3>
            <form>
              <div className="row">
                <label htmlFor="name">Full Name</label>
                <input type="text" name="name" placeholder="Full Name..." />
              </div>
              <div className="row">
                <label htmlFor="email">Email</label>
                <input type="text" name="email" placeholder="Email..." />
              </div>
              <div className="row">
                <label htmlFor="uid">User Name</label>
                <input type="text" name="uid" placeholder="User Name..." />
              </div>
              <div className="row">
                <label htmlFor="pwd">Password</label>
                <input type="password" name="pwd" placeholder="Password..." />
              </div>
              <div className="row">
                <label htmlFor="pwdrepeat">Password Repeat</label>
                <input type="password" name="pwdrepeat" placeholder="Password Repeat..." />
              </div>
              <input type="submit" value="Sign Up" />
              <div className="row">
                <p className="presslogin">
                  Already have an account? <Link to="/Login">Log in</Link>
                </p>
              </div>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SignUp;
