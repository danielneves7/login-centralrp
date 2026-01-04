document.addEventListener('DOMContentLoaded', function() {
  // ================= MUSIC PLAYER =================
  const playlist = [
    { title: 'Vulgo FK - Oi Como Ce Tá', file: 'assets/musica1.mp3' },
    { title: 'Chefin - Deus é o Meu Guia', file: 'assets/musica2.mp3' }
  ];
  
  let currentTrackIndex = 0;
  let isPlaying = false;
  
  const audioPlayer = document.getElementById('audioPlayer');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  const progressBar = document.getElementById('progressBar');
  const progressFill = document.getElementById('progressFill');
  const currentTimeEl = document.getElementById('currentTime');
  const durationEl = document.getElementById('duration');
  const musicTitle = document.querySelector('.music-title');
  const pauseIcon = document.querySelector('.pause-icon');
  const playIcon = document.querySelector('.play-icon');

  function loadTrack(index) {
    currentTrackIndex = index;
    audioPlayer.src = playlist[index].file;
    musicTitle.textContent = playlist[index].title;
    audioPlayer.load();
  }

  function playTrack() {
    audioPlayer.play().then(() => {
      isPlaying = true;
      pauseIcon.style.display = 'block';
      playIcon.style.display = 'none';
      document.querySelector('.music-status').textContent = 'Tocando agora';
    }).catch(() => {});
  }

  function pauseTrack() {
    audioPlayer.pause();
    isPlaying = false;
    pauseIcon.style.display = 'none';
    playIcon.style.display = 'block';
    document.querySelector('.music-status').textContent = 'Pausado';
  }

  function togglePlayPause() {
    isPlaying ? pauseTrack() : playTrack();
  }

  function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
  }

  function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  playPauseBtn?.addEventListener('click', togglePlayPause);
  nextBtn?.addEventListener('click', nextTrack);
  prevBtn?.addEventListener('click', prevTrack);

  volumeSlider?.addEventListener('input', function() {
    audioPlayer.volume = this.value / 100;
  });

  audioPlayer.addEventListener('timeupdate', function() {
    if (audioPlayer.duration) {
      const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
      progressFill.style.width = progress + '%';
      currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    }
  });

  audioPlayer.addEventListener('loadedmetadata', function() {
    durationEl.textContent = formatTime(audioPlayer.duration);
  });

  progressBar?.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioPlayer.currentTime = percent * audioPlayer.duration;
  });

  audioPlayer.addEventListener('ended', nextTrack);

  loadTrack(0);
  setTimeout(playTrack, 500);

  // ================= PASSWORD TOGGLE =================
  const togglePasswordBtn = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  const eyeIcon = document.getElementById('eyeIcon');
  const eyeOffIcon = document.getElementById('eyeOffIcon');

  togglePasswordBtn?.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    eyeIcon.style.display = type === 'password' ? 'block' : 'none';
    eyeOffIcon.style.display = type === 'password' ? 'none' : 'block';
  });

  // ================= LOGIN / REGISTER UI =================
  let isRegisterMode = false;
  const toggleModeBtn = document.getElementById('toggleMode');
  const toggleText = document.getElementById('toggleText');
  const formTitle = document.getElementById('formTitle');
  const formSubtitle = document.getElementById('formSubtitle');
  const submitBtn = document.getElementById('submitBtn');
  const formOptions = document.getElementById('formOptions');

  toggleModeBtn?.addEventListener('click', function(e) {
    e.preventDefault();
    isRegisterMode = !isRegisterMode;

    if (isRegisterMode) {
      formTitle.innerHTML = 'Crie sua <span>Conta</span>';
      formSubtitle.textContent = 'Caso tenha uma conta você pode realizar o login.';
      submitBtn.textContent = 'Criar Conta';
      toggleText.textContent = 'Já tenho uma conta?';
      toggleModeBtn.textContent = 'Fazer login';
      formOptions.style.display = 'none';
    } else {
      formTitle.innerHTML = 'Realize o <span>Login</span>';
      formSubtitle.textContent = 'Caso não tenha uma conta você pode realizar o registro.';
      submitBtn.textContent = 'Entrar';
      toggleText.textContent = 'Não tenho uma conta?';
      toggleModeBtn.textContent = 'Criar uma agora';
      formOptions.style.display = 'flex';
    }
  });

  // ================= FORM SUBMIT (CEF → PAWN) =================
  const loginForm = document.getElementById('loginForm');

  loginForm?.addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) return;

    if (typeof cef === 'undefined') return;

    if (isRegisterMode) {
      cef.emit('auth', 'register|' + username + '|' + password);
    } else {
      cef.emit('auth', 'login|' + username + '|' + password);
    }
  });
});
