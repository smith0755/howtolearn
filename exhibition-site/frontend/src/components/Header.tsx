import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="logo">
                <Link to="/">展会日历</Link>
            </div>
            <nav className="nav">
                <ul>
                    <li>
                        <Link to="/">首页</Link>
                    </li>
                    <li>
                        <Link to="/exhibitions">展会列表</Link>
                    </li>
                    <li>
                        <Link to="/about">关于我们</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;