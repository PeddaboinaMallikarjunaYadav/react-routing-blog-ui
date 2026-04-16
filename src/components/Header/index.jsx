import { Component } from "react";
import {Link} from 'react-router-dom'
import './index.css'

class Header extends Component {
    render() {
        return(
            <>
                <nav className="nav-container">
                    <div className="left-container">
                        <img className="icon" src="https://assets.ccbp.in/frontend/react-js/wave-logo-img.png" />
                        <h1 className="icon-heading">Wave</h1>
                    </div>
                    <div className="right-container">
                        <ul className="nav-menu">
                            <li className="list-content">
                                <Link className="nav-link" to='/'>Home</Link>
                            </li>
                            <li className="list-content">
                                <Link className="nav-link" to='/about'>About</Link>
                            </li>
                            <li className="list-content">
                                <Link className="nav-link" to='/contact'>Contact</Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </>
        )
    }
}

export default Header