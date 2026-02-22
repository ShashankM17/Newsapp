import React from "react-dom";
import {Link} from 'react-router-dom'
function Navbar(props) {
 
  document.title = "NewsApp"

    return(
        <div   >

            <nav  className={`navbar fixed-top navbar-expand-lg  navbar-${props.mode} bg-${props.mode}`}>
  <div className="container-fluid ">
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auhref mb-2 mb-lg-0">
        <li  style={{fontSize:"20px, 20px"}} className="nav-item"><Link className="nav-link" aria-current="page" to="/general">Home</Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/business">Business</Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/entertainment">Entertainment</Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/health">Health</Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/science">Science</Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/sports ">Sports </Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/technology">Technology</Link></li>
        <li className="nav-item"><Link className="nav-link" aria-current="page" to="/general">General</Link></li>
      </ul>


  {/* //business entertainment general health science sports technology */}
      <div className="form-check form-switch"  style={{marginLeft:"700px"}} >
        <label className="form-check-label" htmlFor="switchCheckDefault">Enable dark mode</label>
        <input className="form-check-input"onClick={props.mode2} type="checkbox" role="switch" id="switchCheckDefault"/>
        
        </div>
    </div>
  </div>
</nav>


        </div>
        
    )
    
}
export default Navbar;