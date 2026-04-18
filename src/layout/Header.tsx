import { Link, NavLink } from 'react-router-dom'

const Header = () => {
    return (
        <header>
            <nav className="navbar navbar-expand-lg todo-navbar">
                <div className="container">
 

                    <Link className="todo-brand navbar-brand" to="/">
                        <span className="brand-dot" />
                        Todo<span className="brand-accent">App</span>
                    </Link>
 

                    <button
                        className="todo-toggler navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarMain"
                        aria-controls="navbarMain"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="toggler-bar" />
                        <span className="toggler-bar" />
                        <span className="toggler-bar" />
                    </button>
 
      
                    <div className="collapse navbar-collapse" id="navbarMain">
 
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item todo-nav-item">
                                <NavLink
                                    to="/"
                                    end
                                    className={({ isActive }) =>
                                        `nav-link todo-nav-link${isActive ? ' active' : ''}`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                        </ul>
 
                       
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header