import { Component } from "react";
import './index.css'

class Contact extends Component {
    render() {
        return(
            <>
                <div className="contact-container">
                    <img className="image" src="https://assets.ccbp.in/frontend/react-js/contact-blog-img.png" />
                    <h1 className="heading">Contact</h1>
                    <p className="description">Feel free to reach out to me anytime!</p>
                </div>
            </>
        )
    }
}

export default Contact