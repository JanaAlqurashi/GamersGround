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
      URL.revokeObjectURL(updated[replaceIndexRef.current]?.url);
      updated[replaceIndexRef.current] = videoData;
      setVideos(updated);
    } else {
      if (videos.length >= MAX_VIDEOS) return;
      setVideos([...videos, videoData]);
    }

    e.target.value = "";
  };

  const handleDelete = (index) => {
    URL.revokeObjectURL(videos[index]?.url);
    setVideos(videos.filter((_, i) => i !== index));
  };

  return (
  <div className="bg-neutral-100 p-6 rounded-2xl space-y-4 shadow-md max-w-md">

  <h1 className="text-lg font-semibold">
    Tournament Videos ({videos.length}/{MAX_VIDEOS})
  </h1>

  {videos.map((video, index) => (
    <div key={index} className="flex items-center gap-3 bg-white p-2 rounded-md shadow-sm">
      <video src={video.url} width="70" className="rounded-md" />
      <div className="flex-1">{video.name}</div>
      <button
        onClick={() => handleReplaceClick(index)}
        className="text-xl hover:bg-gray-200 p-1 rounded"
      >
        🔄
      </button>
      <button
        onClick={() => handleDelete(index)}
        className="text-xl hover:bg-red-200 p-1 rounded"
      >
        🗑️
      </button>
    </div>
  ))}

  {videos.length < MAX_VIDEOS && (
    <div
      onClick={handleUploadClick}
      className="cursor-pointer text-center text-blue-600 font-medium hover:underline p-2 border border-dashed border-gray-400 rounded-md"
    >
      + Upload Video
    </div>
  )}

  <input
    type="file"
    accept="video/*"
    ref={fileInputRef}
    className="hidden"
    onChange={handleFileChange}
  />

</div>
  );
}

export default TournamentVideosSection;