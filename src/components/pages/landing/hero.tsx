'use client';
import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import { useMediaQuerys } from '@/lib/hooks/use-media-querys';
import { rem, Stack, Text, Title } from '@mantine/core';

export const LandingHero = () => {
  const { MD } = useMediaQuerys();
  return (
    <Stack mih="87vh" justify="center" align="center" gap="xs" bg="transparent">
      <Title
        ta="center"
        size={MD ? rem(80) : rem(50)}
        c={COLOR.IVORY}
        ff={FONTS.RUBIK_WET_PAINT}
        style={{
          textShadow: '0 0 12px rgba(255,255,255,0.2)',
          letterSpacing: rem(2),
        }}
      >
        Sujal Sharma
      </Title>

      <Title
        order={2}
        c={COLOR.IVORY}
        style={{
          fontWeight: 600,
          textShadow: '0 0 4px rgba(255,255,255,0.15)',
        }}
      >
        Full Stack Developer
      </Title>

      <Text
        size="lg"
        mt="xs"
        c="dimmed"
        style={{
          fontStyle: 'italic',
          fontWeight: 500,
          opacity: 0.9,
          textAlign: 'center',
        }}
      >
        Building immersive experiences with code & chaos.
      </Text>
    </Stack>
  );
};
