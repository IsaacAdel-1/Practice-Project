import React from "react";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Home.css";
import Navbar from "./Navbar";
import Footer from "./Footer";


const Home = () => {
  const [ReadMore, setReadMore] = useState(false);
  const [cardNumber, setCardNumber] = useState(0);

  const handleReadMore = () => {
    setReadMore(!ReadMore);
    console.log(ReadMore);
  };
  useEffect(() => {
    document.querySelector(".ForReadMore").classList.toggle("active");
  }, [ReadMore]);

  const Cards = [
    {
      title: "Outstanding",
      subtitle: "Cleaning Services",
      description:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour,",
    },
    {
      title: "Excellent",
      subtitle: "Home Cleaning",
      description:
        "Experience top-notch cleaning solutions tailored for your home. We ensure every corner sparkles with freshness and care.",
    },
    {
      title: "Expert",
      subtitle: "Office Maintenance",
      description:
        "Keep your workplace spotless and organized with our reliable cleaning experts. Punctual, discreet, and highly efficient.",
    },
  ];
  const handleLeft = () => {
    if (cardNumber > 0) {
      setCardNumber(cardNumber - 1);
    } else {
      setCardNumber(2);
    }
  };

  const handleRight = () => {
    if (cardNumber < 2) {
      setCardNumber(cardNumber + 1);
    } else {
      setCardNumber(0);
      console.log("Clicked right");
    }
  };
  useEffect(() => {
    const cards = document.querySelectorAll(".surfaceContent");
    console.log(cards.length);

    document
      .querySelectorAll(".surfaceContent")
      .forEach((el) => el.classList.remove("activeCard"));
    document
      .querySelector(`[card-number="${cardNumber}"]`)
      .classList.add("activeCard");
    document;
  }, [cardNumber]);
  return (
    <>
    <Navbar/>
      <main>
        <div className="picture">
          <div className="surface d-flex ">
            <div className="surfaceContent" card-number={cardNumber}>
              <h2>{Cards[cardNumber].title}</h2>
              <h2>{Cards[cardNumber].subtitle}</h2>
              <p>{Cards[cardNumber].description}</p>
            </div>

            <div className="buttons d-flex gap-5 justify-content-center ">
              <button className="LeftButton " onClick={handleLeft}>
                <i className="bi bi-chevron-left"></i>
              </button>
              <button className="RightButton " onClick={handleRight}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        <section className="About d-flex">
          <div className="aboutUs">
            <h2>ABOUT US</h2>
            <p>
              Full cleaning and housekeeping services for companies and
              households.Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's standard
              dummy text.Lorem Ipsum is simply
            </p>
            <p className="ForReadMore">
              Full cleaning and housekeeping services for companies and
              households.Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's standard
              dummy text.Lorem Ipsum is simply Full cleaning and housekeeping
              services for companies and households.Lorem Ipsum is simply dummy
              text of the printing and typesetting industry. Lorem Ipsum has
              been the industry's standard dummy text.Lorem Ipsum is simply
            </p>
            <button onClick={handleReadMore} className="ReadMoreButton">
              Read More
            </button>
          </div>

          <div className="picture2">
            <img src="../images/pexels-erikscheel-95425.jpg" alt="" />
          </div>
        </section>

        <section className="Featered d-flex justify-content-center align-items-center gap-5">
          <div className="FeatImage">
            <img src="../images/featured.jpg" alt="" />
          </div>

          <div className="FeatText d-flex flex-column justify-content-center ">
            <h4>Featured</h4>
            <h2>Best Appartment & Sea view</h2>
            <div className="card">
              <h3>Best Useful Links</h3>
              <p>
                Get the best villa website template in HTML CSS and Bootstrap
                for your business. TemplateMo provides you the best free CSS
                templates in the world. Please tell your friends about it.
              </p>
            </div>
          </div>

          <div className="card2">
            <ul>
              <li className="d-flex justify-content-center gap-4">
                <div className="image">
                  <img src="../images/info-icon-01.png" alt="" />
                </div>

                <div className="feature w-1">
                  <p className="">
                    250 m<sup>2</sup>
                  </p>

                  <h5>Total Flat Space</h5>
                </div>
              </li>

              <hr />
              <li className="d-flex justify-content-center  gap-4">
                <div className="image">
                  <img src="../images/info-icon-02.png" alt="" className="" />
                </div>
                <div className="feature">
                  <p>Contract</p>
                  <h5>Contract Ready </h5>
                </div>
              </li>
              <hr />
              <li className="d-flex justify-content-center align-items-center gap-4">
                <div className="image">
                  <img src="../images/info-icon-03.png" alt="" />
                </div>
                <div className="feature">
                  <p>Payment</p>
                  <h5>Payment Process </h5>
                </div>
              </li>
              <hr />
              <li className="d-flex justify-content-center align-items-center gap-4">
                <div className="image">
                  <img src="../images/info-icon-04.png" alt="" />
                </div>
                <div className="feature">
                  <p>Safety</p>
                  <h5>24/7 Under Control </h5>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="video-view ">
          <div className="text">
            <p className="video-heading">Video View</p>
            <h2 className="text-light fw-bolder mt-5">
              Get Closer View & Different Feeling
            </h2>
            <div className="background">
              <img src="../images/Untitled.png" alt="" />
            </div>
          </div>

          <video
            src="../images/2929 kassarine.mp4"
            type="video/mp4"
            controls
            poster="../images/Untitled.png"
          />
        </section>

        <section className="achieves d-flex justify-content-center align-items-center ">
          <div className="achieve">
            <h2>34</h2>
            <h4> Buildings Finished Now</h4>
          </div>

          <div className="achieve">
            <h2>12</h2>
            <h4> Years Experience</h4>
          </div>

          <div className="achieve">
            <h2>24</h2>
            <h4>AwwardsWon 2023</h4>
          </div>
        </section>

        <section className="cards d-flex justify-content-center align-items-center gap-5 flex-wrap">
          <div className="card">
            <img src="../images/property-01.jpg" alt="" />

            <div className="cardContent">
              <div className="label d-flex justify-content-between align-items-center">
                <h2>Luxury Villa</h2>
                <p>$2.264.000</p>
              </div>

              <div className="address">
                <p>18 New Street Miami, OR 97219</p>
              </div>
              <div className="details">
                <div className="bed-room">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24px"
                    height="24px"
                    fill="none"
                    stroke="black"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 7h18M3 7v10M21 7v10M3 14h18M7 7v7M17 7v7" />
                  </svg>

                  <p>Bedrooms: 8</p>
                </div>

                <div className="bath-room">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="10" width="18" height="6" rx="2" />
  <path d="M7 10V7a2 2 0 1 1 4 0v3" />
  <line x1="3" y1="16" x2="21" y2="16" />
</svg>

                  <p>Bathrooms: 8</p>
                </div>

                <div className="area">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" />
  <path d="M3 9h6V3M15 21v-6h6" />
</svg>

                  <p>Area: 545m²</p>
                </div>

                <div className="floor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" />
  <line x1="4" y1="9" x2="20" y2="9" />
  <line x1="4" y1="15" x2="20" y2="15" />
</svg>

                  <p>Floor: 3</p>
                </div>

                <div className="parking">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
  <line x1="6" y1="8" x2="12" y2="8" />
  <line x1="6" y1="3" x2="6" y2="21" />
</svg>

                  <p>Parking: 6 spots</p>
                </div>
              </div>
              <div className="visitButton">
                <button className="visit">Schedule a visit</button>
              </div>
            </div>
          </div>

          <div className="card">
            <img src="../images/property-02.jpg" alt="" />

            <div className="cardContent">
              <div className="label d-flex justify-content-between align-items-center">
                <h2>Luxury Villa</h2>
                <p>$1.180.000 </p>
              </div>

              <div className="address">
                <p>54 Mid Street Florida, OR 27001</p>
              </div>
              <div className="details">
                <div className="bed-room">
                  <i>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 7v10M21 7v10M3 14h18M7 7v7M17 7v7" />
                    </svg>
                  </i>
                  <p>Bedrooms: 8</p>
                </div>

                <div className="bath-room">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="10" width="18" height="6" rx="2" />
  <path d="M7 10V7a2 2 0 1 1 4 0v3" />
  <line x1="3" y1="16" x2="21" y2="16" />
</svg>

                  <p>Bathrooms: 8</p>
                </div>

                <div className="area">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" />
  <path d="M3 9h6V3M15 21v-6h6" />
</svg>

                  <p>Area: 545m²</p>
                </div>

                <div className="floor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" />
  <line x1="4" y1="9" x2="20" y2="9" />
  <line x1="4" y1="15" x2="20" y2="15" />
</svg>

                  <p>Floor: 3</p>
                </div>

                <div className="parking">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
  <line x1="6" y1="8" x2="12" y2="8" />
  <line x1="6" y1="3" x2="6" y2="21" />
</svg>

                  <p>Parking: 6 spots</p>
                </div>
              </div>
              <div className="visitButton">
                <button className="visit">Schedule a visit</button>
              </div>
            </div>
          </div>
          <div className="card">
            <img src="../images/property-03.jpg" alt="" />

            <div className="cardContent">
              <div className="label d-flex justify-content-between align-items-center">
                <h2>Luxury Villa</h2>
                <p>$1.460.000</p>
              </div>

              <div className="address">
                <p>26 Old Street Miami, OR 38540</p>
              </div>
              <div className="details">
                <div className="bed-room">
                  <i>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 7v10M21 7v10M3 14h18M7 7v7M17 7v7" />
                    </svg>
                  </i>
                  <p>Bedrooms: 8</p>
                </div>

                <div className="bath-room">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="10" width="18" height="6" rx="2" />
  <path d="M7 10V7a2 2 0 1 1 4 0v3" />
  <line x1="3" y1="16" x2="21" y2="16" />
</svg>

                  <p>Bathrooms: 8</p>
                </div>

                <div className="area">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" />
  <path d="M3 9h6V3M15 21v-6h6" />
</svg>

                  <p>Area: 545m²</p>
                </div>

                <div className="floor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" />
  <line x1="4" y1="9" x2="20" y2="9" />
  <line x1="4" y1="15" x2="20" y2="15" />
</svg>

                  <p>Floor: 3</p>
                </div>

                <div className="parking">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
  <line x1="6" y1="8" x2="12" y2="8" />
  <line x1="6" y1="3" x2="6" y2="21" />
</svg>

                  <p>Parking: 6 spots</p>
                </div>
              </div>
              <div className="visitButton">
                <button className="visit">Schedule a visit</button>
              </div>
            </div>
          </div>
          <div className="card">
            <img src="../images/property-04.jpg" alt="" />

            <div className="cardContent">
              <div className="label d-flex justify-content-between align-items-center">
                <h2>Luxury Villa</h2>
                <p>$584.500</p>
              </div>

              <div className="address">
                <p>12 New Street Miami, OR 12650</p>
              </div>
              <div className="details">
                <div className="bed-room">
                  <i>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 7v10M21 7v10M3 14h18M7 7v7M17 7v7" />
                    </svg>
                  </i>
                  <p>Bedrooms: 8</p>
                </div>

                <div className="bath-room">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="10" width="18" height="6" rx="2" />
  <path d="M7 10V7a2 2 0 1 1 4 0v3" />
  <line x1="3" y1="16" x2="21" y2="16" />
</svg>

                  <p>Bathrooms: 8</p>
                </div>

                <div className="area">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" />
  <path d="M3 9h6V3M15 21v-6h6" />
</svg>

                  <p>Area: 545m²</p>
                </div>

                <div className="floor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" />
  <line x1="4" y1="9" x2="20" y2="9" />
  <line x1="4" y1="15" x2="20" y2="15" />
</svg>

                  <p>Floor: 3</p>
                </div>

                <div className="parking">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
  <line x1="6" y1="8" x2="12" y2="8" />
  <line x1="6" y1="3" x2="6" y2="21" />
</svg>

                  <p>Parking: 6 spots</p>
                </div>
              </div>
              <div className="visitButton">
                <button className="visit">Schedule a visit</button>
              </div>
            </div>
          </div>
          <div className="card">
            <img src="../images/property-05.jpg" alt="" />

            <div className="cardContent">
              <div className="label d-flex justify-content-between align-items-center">
                <h2>Luxury Villa</h2>
                <p>$925.600 </p>
              </div>

              <div className="address">
                <p>34 Beach Street Miami, OR 42680</p>
              </div>
              <div className="details">
                <div className="bed-room">
                  <i>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 7v10M21 7v10M3 14h18M7 7v7M17 7v7" />
                    </svg>
                  </i>
                  <p>Bedrooms: 8</p>
                </div>

                <div className="bath-room">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="10" width="18" height="6" rx="2" />
  <path d="M7 10V7a2 2 0 1 1 4 0v3" />
  <line x1="3" y1="16" x2="21" y2="16" />
</svg>

                  <p>Bathrooms: 8</p>
                </div>

                <div className="area">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" />
  <path d="M3 9h6V3M15 21v-6h6" />
</svg>

                  <p>Area: 545m²</p>
                </div>

                <div className="floor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" />
  <line x1="4" y1="9" x2="20" y2="9" />
  <line x1="4" y1="15" x2="20" y2="15" />
</svg>

                  <p>Floor: 3</p>
                </div>

                <div className="parking">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
  <line x1="6" y1="8" x2="12" y2="8" />
  <line x1="6" y1="3" x2="6" y2="21" />
</svg>

                  <p>Parking: 6 spots</p>
                </div>
              </div>
              <div className="visitButton">
                <button className="visit">Schedule a visit</button>
              </div>
            </div>
          </div>
          <div className="card">
            <img src="../images/property-06.jpg" alt="" />

            <div className="cardContent">
              <div className="label d-flex justify-content-between align-items-center">
                <h2>Luxury Villa</h2>
                <p>$450.000</p>
              </div>

              <div className="address">
                <p>22 New Street Portland, OR 16540</p>
              </div>
              <div className="details">
                <div className="bed-room">
                  <i>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      stroke="black"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 7v10M21 7v10M3 14h18M7 7v7M17 7v7" />
                    </svg>
                  </i>
                  <p>Bedrooms: 8</p>
                </div>

                <div className="bath-room">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="10" width="18" height="6" rx="2" />
  <path d="M7 10V7a2 2 0 1 1 4 0v3" />
  <line x1="3" y1="16" x2="21" y2="16" />
</svg>

                  <p>Bathrooms: 8</p>
                </div>

                <div className="area">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="3" y="3" width="18" height="18" />
  <path d="M3 9h6V3M15 21v-6h6" />
</svg>

                  <p>Area: 545m²</p>
                </div>

                <div className="floor">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="4" y="3" width="16" height="18" />
  <line x1="4" y1="9" x2="20" y2="9" />
  <line x1="4" y1="15" x2="20" y2="15" />
</svg>

                  <p>Floor: 3</p>
                </div>

                <div className="parking">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M6 3h6a5 5 0 0 1 0 10H6z" />
  <line x1="6" y1="8" x2="12" y2="8" />
  <line x1="6" y1="3" x2="6" y2="21" />
</svg>

                  <p>Parking: 6 spots</p>
                </div>
              </div>
              <div className="visitButton">
                <button className="visit">Schedule a visit</button>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* <Footer /> */}
      
    </>
  );
};

export default Home;
