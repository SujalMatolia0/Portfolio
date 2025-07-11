// pages/_app.tsx
import '@/styles/globals.css';
import '@mantine/notifications/styles.css';
import '@mantine/core/styles.css';
import { MantineProvider, Overlay } from '@mantine/core';
import type { AppProps } from 'next/app';
import { Notifications } from '@mantine/notifications';
import { MantineTheme } from '@/config/theme';

function App({ Component, pageProps }: AppProps) {
  return (
    <MantineProvider theme={MantineTheme}>
      {/* Animated Background */}
      <div
        className="swaying-bg"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          backgroundImage: "url('/Background.jpg')",
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
        }}
      >
        <Overlay blur={8} opacity={0.7} zIndex={0} />
      </div>

      {/* Foreground Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Notifications />
        <Component {...pageProps} />
      </div>
    </MantineProvider>
  );
}

export default App;
