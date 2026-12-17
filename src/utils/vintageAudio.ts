// Tạo bản nhạc nền mùa đông Hàn Quốc êm dịu chuẩn định dạng WAV trong bộ nhớ
// giúp trình phát âm thanh <audio> hoạt động thực sự với đầy đủ phát/tạm dừng/tua thời lượng
// ngay cả khi chưa nạp tệp MP3 cục bộ từ thư mục assets.

function writeAscii(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i += 1) {
    view.setUint8(offset + i, text.charCodeAt(i));
  }
}

export function createWinterMelodyWavUrl(durationSeconds = 36): string {
  const sampleRate = 22050;
  const totalSamples = Math.floor(sampleRate * durationSeconds);
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = totalSamples * blockAlign;

  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  // Thang âm ngũ cung ấm áp gợi tiếng đàn Gayageum & dương cầm cổ điển trong chiều tuyết rơi
  const melodyFreqs = [
    261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66,
    220.0, 261.63, 329.63, 392.0, 329.63, 293.66, 261.63, 220.0,
    293.66, 329.63, 440.0, 523.25, 440.0, 392.0, 329.63, 261.63,
  ];
  const noteDuration = 1.5; // mỗi nốt 1.5 giây

  let pseudoRandom = 1928;
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / sampleRate;
    const noteIndex = Math.floor(t / noteDuration) % melodyFreqs.length;
    const noteTime = t % noteDuration;
    const freq = melodyFreqs[noteIndex];

    // Đường bao âm thanh mềm mại (attack nhanh, release ngân dài)
    const attack = Math.min(1, noteTime / 0.06);
    const decay = Math.exp(-noteTime * 2.1);
    const envelope = attack * decay;

    // Hòa âm ấm (fundamental + octave + fifth nhẹ)
    const tone =
      0.62 * Math.sin(2 * Math.PI * freq * t) +
      0.24 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-noteTime * 3.2) +
      0.14 * Math.sin(2 * Math.PI * (freq * 0.5) * t);

    // Tiếng lách tách nhẹ như đĩa than cổ điển
    pseudoRandom = (pseudoRandom * 16807) % 2147483647;
    const vinylHiss = ((pseudoRandom / 2147483647) - 0.5) * 0.012;

    // Fade in / fade out ở đầu và cuối bản nhạc
    const edgeFade =
      Math.min(1, t / 1.2) * Math.min(1, (durationSeconds - t) / 1.2);

    const sample = Math.max(-0.95, Math.min(0.95, (tone * envelope * 0.34 + vinylHiss) * edgeFade));
    view.setInt16(44 + i * 2, Math.floor(sample * 32767), true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}
