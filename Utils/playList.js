const fs = require('fs');

function writePlaylist(id, songs) {
    const data = {
      id,
      songs,
    };
    
    const path = '../Playlist';

    if (!fs.existsSync(path)) {
      fs.mkdirSync(path);
    }
    fs.writeFileSync(`../Playlist/${id}.json`, JSON.stringify(data, null, 2));
}

module.exports = { 
  writePlaylist 
}