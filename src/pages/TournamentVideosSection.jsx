import React, { useRef, useState } from "react";

function TournamentVideosSection() {

  const MAX_VIDEOS = 3;

  const [videos, setVideos] = useState([]);
  const fileInputRef = useRef(null);
  const replaceIndexRef = useRef(null);

  const handleUploadClick = () => {
    replaceIndexRef.current = null;
    fileInputRef.current.click();
  };

  const handleReplaceClick = (index) => {
    replaceIndexRef.current = index;
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {

    const file = e.target.files[0];
    if (!file) return;

    const videoData = {
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(1) + " MB",
    };

    if (replaceIndexRef.current !== null) {

      const updated = [...videos];

      URL.revokeObjectURL(updated[replaceIndexRef.current].url);

      updated[replaceIndexRef.current] = videoData;

      setVideos(updated);

    } else {

      if (videos.length >= MAX_VIDEOS) return;

      setVideos([...videos, videoData]);

    }

    e.target.value = "";

  };

  const handleDelete = (index) => {

    URL.revokeObjectURL(videos[index].url);

    const updated = videos.filter((_, i) => i !== index);

    setVideos(updated);

  };

  return (

    <div style={styles.card}>

      <h3>
        Tournament Videos ({videos.length}/{MAX_VIDEOS} uploaded)
      </h3>

      {videos.map((video, index) => (

        <div key={index} style={styles.videoItem}>

          <video src={video.url} width="70" height="50" />

          <div style={{ flex: 1 }}>
            <div>{video.name}</div>
            <div style={{ fontSize: 12 }}>{video.size}</div>
          </div>

          <button onClick={() => handleReplaceClick(index)}>🔄</button>

          <button onClick={() => handleDelete(index)}>🗑️</button>

        </div>

      ))}

      {videos.length < MAX_VIDEOS && (

        <div style={styles.uploadBox} onClick={handleUploadClick}>

          <div style={{ fontSize: 30 }}>＋</div>

          <div>Upload Video</div>

          <div style={{ fontSize: 12 }}>
            MP4, MOV (Max 100MB)
          </div>

        </div>

      )}

      <input
        type="file"
        accept="video/mp4,video/mov"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

    </div>

  );

}

const styles = {

  card: {
    width: 350,
    background: "#fff",
    padding: 20,
    borderRadius: 12,
  },

  videoItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: 10,
    marginBottom: 10,
    border: "1px solid #eee",
  },

  uploadBox: {
    border: "2px dashed #ccc",
    borderRadius: 10,
    padding: 25,
    textAlign: "center",
    cursor: "pointer",
  },

};

export default TournamentVideosSection;