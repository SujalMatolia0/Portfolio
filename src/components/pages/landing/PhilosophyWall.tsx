'use client';
import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import { Stack, Text, Title, Container } from '@mantine/core';
import { motion } from 'framer-motion';

const quotes = [
  `"Build for clarity, not for cleverness."`,
  `"Every bug teaches me something better than success ever could."`,
  `"Design is how it works, not how it looks."`,
];

export const PhilosophyWall = () => {
  return (
    <Stack bg="transparent" mih='90vh' justify='center' align='center'>
      <Container py="xl" bg='transparent' fluid>
        <Stack align="center" gap="lg">
          <Title order={2} ff={FONTS.RUBIK_WET_PAINT} c={COLOR.IVORY}>
            What I Believe
          </Title>

          <Stack gap="xl" mt="md" align="center">
            {quotes.map((quote, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.3 }}
              >
                <Text
                  size="xl"
                  ta="center"
                  c="gray"
                  fw={500}
                  style={{ fontStyle: 'italic', maxWidth: '600px' }}
                >
                  {quote}
                </Text>
              </motion.div>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Stack>
  );
};
