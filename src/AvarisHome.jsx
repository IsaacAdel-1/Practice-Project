import { useRef, React, useState, useEffect } from "react";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
import { FaUndoAlt } from "react-icons/fa";
import { FaRedoAlt } from "react-icons/fa";
import { FaExpand } from "react-icons/fa";


import styles from './AvarisHome.module.css';
import AvarisNavbar from "./AvarisNavbar";
import VideoPlayer from "./VideoPlayer";
import OurPortfolio from "./OurPortfolio";



const AvarisHome = () => {
 
    return (
        <>
            <AvarisNavbar />

            <main className={styles.mainPart}>
                {/* Head Text */}
                <div className={styles.avarisHead}>
                    <h1 className={styles.headLabel}>
                        Bringing Your <span className={styles.vision}>Vision</span> to Life Through
                        Video
                    </h1>
                    <p className={styles.headParag}>
                        Professional video editing services that transform your raw footage
                        into compelling visual stories that captivate your audience.
                    </p>

                    <div className={styles.twoButtons}>
                        <button className={styles.viewWork}>View Our Work</button>
                        <button className={styles.getInTouch}>Get in Touch</button>
                    </div>
                </div>
        <VideoPlayer COLOR={'#fff'} URL ={"/videos/26170 Woodlyn Dr Bonita Springs AVARIS.mp4"}/>
             
            </main>

           <OurPortfolio/>
        </>
    );
};
export default AvarisHome;
