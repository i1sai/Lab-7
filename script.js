const accessKey = "1NxPaoLWPR5Y8HSzBf7M9bc6xbbbsVeP55lvpUKQiFE";
const resultDiv = document.getElementById("images");

function displayImages(data) {
  resultDiv.innerHTML = "";
  if (!data.results || data.results.length === 0) {
    resultDiv.innerHTML = "<p>No images found.</p>";
    return;
  }
  data.results.forEach(photo => {
    const img = document.createElement("img");
    img.src = photo.urls.small;
    resultDiv.appendChild(img);
  });
}

function searchXHR() {
  const query = document.getElementById("searchInput").value || "Makkah";
  const xhr = new XMLHttpRequest();
  xhr.open("GET", `https://api.unsplash.com/search/photos?query=${query}`);
  xhr.setRequestHeader("Authorization", `Client-ID ${accessKey}`);
  xhr.onload = () => {
    const data = JSON.parse(xhr.responseText);
    displayImages(data);
  };
  xhr.onerror = () => alert("XHR request failed");
  xhr.send();
}

function searchFetch() {
  const query = document.getElementById("searchInput").value || "Makkah";
  fetch(`https://api.unsplash.com/search/photos?query=${query}`, {
    headers: { Authorization: `Client-ID ${accessKey}` }
  })
    .then(res => res.json())
    .then(data => displayImages(data))
    .catch(() => alert("Fetch (promises) failed"));
}

async function searchAsync() {
  const query = document.getElementById("searchInput").value || "Makkah";
  try {
    const res = await fetch(`https://api.unsplash.com/search/photos?query=${query}`, {
      headers: { Authorization: `Client-ID ${accessKey}` }
    });
    const data = await res.json();
    displayImages(data);
  } catch {
    alert("Fetch (async/await) failed");
  }
}
