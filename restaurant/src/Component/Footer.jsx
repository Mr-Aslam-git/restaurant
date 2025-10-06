import React from "react";

function Footer() {
  return (
    <footer className="footer">
        <div className="container">
            <div className="row justify-content-between align-items-center">
                <p>&copy; 2024 Foodie. All rights reserved.</p>
                <div className="social">
                    <a href="foodie123@gmail.com">Email</a>
                    <a href="Master_foodie"><i className="fab fa-instagram"></i></a>
                    <p>Phone number : 123-456-7890</p>
                </div>
            </div>
        </div>
    </footer>
  );
}
export default Footer;