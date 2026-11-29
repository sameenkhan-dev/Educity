import React from 'react';
import './Contact.css';

import msg_icon from '../../assets/msg-icon.png';
import mail_icon from '../../assets/mail-icon.png';
import phone_icon from '../../assets/phone-icon.png';
import location_icon from '../../assets/location-icon.png';
import { useState } from 'react';

const Contact = () => {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "8ac5e0e4-cc9d-4006-a49d-257341e19b66");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    setResult(data.success ? "Success!" : "Error");
}

    return (
        <div className="contact">

            <div className="contact-container">

                {/* Left Side */}
                <div className="contact-left">

                    <h3>
                        Send us a message
                        <img src={msg_icon} alt="" />
                    </h3>

                    <p>
                        Feel free to reach out through our contact form or find our
                        contact information below. Your feedback, questions, and
                        suggestions are important to us as we strive to provide
                        exceptional service to our university community.
                    </p>


                    <ul>

                        <li>
                            <img src={mail_icon} alt="" />
                            <span>sameenkhan151995@gmail.com</span>
                        </li>

                        <li>
                            <img src={phone_icon} alt="" />
                            <span>+1 123-456-7890</span>
                        </li>

                        <li>
                            <img src={location_icon} alt="" />
                            <span>
                                77 Massachusetts Ave, Cambridge
                                <br />
                                MA 02139, United States
                            </span>
                        </li>

                    </ul>

                </div>


                {/* Right Side */}
                <div className="contact-right">

                    <form onSubmit={onSubmit}>

                        <label>Your name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                        />


                        <label>Phone Number</label>

                        <input
                            type="text"
                            name="phone"
                            placeholder="Enter your mobile number"
                        />


                        <label>Write your messages here</label>

                        <textarea
                            name="message"
                            placeholder="Enter your message" 
                        ></textarea>


                        <button type="submit">
                            Submit now
                            <span>→</span>
                        </button>

                    </form>
                    <span className='api'>{result}</span>

                </div>

            </div>

        </div>
    );
};

export default Contact;