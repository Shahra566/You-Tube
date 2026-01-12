const videos = [
    {
      title: "React JS Full Course 2024",
      channel: "Code Academy",
      views: "1.2M views",
      time: "2 days ago",
      thumbnail: "thumbnails/thumb1.jpg"
    },
    {
      title: "Build YouTube Clone with React",
      channel: "Dev Tutorials",
      views: "850K views",
      time: "1 week ago",
      thumbnail: "thumbnails/thumb2.jpg"
    },
    {
      title: "Tailwind CSS Crash Course",
      channel: "Frontend Pro",
      views: "600K views",
      time: "3 days ago",
      thumbnail: "thumbnails/thumb3.jpg"
    }
  ];
  
  const videoGrid = document.getElementById("videoGrid");
  
  videos.forEach(video => {
    const div = document.createElement("div");
    div.className = "video";
  
    div.innerHTML = `
      <img src="${video.thumbnail}" />
      <h3>${video.title}</h3>
      <p>${video.channel}</p>
      <p>${video.views} • ${video.time}</p>
    `;
  
    videoGrid.appendChild(div);
  });
  