import { useState } from "react";

const App = ({
	
}) => {
	const [activeImgIndex, setActiveImgIndex] = useState(0);
	const [isPaused, setIsPaused] = useState(false); // true=`play` || false=`pause`
	const imgs = [
		{ name: 'red', overlay: 'tomato' },
		{ name: 'gray', overlay: 'lightgray' },
		{ name: 'yellow', overlay: 'lightyellow' },
		{ name: 'blue', overlay: 'lightblue' },
		{ name: 'red', overlay: 'tomato' },
		{ name: 'gray', overlay: 'lightgray' },
		{ name: 'yellow', overlay: 'lightyellow' },
		{ name: 'blue', overlay: 'lightblue' },
		{ name: 'blue', overlay: 'lightblue' },
	];
	const TOTAL_TIME_BAR = imgs.length;
	const TIME_BAR_WIDTH = 100 / TOTAL_TIME_BAR;
	const TIME_TO_CHANGE = 3000;


	return (
		<main style={{ backgroundColor: imgs[activeImgIndex].overlay }}>
			<div className="main__area">
				<button className="left__btn"
					onClick={() => {
						setActiveImgIndex(pv => Math.max(0, pv - 1));
					}}
				></button>

				<div className="story__box" style={{ backgroundColor: imgs[activeImgIndex].name }}>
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
											className={`
												time__bar__runner 
												${i < activeImgIndex && `completed`}
												${i === activeImgIndex && `active`}
											`}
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
							onClick={() => {
								setIsPaused(!isPaused);
							}}
						>
							{isPaused ? "Play" : "Pause"}
						</button>
						<button className="share__icon"
							onClick={() => { }}
						>
							share
						</button>
					</div>

					{/* story image */}


					{/* Credit and other text area */}
					<div></div>
				</div>

				<button className="right__btn"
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
		</main>
	)
}

export default App;