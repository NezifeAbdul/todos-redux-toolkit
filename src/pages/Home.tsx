import { Link } from 'react-router-dom'
import { Container } from 'react-bootstrap'


const Home = () => {
    return (
        <Container>
            <section className="home-section">
                <div className="home-content">
                    <h1 className="home-title">
                        Your tasks,<br /><em>organised.</em>
                    </h1>
                    <p className="home-desc">
                        A clean and simple todo app to help you stay on top of your day.
                        Add tasks, edit them anytime, and check them off with ease.
                    </p>
                    <div className="home-cta">
                        <Link to="/todoapp" className="btn-primary-magenta">
                            Get Started
                        </Link>
                       
                    </div>
                </div>
            </section>
        </Container>
    )
}

export default Home