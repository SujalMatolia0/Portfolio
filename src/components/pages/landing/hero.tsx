'use client';
import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import { rem, Stack, Text, Title } from '@mantine/core';

export const LandingHero = () => {
  return (
    <Stack
      mih="87vh"
      justify="center"
      align="center"
      gap="xs"
      bg="transparent"
    >
      <Title
        size={rem(80)}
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
        c='dimmed'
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
