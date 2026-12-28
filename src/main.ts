import './style.css'

const captureButton = document.querySelector<HTMLButtonElement>('#capture')!
const preview = document.querySelector<HTMLVideoElement>('#preview')!
const playback = document.querySelector<HTMLVideoElement>('#playback')!
const statusMessage = document.querySelector<HTMLParagraphElement>('#status')!

let stream: MediaStream | null = null
let recorder: MediaRecorder | null = null

function trackStatus(track?: MediaStreamTrack) {
  if (!track) return 'indisponível'
  if (track.readyState === 'ended') return 'encerrado'
  return track.muted ? 'sem sinal' : 'ativo'
}

function updateStatus(message = '') {
  const [video] = stream?.getVideoTracks() ?? []
  const [audio] = stream?.getAudioTracks() ?? []
  const recording = recorder?.state === 'recording'

  captureButton.classList.toggle('recording', recording)
  captureButton.textContent = stream ? 'Iniciar gravação' : 'Ativar câmera'
  if (!playback.hidden) captureButton.textContent = 'Voltar à câmera'
  if (recording) captureButton.textContent = 'Parar gravação'
  captureButton.disabled = !recording && Boolean(video?.muted || audio?.muted)

  const tracks = `Vídeo: ${trackStatus(video)} · Áudio: ${trackStatus(audio)}`
  statusMessage.textContent = recording ? `Gravando · ${tracks}` : message || tracks
}

function stopRecording() {
  if (recorder?.state === 'recording') {
    recorder.stop()
    captureButton.disabled = true
    statusMessage.textContent = 'Finalizando gravação…'
  }
}

function releaseCamera() {
  stream?.getTracks().forEach(track => track.stop())
  preview.srcObject = null
  stream = null
}

function showClip(clip: Blob) {
  const interrupted = !stream
  releaseCamera()
  preview.hidden = true
  playback.hidden = false
  playback.src = URL.createObjectURL(clip)

  const size = Math.ceil(clip.size / 1024)
  const result = interrupted ? 'Captura interrompida' : 'Gravação concluída'
  updateStatus(`${result} · ${size} KB`)
}

function showCaptureStatus(source: MediaStream) {
  function refresh() {
    if (stream !== source) return
    const [video] = source.getVideoTracks()
    const [audio] = source.getAudioTracks()
    if (video?.readyState !== 'live' || audio?.readyState !== 'live') {
      releaseCamera()
      if (recorder) stopRecording()
      else updateStatus(`Vídeo: ${trackStatus(video)} · Áudio: ${trackStatus(audio)}`)
      return
    }

    if (!recorder || recorder.state === 'recording') updateStatus()
  }

  for (const track of source.getTracks()) {
    track.addEventListener('mute', refresh)
    track.addEventListener('unmute', refresh)
    track.addEventListener('ended', refresh)
  }
  refresh()
}

async function startCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    statusMessage.textContent = 'Abra a página por HTTPS ou em localhost em um navegador com suporte à câmera e ao microfone.'
    return
  }

  captureButton.disabled = true
  statusMessage.textContent = 'Aguardando acesso à câmera e ao microfone…'

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: { facingMode: 'user' },
    })

    if (!playback.hidden) {
      playback.hidden = true
      URL.revokeObjectURL(playback.src)
      playback.removeAttribute('src')
      playback.load()
    }
    preview.hidden = false
    preview.srcObject = stream
    showCaptureStatus(stream)
  } catch (error) {
    statusMessage.textContent = error instanceof DOMException && error.name === 'NotAllowedError'
      ? 'Verifique as permissões da câmera e do microfone e tente novamente.'
      : 'Não foi possível acessar a câmera e o microfone. Tente novamente.'
    captureButton.disabled = false
  }
}

function startRecording(source: MediaStream) {
  if (!window.MediaRecorder) {
    updateStatus('Este navegador não oferece suporte à gravação.')
    captureButton.disabled = true
    return
  }

  try {
    const session = new MediaRecorder(source)
    const chunks: Blob[] = []
    let failed = false

    session.ondataavailable = event => {
      if (event.data.size > 0) chunks.push(event.data)
    }
    session.onerror = () => {
      failed = true
    }
    session.onstop = () => {
      recorder = null
      if (failed || !chunks.length) {
        updateStatus('Falha na gravação. Tente novamente.')
        return
      }

      showClip(new Blob(chunks, { type: chunks[0].type || session.mimeType }))
    }

    session.start()
    recorder = session
    updateStatus()
  } catch {
    updateStatus('Não foi possível iniciar a gravação. Tente novamente.')
  }
}

playback.addEventListener('error', () => {
  if (!playback.hidden) updateStatus('Não foi possível reproduzir a gravação neste navegador.')
})

captureButton.addEventListener('click', () => {
  if (recorder) stopRecording()
  else if (stream) startRecording(stream)
  else {
    playback.pause()
    startCamera()
  }
})
