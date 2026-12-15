import { useState } from "react";
import background from "@/assets/main-menu/minecraft-day.png";
import nightBackground from "@/assets/main-menu/minecraft-night.png";
import style from "./MainMenu.module.css";
import MenuLink from "@/components/menuLink/MenuLink";
import title from "@/assets/main-menu/title.png";
import sun from "@/assets/main-menu/sun2-icon.png"
import moon from "@/assets/main-menu/moon2-icon.png"
import paper from "@/assets/main-menu/resume-icon.png"
import { splashTexts } from "@/data/splashTexts";

export default function MainMenu(){

    const [isNight, setIsNight] = useState(false);
    const [splash] = useState(selectSplash)

    function selectSplash(){
        return splashTexts[Math.floor(Math.random() * splashTexts.length)]
    }

    return(<main 
        className={style["main-menu"]}
        style={{backgroundImage:`url(${isNight ? nightBackground : background})`}}>
        <h1 className={style.title}>
            <img src={title} alt="Mattias Gonzales: Software Engineer"/>
            <span className={style.splash}>{splash}</span>
        </h1>

        <nav className={style.menu} aria-label="Main Menu">
            <MenuLink label="About Me" to="/about"/>
            <MenuLink label="Projects" to="/projects"/>
            <MenuLink label="Experience" to="/experience"/>

            <div className={style["bottom-row"]}>
                <a 
                    className={`${style["icon-button"]} ${style["resume-button"]}`}
                    href="/resume"
                    aria-label="View resume"
                >
                    <img src={paper} alt=""/>
                </a>

                <MenuLink label="Settings" to="/settings"/>
                <MenuLink label="Contact Me" to="/contact"/>

                <button
                    type="button"
                    onClick={() => setIsNight(!isNight)}
                    className={`${style["icon-button"]} ${style["theme-toggle"]}`}
                    aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
                    aria-pressed={isNight}>
                        <img src={isNight ? sun : moon} alt=""/>
                </button>
            </div>
            

        </nav>

        <footer className={style.footer}>
            <p>Built with React + TypeScript · v1.0</p>
            
            <p>
                Not an official Minecraft website.
                <br />
                Not approved by or associated with Mojang or Microsoft.
            </p>
        </footer>
        
    </main>);
}