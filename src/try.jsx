// import { useEffect, useState } from "react"

// const FetchData = ()=>{




//   const [showModal, setShowModal] = useState(true);

//   const handleParentClick = () => {
//     setShowModal(false);
//   };

//   const handleChildClick = (e) => {
//     e.stopPropagation(); // بيمنع إن الكليك يوصل للـ parent
//     alert('تم الضغط على الـ div الابن!');
//   };

//   return (
//     <>
// <section className="ourPortfolio">
//                 <div className="portfolioText">
//                     <h2>OUR PORTFOLIO</h2>
//                     <p>Explore our diverse collection of video projects that showcase our expertise and creativity</p>
//                 </div>


//                 {/*   buttons to change type*/}
//                 <div className="videoTypes">
//                     <button
//                         className={${activeType === 'all' ? 'all ActiveType' : 'all'}}
//                         onClick={() => { setActiveType('all') }}>All</button>
//                     <button
//                         className={${activeType === 'Commercial' ? 'Commercial ActiveType' : 'Commercial'}}
//                         onClick={() => { setActiveType('Commercial') }}>Commercial</button>
//                     <button
//                         className={${activeType === 'musicVideos' ? 'musicVideos ActiveType' : 'musicVideos'}}
//                         onClick={() => { setActiveType('musicVideos') }}>Music Videos</button>
//                     <button
//                         className={${activeType === 'Corporate' ? 'Corporate ActiveType' : 'Corporate'}}
//                         onClick={() => { setActiveType('Corporate') }}>Corporate</button>
//                     <button
//                         className={${activeType === 'Documentary' ? 'Documentary ActiveType' : 'Documentary'}}
//                         onClick={() => { setActiveType('Documentary') }}>Documentary</button>
//                 </div>


//                 {/*  */}
//                 <div className="typesOfEditing">
//                     {activeType === "all"
//                         ? portfolioItems.slice(0, 12).map((item) => (
//                             <Card className={${item.className}} key={item.id}>
//                                 <Card.Body className="videoTypeCardBody">
//                                     <Card.Title className="cardTitle">{item.title}</Card.Title>
//                                     <Card.Text className="cardText">{item.description}</Card.Text>
//                                     <button
//                                         className="ProjectTypeButton"
//                                         onClick={() => {
//                                             handleShowingVideo(item.videoURL);
//                                             setShowVideo(true);
//                                         }}

//                                     >
//                                         View Project
//                                     </button>
//                                 </Card.Body>
//                             </Card>
//                         ))
//                         : portfolioItems
//                             .filter((item) => item.className.includes(activeType))
//                             .map((item) => (
//                                 <Card className={${item.className}} key={item.id}>
//                                     <Card.Body className="videoTypeCardBody">
//                                         <Card.Title className="cardTitle">{item.title}</Card.Title>
//                                         <Card.Text className="cardText">{item.description}</Card.Text>
//                                         <button
//                                             className="ProjectTypeButton"
//                                             onClick={() => {
//                                                 handleShowingVideo(item.videoURL);
//                                                 setShowVideo(true);
//                                             }}

//                                         >
//                                             View Project
//                                         </button>
//                                     </Card.Body>
//                                 </Card>
//                             ))}


//                 </div>
//                 {/* <div className="LoadProjectsDiv">
//                     <button className='loadProjects' style={activeType !== 'all' ? { display: "none" } : {}}

//                         onClick={() => { loadProjects == true ? setLastIndex(12) : setLastIndex(6); setLoadProjects(!loadProjects) }}
//                     >{loadProjects === true ? 'Load More Projects' : 'Show less'}</button>
//                 </div> */}
//                 <div className="activeVideo" style={{ display: showVideo ? "" : "none" }} onClick={() => { outVideo() }}>
//                     <Card className="activeVideoCard" 
                   
//                  >
//                         <VideoPlayer COLOR={'#fff'} URL={activeVideo} />
//                         <Card.Body>
//                             <Card.Text className="avtiveVideoText">
//                                 Some quick example text to build on the card title and make up the
//                                 bulk of the card's content.
//                             </Card.Text>
//                         </Card.Body>
//                     </Card>

//                 </div>
         
//   );




   
// }

// export default FetchData ;