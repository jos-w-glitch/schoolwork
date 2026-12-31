function rate(stars) {
    let h = document.getElementById("text");
    let img = document.getElementById("img");
    let newscore = document.getElementById("fixed-score");

    for (let i = 1; i <= 5; i++) {
        const star = document.getElementById(i);
        if (i <= stars) {
            star.classList.add("checked");
        } else {
            star.classList.remove("checked");
        }
    }

    if (stars === 1) {
        img.src = "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://cloudfront-us-east-1.images.arcpublishing.com/wapo/WZEUY7Q6GMI6ZPVIGCHKCNCZJ4.jpg&w=1440";
        h.textContent = "are you sure?";
        newscore.style.visibility = "visible";
    } else if (stars <= 3) {
        img.src = "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://cloudfront-us-east-1.images.arcpublishing.com/wapo/WZEUY7Q6GMI6ZPVIGCHKCNCZJ4.jpg&w=1440";
        h.textContent = "are you sure?";
        newscore.style.visibility = "hidden";
    } else {
        img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVifPgf_AhH-5qZleB5Qyrl4MJBvTkRq2_cpfaLGc4F2QX79g3AGyGIhI&s=10";
        h.textContent = "that's what i thought!";
        newscore.style.visibility = "hidden";
    }
}
