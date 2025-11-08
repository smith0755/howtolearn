import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} 展会日历. 保留所有权利.</p>
                <ul className="footer-links">
                    <li><a href="/about">关于我们</a></li>
                    <li><a href="/contact">联系我们</a></li>
                    <li><a href="/privacy">隐私政策</a></li>
                    <li><a href="/terms">服务条款</a></li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;