addEventListener("DOMContentLoaded", async function(){
    this.document.querySelector("#deleteBtn").addEventListener("click", deleteSong)
    getAllSongs()
})

async function getAllSongs(){
    const response = await fetch("http://localhost:3000/api/songs")
    if(response.ok){
        const songs = await response.json()
        let html = ""
        for(let song of songs){
            html += ' <option value="${song._id}">${song.title}</option>'
        }
    }
    document.querySelector("#songDropDown")
