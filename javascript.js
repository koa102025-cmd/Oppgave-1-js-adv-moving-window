let posX = 0;
let posY = 0;

const div = document.querySelector("#div-move");

const arrowMove = 40;

document.addEventListener("keydown", (event) => {
	switch (event.key) {
		case "ArrowRight":
			event.preventDefault();
			posX += arrowMove;
			break;

		case "ArrowUp":
			event.preventDefault();
			posY -= arrowMove;
			break;

		case "ArrowLeft":
			event.preventDefault();
			posX -= arrowMove;
			break;

		case "ArrowDown":
			event.preventDefault();
			posY += arrowMove;
			break;

		default:
			return;
	}

	const maxX = window.innerWidth - div.offsetWidth;
	const maxY = window.innerHeight - div.offsetHeight;
	if (posX < 0) posX = 0;
	if (posY < 0) posY = 0;
	if (posX > maxX) posX = maxX;
	if (posY > maxY) posY = maxY;

	div.style.left = posX + "px";
	div.style.top = posY + "px";
});

document.addEventListener("click", (event) => {
	event.preventDefault();
	posX = event.clientX;
	posY = event.clientY;

	div.style.left = posX + "px";
	div.style.top = posY + "px";
});
