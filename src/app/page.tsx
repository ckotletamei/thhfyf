'use client';

import GameCountainer from '@/components/GameContainer';
import { useEffect, useState} from 'react';

export default function Home() {
  const [isTelegramReady , setIsTelegramReady] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp){
      const tg = (window as any).Telegram.WebApp;
      tg.ready();
      tg.expand();
      setIsTelegramReady(true);
    } else {
      setIsTelegramReady(true);
    }
  },[]);





  if (!isTelegramReady) {
    return(
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
      }}

      >
        Загрузка
      </div>

    );
  }

  return <GameContainer />;
}