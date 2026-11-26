
function showPage(pageId) {

    const nextPage = document.getElementById(pageId);

    if (!nextPage) return;

    // Stop music on other pages.

    document.querySelectorAll(".music-player iframe")
        .forEach(player => {

            if (!nextPage.contains(player)) {
                player.removeAttribute("src");
            }

        });

    // Stop and reset all videos.

    document.querySelectorAll(".page video")
        .forEach(video => {

            video.pause();

            if (video.readyState > 0) {
                video.currentTime = 0;
            }

        });

    // Hide all music players.

    document.querySelectorAll(".hidden-player")
        .forEach(player => {
            player.classList.remove("revealed");
        });

    // Reset cover buttons.

    document.querySelectorAll(".cover-button")
        .forEach(button => {

            button.setAttribute("aria-expanded", "false");
            button.querySelector(".cover-play").textContent = "▶";

        });

    // Switch pages.

    document.querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });

    nextPage.classList.add("active");

    // Restore Bandcamp if returning to Track 01.

    if (pageId === "dedications" || pageId === "opening") {

        const bandcamp = document.querySelector(
            ".bandcamp-player iframe"
        );

        if (!bandcamp.getAttribute("src")) {

            bandcamp.src =
                "https://bandcamp.com/EmbeddedPlayer/album=3437682016/size=large/bgcol=333333/linkcol=c5a4e8/artwork=none/tracklist=false/track=333310770/transparent=true/";

        }

    }

    // Play the Neu Roses looping video.

    nextPage.querySelectorAll("video")
        .forEach(video => {

            video.muted = true;

            video.play().catch(error => {
                console.log("Video playback:", error);
            });

        });

    window.scrollTo(0, 0);

}


function beginListening() {

    showPage("dedications");

}


function revealPlayer(button) {

    const player = button.nextElementSibling;
    const iframe = player.querySelector("iframe");

    const revealed = player.classList.toggle("revealed");

    button.setAttribute("aria-expanded", revealed);

    if (revealed) {

        if (!iframe.getAttribute("src")) {

            iframe.src = iframe.dataset.src ||
                "https://bandcamp.com/EmbeddedPlayer/album=3437682016/size=large/bgcol=333333/linkcol=c5a4e8/artwork=none/tracklist=false/track=333310770/transparent=true/";

        }

    } else {

        iframe.removeAttribute("src");

    }

    button.querySelector(".cover-play").textContent =
        revealed ? "−" : "▶";

}

