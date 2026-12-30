    function rate(stars) {
      for (let i = 1; i <= 5; i++) {
        const star = document.getElementById(i);
        if (i <= stars) {
          star.classList.add("checked");
        } else {
          star.classList.remove("checked");
        }
      }
      if (stars <= 3) {
        img = document.getElementById("img")
        img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIrDTMm0LS-8_qTmdCniGp83hK8HtvbqRuWsNXMT2pFg&s=10"
      }
    }