import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faEye, faEyeSlash, faLock, faSkull} from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react';
const LoginSignup = ()=>{
    const [action,setAction] = useState("Sign-up");
    const [showPassword, setShowPassword] = useState(false);


  return(
    <div className="container">
        <div className="header">
            <div className="text">{action}</div>
            <div className="underline"></div>
        </div>
        <div className="inputs">
            {action === "Login"? <div></div>:<div className="input"><FontAwesomeIcon icon={faSkull} className="icon"/>
                <input type="text"  placeholder='Name'/>
            </div>}
            
            <div className="input">
                <FontAwesomeIcon icon={faEnvelope} className='icon'/>
                <input type="emial" placeholder='Email Id'/>
            </div>
            <div className="input">
  <FontAwesomeIcon icon={faLock} className="icon" />
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
  />
  <FontAwesomeIcon
    onClick={() => setShowPassword(!showPassword)}
    icon={showPassword ? faEye : faEyeSlash}
    className="show"
    style={{ cursor: "pointer" }}
  />
</div>
        </div>
        {action === "Sign Up"? <div></div>:<div className="forgot-password">Lost password? <span>Click Here!</span></div>}
        
        <div className="submit-container">
            <div className={action === "Login" ? "submit gray" :"submit"}onClick={()=>{
                setAction("Sign Up")
            }}>Sign Up</div>
            <div className={action === "Sign Up" ? "submit gray" :"submit"} onClick={()=>{setAction("Login")}}>Login</div>
        </div>
    </div>
  )
}
export default LoginSignup