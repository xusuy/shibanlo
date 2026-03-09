import { useCallback, useRef } from 'react';

export function useCompleteSound() {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playCompleteSound = useCallback(() => {
    // 创建 AudioContext
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext();
    }
    const ctx = audioContextRef.current;

    // 创建一个愉悦的"叮"声
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    // 设置音调：从高音快速滑向更高音（叮的感觉）
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime); // A5
    oscillator.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1); // A6

    // 设置音量：快速淡出
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    // 播放
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }, []);

  return { playCompleteSound };
}
