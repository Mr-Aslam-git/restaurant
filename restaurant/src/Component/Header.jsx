import React from "react";

function Header() {
  return (
    <header className="header">
        <div className="container">
            <div className="row justify-content-between align-items-center">
                <div className="logo">
                    <h1>Foodie</h1>
                </div>
                <nav className="nav">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#menu">Menu</a>
                    <a href="#contact">Contact</a>
                </nav>
            </div>
        </div>
    </header>
  );
};

export default Header;