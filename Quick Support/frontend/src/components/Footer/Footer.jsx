import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
    return (
        <div className="footer" id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>Quick Support</p>
                    <p>Customer Contact: The process begins with a customer reaching out to Quick Support for assistance. This could be through a phone call, email, or online chat.
                        Quick Support Gathering Details: Quick Support personnel collect information from the customer, such as:
                        Product specifications (type, model, features)
                        Desired rental period
                        Customer's financial information (credit score, income) etc.</p>
  <div className="footer-social-icons">
                        <a href='-------------------insta-----------------------'><img src={assets.facebook_icon} alt="" /></a>
                        <a href='//wa.me/8839694163'><img src={assets.twitter_icon} alt="" /></a>
                        <a href='https://www.linkedin.com/in/krushna-choudhary-bb7448240/'><img src={assets.linkedin_icon} alt="" /></a>
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Agreements</li>
                        <li>Duration</li>
                        <li>Delivery</li>
                        <li>FAQ</li>
                        <li>Policy</li>

                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <a href='//wa.me/8839694163'><li>+8839694163</li></a>
                        <a href='mailto:krushnachoudhary41@gmail.com'><li>krushna@quicksupport@gmail.com</li></a>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copyright">Copyright 2024 @ Quick support-All Right Reserved.</p>
        </div>
    )
}

export default Footer
