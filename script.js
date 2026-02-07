

  const noButton = document.getElementById("no");
  const yesButton = document.getElementById("yes");
  const container = document.querySelector(".container");
  const gif = document.getElementById("gif");

  const headings = document.getElementsByTagName("h1");
 
  let yesScale = 1;
  let noSpacing = 1;
  let headingSpacing = 1;

  let noCount = 0;

  noButton.addEventListener("click", () => {
    const maxX = container.clientWidth - noButton.offsetWidth;
    const maxY = container.clientHeight - noButton.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;


    noButton.style.left = `${randomX}px`;
    noButton.style.top = `${randomY}px`;

    // ✅ increment first
    noCount++;

   // ✅ change text based on click count
    if (noCount === 1) {
      noButton.textContent = "Are you sure?";
    } else if (noCount === 2) {
      noButton.textContent = "Are you really sure??";
    } else if (noCount === 3) {
      noButton.textContent = "I'll be really sad 😢";
    } else {
      noButton.textContent = "Please click yes D:";
    }

  console.log("noCount:", noCount);

    yesScale += 0.5;
    yesButton.style.transform = `scale(${yesScale})`;

    noSpacing += 10;
    noButton.style.transform = `translateX(${noSpacing}px)`;

  });

  yesButton.addEventListener("click", () => {
  container.innerHTML = `
    <h1>Yayyyy! 🎉🎉</h1>
    <h2>I admire the resistance… but I admire the yes more 💖</h2>
  `;

  gif.src = "imgs/bunny3Original.gif";

  document.body.style.backgroundColor = "#ffffff";

});

