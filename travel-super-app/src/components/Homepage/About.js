import React from 'react';
import styled from 'styled-components';
import Navbar from './Navbar';

const About = () => {
  return (
    <StyledWrapper>
      <Navbar />
      <div className="about-container">
        <h2>About Us</h2>
        <p>Welcome to Booking.com. We are dedicated to providing the best booking experience for our users.</p>
        <h3>Our Vision</h3>
        <p>Our vision is to become the leading online platform for hotel bookings, offering a seamless and personalized experience for travelers worldwide.</p>
        <h3>Our Goals</h3>
        <ul>
          <li>To provide a user-friendly platform that makes booking hotels easy and convenient.</li>
          <li>To offer a wide range of hotel options to cater to different preferences and budgets.</li>
          <li>To ensure the best prices and deals for our customers.</li>
          <li>To continuously improve our services based on user feedback and technological advancements.</li>
        </ul>
        <h3>Our Team</h3>
        <div className="team-container">
          <div className="team-member">
            <img src="my.jpg" alt="Member1" />
            <p>Krishna Aditya</p>
          </div>
          <div className="team-member">
            <img src="Maheshwar.jpg" alt="Member 2" />
            <p>Maheshwar</p>
          </div>
          <div className="team-member">
            <img src="member3.jpg" alt="Member 3" />
            <p>Nagarjun</p>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .about-container {
    max-width: 800px;
    margin: 50px auto;
    padding: 20px;
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0px 0px 3px rgba(0, 0, 0, 0.084), 0px 2px 3px rgba(0, 0, 0, 0.168);
  }

  .about-container h2 {
    text-align: center;
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
  }

  .about-container h3 {
    font-size: 20px;
    font-weight: bold;
    margin-top: 20px;
    margin-bottom: 10px;
  }

  .about-container p {
    font-size: 16px;
    color: #555;
    text-align: center;
    margin-bottom: 20px;
  }

  .about-container ul {
    list-style-type: disc;
    padding-left: 20px;
    font-size: 16px;
    color: #555;
  }

  .about-container ul li {
    margin-bottom: 10px;
  }

  .team-container {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 20px;
  }

  .team-member {
    text-align: center;
  }

  .team-member img {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
  }

  .team-member p {
    margin-top: 10px;
    font-size: 16px;
    color: #555;
  }
`;

export default About;