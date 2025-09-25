var marqueeWrap = document.getElementById("marquee-wrap");

var marqueeText = document.createElement("div");
marqueeText.className = "marquee-text-item";
marqueeText.innerText = "Connect my LinkedIn";

var marqueeImg = document.createElement("img");
marqueeImg.src = "assets/linkedin-logo.png";
marqueeImg.loading = "eager";
marqueeImg.alt = "";
marqueeImg.style = `width: 18px; height: 18px; object-fit: contain`;

var marqueeImgWrap = document.createElement("div");
marqueeImgWrap.className = "marquee-img-item";
marqueeImgWrap.appendChild(marqueeImg);

for (let i = 0; i < 17; i++) {
  var marqueeContent = document.createElement("div");
  marqueeContent.className = "marquee-content";

  marqueeContent.appendChild(marqueeText.cloneNode(true));
  marqueeContent.appendChild(marqueeImgWrap.cloneNode(true));

  marqueeWrap.appendChild(marqueeContent);
}