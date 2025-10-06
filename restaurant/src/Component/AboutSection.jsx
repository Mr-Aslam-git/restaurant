import React from "react";

function AboutSection() {
  return (
    <section className="about" id="about">
        <div className="container">
            <div className="row align-items-center">
                <div className="about-content">
                    <h2>About Us</h2>
                    <p>Welcome to Foodie, where culinary excellence meets a passion for flavors. Our restaurant is dedicated to providing an unforgettable dining experience with a diverse menu crafted from the freshest ingredients. Whether you're craving classic dishes or innovative creations, our talented chefs are here to delight your taste buds. Join us for a meal that celebrates good food, great company, and memorable moments.</p>
                    <a href="#menu" className="btn">Explore Our Menu</a>
                </div>
            </div>
        </div>
    </section>
  );
}
export default AboutSection;