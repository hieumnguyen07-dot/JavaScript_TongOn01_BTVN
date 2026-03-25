let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

const songTable = document.getElementById("songTable");
const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
const searchInput = document.getElementById("search");

function renderSongs(data = songs) {
    songTable.innerHTML = "";
    data.forEach((song) => {
        songTable.innerHTML += `
            <tr>
                <td>${song.id}</td>
                <td>${song.title}</td>
                <td>${song.artist}</td>
                <td>
                    <button class="btn-edit" onclick="editSong(${song.id})">Sửa</button>
                    <button class="btn-delete" onclick="deleteSong(${song.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

function handleSubmit() {
    const title = titleInput.value.trim();
    const artist = artistInput.value.trim();

    if (!title || !artist) {
        alert("Please enter all the required information!");
        return;
    }

    if (editId === null) {
        const newSong = {
            id: songs.length > 0 ? songs[songs.length - 1].id + 1 : 1,
            title: title,
            artist: artist
        };
        songs.push(newSong);
    } else {
        const index = songs.findIndex(s => s.id === editId);
        songs[index].title = title;
        songs[index].artist = artist;
        resetForm();
    }

    saveAndRender();
}

function editSong(id) {
    const song = songs.find(s => s.id === id);
    if (song) {
        titleInput.value = song.title;
        artistInput.value = song.artist;
        editId = id;


        formTitle.innerHTML = "🎵 Sửa bài hát";
        submitBtn.innerText = "Cập nhật";
        submitBtn.style.backgroundColor = "#ffa500";
    }
}

function deleteSong(id) {
    if (confirm("Do you want to delete this song?")) {
        songs = songs.filter(song => song.id !== id);
        saveAndRender();
    }
}

function searchSong() {
    const keyword = searchInput.value.toLowerCase();
    const filteredSongs = songs.filter(song => 
        song.title.toLowerCase().includes(keyword)
    );
    renderSongs(filteredSongs);
}

function saveAndRender() {
    localStorage.setItem("songs", JSON.stringify(songs));
    renderSongs();
}

renderSongs();