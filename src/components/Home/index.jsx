import { Component } from "react";
import './index.css'

class Home extends Component {
    render() {
        return(
            <>
            <div className="home-container">
                <img className="image" src="https://assets.ccbp.in/frontend/react-js/home-blog-img.png" />
                <h1>Welcome to My App 🚀</h1>
                <p>This is My first routed React app</p>
                </div>
            </>
        )
    }
}

export default Home