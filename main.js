onload = () =>{
        document.body.classList.remove("container");
};
        // supaya musik tetap jalan (karena browser kadang blok autoplay)
        document.addEventListener("click", function () {
            document.getElementById("music").play();
        }, { once: true });