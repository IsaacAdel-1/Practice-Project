import { useRef, React, useState, useEffect } from "react";
import { FaPlay,FaExpand ,FaRedoAlt ,FaUndoAlt ,FaPause} from "react-icons/fa";

import styles from './VideoPlayer.module.css';

const VideoPlayer = ({COLOR , URL}) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false)
    const [time, setTime] = useState(0)
    const [Duration, setDuration] = useState(0);
    const [active, setActive] = useState(false)
    const [speedVideoValue, setSpeedVideoValue] = useState(1);
    const [isFullScreen, setIsFullScreen] = useState(false)

// make the new video play when loading
// it's useful in OurPortfolio
    useEffect(()=>{
        const video = videoRef.current;
        video.play();
    if(!URL){
        video.pause();
        video.load();
    }
    },[URL])

     // Showing time of video
        useEffect(() => {
            const video = videoRef.current;
            if (video) {
                const handleTimeUpdate = () => setTime(video.currentTime);
                const handleLoadedMetadata = () => setDuration(video.duration);
    
                video.addEventListener("timeupdate", handleTimeUpdate);
                video.addEventListener("loadedmetadata", handleLoadedMetadata);
    
                return () => {
                    video.removeEventListener("timeupdate", handleTimeUpdate);
                    video.removeEventListener("loadedmetadata", handleLoadedMetadata);
                }
            };
        }, []);
        // End of Showing time of video
    
    
    
        // Showing list of speeds  
        const handleSpeedList = () => {
            setActive(!active);
            console.log(active)
        }
        // -- End of Showing list of speeds --
    
        // Choose The Video Speed
        useEffect(() => {
            const handleVideoSpeed = () => {
                videoRef.current.playbackRate = speedVideoValue;
            }
            handleVideoSpeed();
        }, [speedVideoValue])
        // -- End of Choose The Video Speed --
    
    
        // Play and Pause video
    
        useEffect(() => {
            const video = videoRef.current;
            const handlePlay = () => { setIsPlaying(true); console.log("Is Playing") };
            const handlePause = () => { setIsPlaying(false); console.log("Is paused") };
    
            video.addEventListener("play", handlePlay);
            video.addEventListener("pause", handlePause);
    
            return () => {
                video.removeEventListener("play", handlePlay);
                video.removeEventListener("pause", handlePause);
            };
        }, []);
        // End of Play and Pause video
    
    
        // Full Screen Function 
    
        const handleFullScreen = () => {
            if (!isFullScreen) {
                videoRef.current.requestFullscreen();
                setIsFullScreen(true)
            }
            else {
                videoRef.current.exitFullscreen();
                setIsFullScreen(false)
            }
        }
    return (
        <section className={`${styles.videoSection}`}>

            <div style={{ width: "900px", height: "500px" }} className={`${styles.videoContainer} bg-primary`}>
                <video ref={videoRef} src={URL} />
                <div className={`${styles.videoControlNav} `}>
                    <div className={styles.playerControls}>
                        {isPlaying ? (<button onClick={() => { videoRef.current.pause(); }} className={`${styles.trans}`} style={{color: COLOR}}> <FaPause /></button>) :
                            (<button onClick={() => { videoRef.current.play(); }} className={`${styles.trans}`} style={{color: COLOR}}> <FaPlay /></button>)}
                        <div className={`${styles.tenSeconds}`}>
                            <button onClick={() => { videoRef.current.currentTime -= 10 }} className={`${styles.trans} ${styles.minusTen}`} style={{color: COLOR}}><FaUndoAlt /></button>
                            <button onClick={() => { videoRef.current.currentTime += 10 }} className={`${styles.trans}`} style={{color: COLOR}}><FaRedoAlt /></button>
                        </div>
                    </div>

                    <div>
                        {/* {videoRef.current ?<p>{videoRef.current.currentTime} / {parseInt(videoRef.current.duration / 60)}:{parseInt(videoRef.current.duration % 60)}</p> : ""} */}
                        <div className={styles.duration} style={{color: COLOR}}>
                            {String(Math.floor(time)).padStart(2, "0")} / {parseInt(Duration / 60)}:{String(parseInt(Duration % 60)).padStart(2, '0')}
                        </div>

                    </div>

                    <div className={styles.controlSpeeds} style={{color: COLOR}}>
                        <div className={styles.controlSpeed} >
                            <button className={styles.speedButton} style={{color: COLOR}} onClick={() => { handleSpeedList() }}>playback speed {speedVideoValue} </button>
                            <ul className={active ? `${styles.speedList} ${styles.Active}` : styles.speedList} style={{color: COLOR}}>
                                <div className={styles.speedRange}>
                                    <div className={styles.screen}>{speedVideoValue}</div>
                                    <input type="range" min={.25} max={2} step={.05} onChange={(e) => { setSpeedVideoValue(e.target.value) }} />
                                </div>
                                <li onClick={(e) => { setSpeedVideoValue(parseFloat(e.target.innerHTML)) }}>2</li>
                                <li onClick={(e) => { setSpeedVideoValue(parseFloat(e.target.innerHTML)) }}>1.5</li>
                                <li onClick={(e) => { setSpeedVideoValue(parseFloat(e.target.innerHTML)) }}>1.25</li>
                                <li onClick={(e) => { setSpeedVideoValue(parseFloat(e.target.innerHTML)) }}>1</li>
                                <li onClick={(e) => { setSpeedVideoValue(parseFloat(e.target.innerHTML)) }}>.5</li>
                                <li onClick={(e) => { setSpeedVideoValue(parseFloat(e.target.innerHTML)) }}>.25</li>
                            </ul>
                        </div>

                        <div className={styles.expand} style={{color: COLOR}} onClick={() => { handleFullScreen() }}><FaExpand /></div></div>


                </div>
            </div>



        </section>
    )
}

export default VideoPlayer;