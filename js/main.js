const videoURLs = [
    "yNN2PoilSp4",
    "-2e8SYmofZM",
    "gmRKv7n2If8",
    "mYfJxlgR2jw",
    "TbQm5doF_Uc"
];

const videoTitles = [
    "Ballerina",
    "Freaky Tales",
    "Cruella",
    "Luca",
    "Frozen"
]

const videoDescriptions = [
    "bla blarenina",
    "freaky bla bla",
    "cruel bla de bla",
    "lucbla bla",
    "koude vla bla bla"
]

function switchBigVideo(index) {
    const bigVideoIframe = document.getElementById('big_video');
    const videoURL = `https://www.youtube.com/embed/${videoURLs[index]}?autoplay=1`;
    bigVideoIframe.src = videoURL;

    const title = document.getElementById("title")
    const description = document.getElementById("description")

    title.textContent = videoTitles[index];
    description.textContent = videoDescriptions[index];
}