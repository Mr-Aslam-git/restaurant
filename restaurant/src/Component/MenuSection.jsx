import React from "react";

function MenuSection() {
    return (
        <section className="menu" id="menu">
            <div className="container">
                <div className="section-header">
                    <h2>Our Menu</h2>
                    <p>Discover our delicious offerings</p>
                </div>
                <div className="row">
                    <div className="menu-item">
                        <h3>Grilled Salmon</h3>
                        <p>Fresh salmon grilled to perfection, served with a side of seasonal vegetables.</p>
                        <span className="price">$18.99</span>
                    </div>
                    <div className="menu-item">
                        <h3>Caesar Salad</h3>
                        <p>Crisp romaine lettuce tossed with Caesar dressing, croutons, and Parmesan cheese.</p>
                        <span className="price">$9.99</span>
                    </div>
                    <div className="menu-item">
                        <h3>Chocolate Lava Cake</h3>
                        <p>Decadent chocolate cake with a molten chocolate center, served with vanilla ice cream.</p>
                        <span className="price">$6.99</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default MenuSection;