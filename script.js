function surprizYap() {
    const startContent = document.getElementById('start-content');
    const videoContainer = document.getElementById('video-container');
    const video = document.getElementById('birthday-video');
    const photoBg = document.getElementById('photo-bg');

    // Slaytı ve kartı gizle
    startContent.style.display = 'none';
    photoBg.style.display = 'none';

    // Videoyu göster ve başlat
    videoContainer.classList.remove('hidden');
    document.body.style.background = "#000"; // Video için ekranı karart
    video.play();
}