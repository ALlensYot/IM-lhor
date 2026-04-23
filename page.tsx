"use client";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    setMessage("✅ Successfully logged in!");
  };

  const handleFacebook = () => {
    setMessage("🔵 Logging in with Facebook...");
  };

  const handleGoogle = () => {
    setMessage("🔴 Logging in with Google...");
  };

  const handleForgot = () => {
    setMessage("📩 Password reset link sent!");
  };

  const handleSignup = () => {
    setMessage("📝 Redirecting to Sign Up...");
  };
  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <div className="logo">
         <img src="https://cdn.prod.website-files.com/618d2912818669913e63c92e/67641fb535e3dbdab23da151_logo-shopee-icon-1024.png" alt="logo" width="40" />
          <h2>Shopee <span>Log In</span></h2>
        </div>
        <p className="help">Need help?</p>
      </header>

      {/* MAIN */}
      <main className="main">
        {/* LEFT SIDE */}
        <div className="left">
          <div className="brand">
            <img src="https://1.bp.blogspot.com/-3amDLf514A0/XwaFgmMIkLI/AAAAAAAAAqU/1-9Yyy7drSYfNORILWejRI6PNtEEHQ8ygCLcBGAsYHQ/d/Logo%2BShopee%2BPersegi%2BVector%2BCDR%2Bdan%2BPNG.png" alt="Shopee logo" width="350"  />
            <p>
              The leading online shopping platform <br />
              in Southeast Asia and Taiwan
            </p>
          </div>
        </div>

        {/* RIGHT SIDE LOGIN */}
        <div className="right">
          <div className="login-card">
            <div className="login-header">
              <h3>Log In</h3>
              <button className="qr-btn">Log in with QR</button>
            </div>
             {message && <div className="popup">{message}</div>}
            <input
              type="text"
              placeholder="Phone number / Username / Email"
            />
            <input type="password" placeholder="Password" />

           <button className="login-btn" onClick={handleLogin}>
  LOG IN
</button>

            <a className="forgot" onClick={handleForgot}>
  Forgot Password
</a>

            <div className="divider">
              <span></span>
              <p>OR</p>
              <span></span>
            </div>

            <div className="socials">
 <button className="social-btn fb" onClick={handleFacebook}>
  <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" />
  Facebook
</button>

<button className="social-btn google" onClick={handleGoogle}>
  <img src="https://cdn-icons-png.flaticon.com/512/300/300221.png" />
  Google
</button>
</div>

            <p className="terms">
              By logging in, you agree to Shopee's
              <span> Terms of Service</span> & <span>Privacy Policy</span>
            </p>

           <p className="signup">
  New to Shopee? <span onClick={handleSignup}>Sign Up</span>
</p>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h4>CUSTOMER SERVICE</h4>
            <p>Help Centre</p>
            <p>Shopee Cares PH</p>
            <p>Payment Methods</p>
            <p>ShopeePay</p>
            <p>Shopee Coins</p>
            <p>Free Shipping</p>
            <p>Order Tracking</p>
            <p>Free Shipping</p>
            <p>Return & Refund</p>
            <p>Shopee Guarantee</p>
            <p>Overseas Product</p>
            <p>Contact Us</p>
          </div>

          <div>
            <h4>ABOUT SERVICE</h4>
            <p>About Us</p>
            <p>Shopee Blog</p>
            <p>Shopee Careers</p>
            <p>Policies</p>
            <p>Shopee Privacy Policy</p>
            <p>Shopee Mall</p>
            <p>Seller Centre</p>
            <p>Flash Deals</p>
            <p>Media Contact</p>
          </div>

          <div>
 <div>
  <h4>PAYMENT</h4>
  <div className="logo-grid">
    <img src="https://bloguna.com/wp-content/uploads/2025/06/Logo-ShopeePay-PNG-CDR-SVG-EPS-Kualitas-HD.png" />
    <img src="https://switchconcept.com.my/wp-content/uploads/2023/12/20231206-Spaylater-14-1024x287.png" />
    <img src="https://media.philstar.com/photos/2025/09/16/15_2025-09-16_18-17-00.jpg" />
    <img src="https://tse4.mm.bing.net/th/id/OIP.85KwMGR-b3-QTjxq2JE0dAHaEC?pid=Api&P=0&h=180" />
    <img src="https://cdn.vox-cdn.com/thumbor/m-HNP4ywN0uvxQHjsOvlWMIcdEo=/0x0:1000x1000/2420x1613/filters:focal(421x430:581x590)/cdn.vox-cdn.com/uploads/chorus_image/image/62800797/Mastercard_logo.0.jpg" />
    <img src="https://download.logo.wine/logo/Visa_Inc./Visa_Inc.-Logo.wine.png" />
    <img src="https://logodix.com/logo/664897.png" />
    <img src="https://i.pinimg.com/originals/0c/27/f9/0c27f9d6d4a1b54cbe382e1027b74dc5.png" />
    <img src="https://cdn.manilastandard.net/wp-content/uploads/2022/05/maya.jpg" />
  </div>
</div>

<div>
  <h4>LOGISTICS</h4>
  <div className="logo-grid">
    <img src="https://parceldaily.com/wp-content/uploads/spx.png" />
    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Flash_Express_Logo.svg/500px-Flash_Express_Logo.svg.png" />
    <img src="https://tse3.mm.bing.net/th/id/OIP.BtYZZfLrRztzO_RPXxi6igAAAA?pid=Api&P=0&h=180" />
    <img src="https://d2q79iu7y748jz.cloudfront.net/s/_logo/c323d2856aa9f0e3cfcee1be03fe158f" />
    <img src="https://posttrack.com/cdn/images/carriers/thumbnails/0355-xde-logistics.png" />
    <img src="https://static.topcv.vn/company_logos/bnh0bszS0eK7FcuPiICAoMyH4TCNOYd4_1656324825____57f01eb33ec465992f781a2d4ff3ecf8.png" />
    <img src="https://wsi.ph/wp-content/uploads/2018/06/new-logo-300X80.png" />
  </div>
</div>
</div>
          <div>
  <h4>FOLLOW US</h4>

  <div className="footer-follow">
    <div className="footer-item">
      <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" />
      <span>Facebook</span>
    </div>

    <div className="footer-item">
      <img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" />
      <span>Instagram</span>
    </div>

    <div className="footer-item">
      <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" />
      <span>Twitter</span>
    </div>

    <div className="footer-item">
      <img src="https://cdn-icons-png.flaticon.com/512/733/733561.png" />
      <span>LinkedIn</span>
    </div>
  </div>
</div>
</div>

        <p className="copyright">
          © 2026 Shopee. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}