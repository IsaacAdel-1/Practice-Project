backgroundImage: `url(/undraw_website-builder_4go7.svg)`
import './OurPortfolio.css'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Card from 'react-bootstrap/Card';
import video from '../videos/26170 Woodlyn Dr Bonita Springs AVARIS.mp4'

import { FaRegCheckCircle, FaVideo, FaMusic, FaCalendarAlt, FaBookOpen, FaPrint, FaPlayCircle } from "react-icons/fa";
import { useState, useEffect ,useRef} from 'react';
import VideoPlayer from './VideoPlayer';

const OurPortfolio = () => {
    const [activeType, setActiveType] = useState('all')
    const [activeVideo, setActiveVideo] = useState('')
    const [showVideo, setShowVideo] = useState(false)
    const [shuffled, setShuffled] = useState(0)
    const [arrayUsed, setArrayUsed] = useState([0])
    const [lastIndex, setLastIndex] = useState(4)
    const [loadProjects, setLoadProjects] = useState(false)
    const sectionRef = useRef(null)
    const portfolioItems = [
        {
            id: 1,
            title: "Corporate Video",
            category: "corporate",
            description: "Professional corporate branding video.",
            className: "videoTypeCard Corporate corporate",
            videoURL: '../videos/2.Zach HSB2.mp4'
        },
        {
            id: 2,
            title: "Commercial Ad",
            category: "commercial",
            description: "Creative ad for new product.",
            className: "videoTypeCard Commercial commercial",
            videoURL: '../videos/2-5005 spanish oaks.mp4'
        },
        {
            id: 3,
            title: "Musical Video",
            category: "musical",
            description: "Energetic high-quality music video.",
            className: "videoTypeCard musicVideos musical",
            videoURL: '../videos/3-13858 N Boulder Park Ln.mp4'
        },
        {
            id: 4,
            title: "Generic Video",
            category: "general",
            description: "Simple project with clean layout.",
            className: "videoTypeCard general",
            videoURL: '../videos/4-Video fe3.mp4'
        },
        {
            id: 5,
            title: "Another Project",
            category: "corporate",
            description: "Elegant design with smooth visuals.",
            className: "videoTypeCard Corporate corporate",
            videoURL: '../videos/2929 kassarine.mp4'
        },
        {
            id: 6,
            title: "Last One",
            category: "commercial",
            description: "Bold, modern, eye-catching promo.",
            className: "videoTypeCard Commercial commercial",
            videoURL: '../videos/26170 Woodlyn Dr Bonita Springs AVARIS.mp4'
        },

        // ✅ العناصر الجديدة:

        {
            id: 7,
            title: "Promo Commercial",
            category: "commercial",
            description: "Stylish and sleek commercial video.",
            className: "videoTypeCard Commercial commercial",
            videoURL: '../videos/1414 donhill.mp4'
        },
        {
            id: 8,
            title: "Company Overview",
            category: "corporate",
            description: "Overview video for brand awareness.",
            className: "videoTypeCard Corporate corporate",
            videoURL: '../videos/26170 Woodlyn Dr Bonita Springs AVARIS.mp4'
        },
        {
            id: 9,
            title: "Music Session",
            category: "musical",
            description: "Live music video with raw vibe.",
            className: "videoTypeCard musicVideos musical",
            videoURL: '../videos/2929 kassarine.mp4'
        },
        {
            id: 10,
            title: "Behind The Scenes",
            category: "documentary",
            description: "Documenting production day-to-day.",
            className: "videoTypeCard Documentary documentary",
            videoURL: '../videos/3-13858 N Boulder Park Ln.mp4'
        },
        {
            id: 11,
            title: "Product Launch Ad",
            category: "commercial",
            description: "Launch ad with bold visuals.",
            className: "videoTypeCard Commercial commercial",
            videoURL: '../videos/3-13858 N Boulder Park Ln.mp4'
        },
        {
            id: 12,
            title: "Creative Documentary",
            category: "documentary",
            description: "Insightful mini-doc storytelling.",
            className: "videoTypeCard Documentary documentary",
            videoURL: '../videos/3-13858 N Boulder Park Ln.mp4'
        }
    ];
    const IconComponents = {
        FaVideo: FaVideo,
        FaMusic: FaMusic,
        FaCalendarAlt: FaCalendarAlt,
        FaBookOpen: FaBookOpen,
        FaPrint: FaPrint,
        FaPlayCircle: FaPlayCircle
        // مش لازم تضيف FaRegCheckCircle هنا لأنك بتستخدمها مباشرة
    };
    const videoEditingServices = [
        {
            key: "commercial_editing",
            title: "Commercial Editing",
            logo: "FaVideo",
            description: "Transform your product footage into compelling commercials that drive engagement and conversions.",
            features: [
                { key: "product_showcases", label: "Product showcases" },
                { key: "brand_storytelling", label: "Brand storytelling" },
                { key: "social_media_ads", label: "Social media ads" }
            ]
        },
        {
            key: "music_video_production",
            title: "Music Video Production",
            logo: "FaMusic",
            description: "Create visually stunning music videos that capture the essence of your music and engage your audience.",
            features: [
                { key: "concept_development", label: "Concept development" },
                { key: "visual_effects", label: "Visual effects" },
                { key: "color_grading", label: "Color grading" }
            ]
        },
        {
            key: "corporate_video",
            title: "Corporate Video",
            logo: "FaCalendarAlt",
            description: "Professional corporate videos that effectively communicate your brand message and values.",
            features: [
                { key: "company_profiles", label: "Company profiles" },
                { key: "training_materials", label: "Training materials" },
                { key: "event_coverage", label: "Event coverage" }
            ]
        },
        {
            key: "documentary_editing",
            title: "Documentary Editing",
            logo: "FaBookOpen",
            description: "Craft compelling narratives that inform, educate, and inspire your audience.",
            features: [
                { key: "story_development", label: "Story development" },
                { key: "interview_editing", label: "Interview editing" },
                { key: "archival_integration", label: "Archival integration" }
            ]
        },
        {
            key: "motion_graphics",
            title: "Motion Graphics",
            logo: "FaPrint",
            description: "Enhance your videos with dynamic motion graphics that elevate your visual storytelling.",
            features: [
                { key: "2d_animations", label: "2D animations" },
                { key: "title_sequences", label: "Title sequences" },
                { key: "infographics", label: "Infographics" }
            ]
        },
        {
            key: "social_media_content",
            title: "Social Media Content",
            logo: "FaPlayCircle",
            description: "Create engaging short-form video content optimized for social media platforms.",
            features: [
                { key: "tiktok_reels", label: "TikTok/Reels" },
                { key: "youtube_content", label: "YouTube content" },
                { key: "ad_campaigns", label: "Ad campaigns" }
            ]
        }
    ];

    console.log(videoEditingServices);


    useEffect(() => {
        const ShuffledArray = [...portfolioItems];
        for (let i = ShuffledArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [ShuffledArray[i], ShuffledArray[j]] = [ShuffledArray[j], ShuffledArray[i]];
        }
        setArrayUsed(ShuffledArray);
    }, []); // بدون dependencies عشان يشتغل مرة واحدة عند تحميل الكومبوننت

    // ✅ ده الـ useEffect اللي هيخلي الـ setInterval يشوف أحدث قيمة لـ arrayUsed
    useEffect(() => {

        console.log("arrayUsed داخل setInterval:", arrayUsed);


        // ✅ مهم جداً: تنظيف الـ interval لما الكومبوننت يتعمل له unmount أو الـ dependencies تتغير

    }, [arrayUsed]); // ✅ حط arrayUsed هنا كـ dependency عشان الـ interval يتعاد لما arrayUsed تتغير




    const handleShowingVideo = (url) => {
        setActiveVideo(url);
        setShowVideo(true);
    };

    const outVideo = () => {
        setShowVideo(false);
        setActiveVideo('');
    };

    const handleToggleShowMore = () => {
        setLastIndex(prevIndex => prevIndex == 12 ? 4 : 12)
        if(lastIndex == 12 && sectionRef.current){
           sectionRef.current.scrollIntoView({
              behavior: 'smooth',
              block : 'start'
           })
        }
        // setLoadProjects(!loadProjects)
    }

    const types = ['all', 'Commercial', 'musicVideos', 'Corporate', 'Documentary'];
    return (
        <section className="OurPortfolio" >
            <svg width="100%" height="100" viewBox="0 0 2000 100" className="stretchedWave">
                <path d="M0 50
                                  c500 -40, 500 -40, 1000 0
                                  s500 40, 1000 0
                                  V100
                                  H0
                                  Z" fill="#111a2d" />
            </svg>

            <section className="our-portfolio" ref={sectionRef}>
                <div className="portfolio-text">
                    <h2>OUR PORTFOLIO</h2>
                    <p>
                        Explore our diverse collection of video projects that showcase our expertise and creativity
                    </p>
                </div>

                <div className="video-types">
                    {types.map((type) => (
                        <button
                            key={type}
                            className={`btn-type ${activeType === type ? 'active' : ''}`}
                            onClick={() => setActiveType(type)}
                        >
                            {type === 'all' ? 'All' : type}
                        </button>
                    ))}
                </div>

                <div className="cards-grid">
                    {(activeType === 'all'
                        ? portfolioItems.slice(0, lastIndex)
                        : portfolioItems.filter((item) => item.className.includes(activeType))
                    ).map((item) => (
                        <Card className={`card-item ${item.className}`} key={item.id}>
                            <Card.Body className="card-body Card-Body">
                                <Card.Title>{item.title}</Card.Title>
                                <Card.Text>{item.description}</Card.Text>
                                <button
                                    className="btn-project"
                                    onClick={() => handleShowingVideo(item.videoURL)}
                                >
                                    View Project
                                </button>
                            </Card.Body>
                        </Card>
                    ))}
                </div>

                {showVideo && (
                    <div className="video-overlay" onClick={outVideo}>
                        <Card className="video-card" onClick={(e) => e.stopPropagation()}>
                            <VideoPlayer COLOR="#fff" URL={activeVideo} />
                            <Card.Body>
                                <Card.Text className="video-text">
                                    Some quick example text to build on the card title and make up the bulk of the card's content.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </div>
                )}
                <div className="loadProjects">
                    <button onClick={() => { handleToggleShowMore() ;}} className='MoreORLessProjects'>
                        {lastIndex == 4 ? "Load More Projects" : "Show Less Projects"}
                    </button>
                </div>
            </section>





            <section className='Services'>
                <div className="heads">
                    <h2>Our Services</h2>
                    <h3>We offer comprehensive video editing solutions tailored to your specific needs</h3>
                </div>

                <div className="ServicesCards">
                    {videoEditingServices
                        .map((item) => {
                            const Icon = IconComponents[item.logo]
                            return (

                                <Card key={item.key} className='ServicesCard'>
                                    <Card.Body >
                                        <p className='ServicesIcon'> {Icon && <Icon size={40} />}</p>
                                        <Card.Title className="ScardTitle ">{item.title}</Card.Title>
                                        <Card.Text className="ScardText">{item.description}</Card.Text>

                                        <ul className="ScardText">

                                            {item.features.map((feature) => {
                                                return (
                                                    <li ><span style={{ marginRight: "10px", color: "green", fontSize: '16px' }} ><FaRegCheckCircle /></span>{feature.label}</li>
                                                )

                                            })}

                                        </ul>

                                    </Card.Body>
                                </Card>
                            )
                        })}
                </div>
            </section>


            <section className='aboutUs2'>

                <div className="AboutUs">
                    <div className="MetricsImage">
                        <img src="/undraw_metrics_5v8d.svg" alt="" />

                    </div>

                    <div className="text">
                        <div className="Label2">
                            <h2>About Avaris</h2>

                        </div>

                        <div className="paragraph">
                            <p>
                                Founded in 2015, Avaris is a team of passionate video editors, motion graphics artists,
                                and storytellers dedicated to helping brands and creators bring their vision to life
                                through compelling visual content.
                            </p>
                            <p>
                                With over 500 successful projects completed for clients ranging from startups to Fortune 500 companies,
                                our team combines technical expertise with creative vision to deliver exceptional results that exceed expectations."
                            </p>
                        </div>

                        <div className="Metrics">


                            <div className="stat-item">
                                <p className="stat-number">500+</p>
                                <p className="stat-description">Projects Completed</p>
                            </div>

                            <div className="stat-item">
                                <p className="stat-number">50+</p>
                                <p className="stat-description">Happy Clients</p>
                            </div>

                            <div className="stat-item">
                                <p className="stat-number">15+</p>
                                <p className="stat-description">Industry Awards</p>
                            </div>

                            <div className="stat-item">
                                <p className="stat-number">8+</p>
                                <p className="stat-description">Years Experience</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="aboutUsButton mt-5">
                    <button>
                        Know Us More
                    </button>
                </div>
            </section>


            <section className='MeetOurTeam'>
                <div className="head">
                    <h2>Meet Our Team</h2>
                    <p>The creative minds behind our exceptional video editing services.</p>
                </div>

                <div className="carousel" >
                    <div id="carouselExampleDark" className="carousel carousel-light slide">
                        <div className="carousel-indicators">
                            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
                            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button>
                            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="3" aria-label="Slide 4"></button>
                            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="4" aria-label="Slide 5"></button>
                            <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="5" aria-label="Slide 6"></button>
                        </div>
                        <div className="carousel-inner">
                            <div className="carousel-item active" data-bs-interval="10000">
                                <img src="./images/person1.jpg" className="d-block" alt="..." />
                                <div className="carousel-caption d-none d-md-block">
                                    <h5>First slide label</h5>
                                    <p>Some representative placeholder content for the first slide.</p>
                                </div>
                            </div>
                            <div className="carousel-item" data-bs-interval="10000">
                                <img src="./images/person2.jpg" className="d-block " alt="..." />
                                <div className="carousel-caption d-none d-md-block">
                                    <h5>First slide label</h5>
                                    <p>Some representative placeholder content for the first slide.</p>
                                </div>
                            </div>
                            <div className="carousel-item " data-bs-interval="10000">
                                <img src="./images/person3.jpg" className="d-block " alt="..." />
                                <div className="carousel-caption d-none d-md-block">
                                    <h5>First slide label</h5>
                                    <p>Some representative placeholder content for the first slide.</p>
                                </div>
                            </div>
                            <div className="carousel-item " data-bs-interval="10000">
                                <img src="./images/person4.jpg" className="d-block " alt="..." />
                                <div className="carousel-caption d-none d-md-block">
                                    <h5>First slide label</h5>
                                    <p>Some representative placeholder content for the first slide.</p>
                                </div>
                            </div>
                            <div className="carousel-item" data-bs-interval="2000">
                                <img src="./images/person5.jpg" className="d-block " alt="..." />
                                <div className="carousel-caption d-none d-md-block">
                                    <h5>Second slide label</h5>
                                    <p>Some representative placeholder content for the second slide.</p>
                                </div>
                            </div>
                            <div className="carousel-item">
                                <img src="./images/person6.jpg" className="d-block " alt="..." />
                                <div className="carousel-caption d-none d-md-block">
                                    <h5>Third slide label</h5>
                                    <p>Some representative placeholder content for the third slide.</p>
                                </div>
                            </div>
                        </div>
                        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Previous</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>
                </div>
            </section>
        </section>


    )
}

export default OurPortfolio;