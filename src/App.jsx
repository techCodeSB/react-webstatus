import WebStatus from './WebStatus'

const App = () => {
	const imgs = [
		{ img: "/test_img/1.png", title: "Story 1", subtitle: "titleStyle aur subTitleStyle se styling override kar sakte ho." },
		{ img: "/test_img/2.png", title: "Story 2", subtitle: "Photo 2 of 6" },
		{ img: "/test_img/3.png", title: "Story 3", subtitle: "Photo 3 of 6" },
		{ img: "/test_img/4.png", title: "Story 4", subtitle: "Photo 4 of 6" },
		{ img: "/test_img/5.png", title: "Story 5", subtitle: "Photo 5 of 6" },
		{ img: "/test_img/6.png", title: "Story 6", subtitle: "Photo 6 of 6" },
	]

	return (
		<div>
			<WebStatus
				imgs={imgs}
				interval={3000}
			/>
		</div>
	)
}

export default App
