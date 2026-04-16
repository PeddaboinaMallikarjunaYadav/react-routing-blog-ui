import { Component } from "react";
import './index.css' 

class About extends Component {
    render() {
        return(
            <>
                <div className="about-container">
                    <img className="image" src="https://assets.ccbp.in/frontend/react-js/about-blog-img.png" />
                    <h1 className="heading">About</h1>
                    <p className="description">I love to create! I am a frontend web developer</p>
                </div>
            </>
        )
    }
}

export default About