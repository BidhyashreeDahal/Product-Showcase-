import React from "react";

function Home() {
    return (
        <section className="home-hero" aria-label="Home section">
            <div className="home-hero__content">
                <h1 className="home-hero__title">Welcome to MyStore</h1>
                <p className="home-hero__subtitle">
                    Explore our amazing collection of products. High quality, best prices, and hand-picked just for you!
                </p>
                <button className="home-hero__button" aria-label="Shop Now">
                    Shop Now
                </button>
            </div>
        </section>
    );
}
export default Home;