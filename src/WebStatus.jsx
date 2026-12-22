import './index.css';
import { useState } from "react";
import Play from './components/Play';
import Pause from "./components/Pause";
import Share from "./components/Share";

const imageUrl = url => `url(${JSON.stringify(url)})`;

const WebStatus = ({
    imgs,
    interval = 3000,
    useImageAsBackground = true,
    backgroundColor,
    backgroundImage,
    onShare,
    titleClass,
    titleStyle,
    subTitleClass,
    subTitleStyle
}) => {
    const [activeImgIndex, setActiveImgIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false); // true=`play` || false=`pause`

    if (activeImgIndex > 0 && activeImgIndex >= (imgs?.length ?? 0)) {
        setActiveImgIndex(0);
        return null;
    }

    if (!imgs?.length) return null;

    const { img, title, subtitle } = imgs[activeImgIndex];
    const TOTAL_TIME_BAR = imgs.length;
    const TIME_BAR_WIDTH = 100 / TOTAL_TIME_BAR;
    const TIME_TO_CHANGE = interval;

    const handleShare = async () => {
        if (onShare) return onShare(img, activeImgIndex);

        const url = window.location.href;
        if (navigator.share) {
            try {
                await navigator.share({ title: title || document.title, url });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }
        window.prompt("Copy story link", url);
    };


    return (
        <section className="react-webstatus" style={
            useImageAsBackground ? {
                backgroundImage: imageUrl(img),
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat"
            } : {
                backgroundColor,
                backgroundImage: backgroundImage ? imageUrl(backgroundImage) : undefined,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat"
            }
        }>
            <div className="main__area">
                <button type="button" aria-label="Previous story"
                    className="left__btn"
                    onClick={() => {
                        setActiveImgIndex(pv => Math.max(0, pv - 1));
                    }}
                ></button>

                <div className="story__box" style={{
                    backgroundImage: imageUrl(img),
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat"
                }}
                >
                    <div className="time__bar__parent">
                        {
                            imgs.map((t, i) => {
                                return (
                                    <div className="time__bar" key={i}
                                        style={{
                                            width: `${TIME_BAR_WIDTH}%`
                                        }}
                                    >
                                        <div
                                            className={i === activeImgIndex ? "time__bar__runner active" :
                                                i < activeImgIndex ? "time__bar__runner completed" : "time__bar__runner"}
                                            style={{
                                                animationDuration: `${TIME_TO_CHANGE}ms`,
                                                animationPlayState: isPaused ? "paused" : "running"
                                            }}
                                            onAnimationEnd={() => {
                                                setActiveImgIndex(pv => {
                                                    if (pv < (TOTAL_TIME_BAR - 1)) {
                                                        return pv + 1;
                                                    } else if (pv === (TOTAL_TIME_BAR - 1)) {
                                                        return 0;
                                                    }
                                                })
                                            }}
                                        />
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className="action__btn">
                        <button className="play__pause__icon"
                            type="button"
                            aria-label={isPaused ? "Play story" : "Pause story"}
                            onClick={() => setIsPaused(paused => !paused)}
                        >
                            {isPaused ? <Play /> : <Pause />}
                        </button>
                        <button className="share__icon" type="button" aria-label="Share story"
                            onClick={handleShare}>
                            <Share />
                        </button>
                    </div>

                    {
                        (title || subtitle) && (
                            <div className="credit__area">
                                <h1
                                    style={{ ...titleStyle }}
                                    className={titleClass}
                                >{title}</h1>

                                <p
                                    style={{ ...subTitleStyle }}
                                    className={subTitleClass}
                                >{subtitle}</p>
                            </div>
                        )
                    }

                </div>

                <button type="button" aria-label="Next story"
                    className="right__btn"
                    onClick={() => {
                        setActiveImgIndex(pv => {
                            if (pv < (TOTAL_TIME_BAR - 1)) {
                                return pv + 1;
                            } else {
                                return 0;
                            }
                        })
                    }}
                ></button>
            </div>
        </section>
    )
}

export default WebStatus;
