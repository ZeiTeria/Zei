const fs = require('fs');
const { DisTube } = require('distube');

const distube = new DisTube();

async function isValidYouTubeUrl(url) {
    try {
        await distube.isValidURL(url);
        return true;
    } catch (err) {
        return false;
    }
}

function addSongToPlayList(interaction, id, song) {
    const path = './Playlist';
    const playListFile = `${path}/${id}.json`;

    if (!fs.existsSync(path)) {
      fs.mkdirSync(path);
    }

    let playList;

    if (fs.existsSync(playListFile)) {
        playList = JSON.parse(fs.readFileSync(playListFile));
        if(playList.song.includes(song)){
            return interaction.reply({
                content: `${song} is already in your playlist!`,
                ephemeral: true,
            });
        }
        playList.song.push(song);
    } else {
        playList = {
            song: [song]
        };
    }

    fs.writeFileSync(`${playListFile}`, JSON.stringify(playList, null, 2));

    interaction.reply({
        content: `${interaction.client.emotes.success} | Done! Added ${song} to your playlist`,
        ephemeral: false,
    })
}

module.exports = { 
    addSongToPlayList,
    isValidYouTubeUrl,
}