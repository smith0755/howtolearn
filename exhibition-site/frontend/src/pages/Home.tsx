import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <header className="home-header">
                <h1>欢迎来到展会日历网站</h1>
                <p>探索即将举行的展会，获取最新信息。</p>
            </header>
            <main className="home-content">
                <section className="exhibition-intro">
                    <h2>展会介绍</h2>
                    <p>在这里，您可以找到来自各大城市的展会信息，方便您进行参观和参与。</p>
                </section>
                <section className="exhibition-list-link">
                    <h2>查看展会列表</h2>
                    <Link to="/exhibitions" className="btn btn-primary">查看展会</Link>
                </section>
            </main>
            <footer className="home-footer">
                <p>© 2023 展会日历网站. 保留所有权利.</p>
            </footer>
        </div>
    );
};

export default Home;