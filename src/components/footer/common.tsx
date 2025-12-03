import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import { ActionIcon, Anchor, Group, Stack, Text, Title } from '@mantine/core';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from '@tabler/icons-react';

export const CommonFooter = () => {
  return (
    <Stack
      id="contact"
      py="xl"
      px="md"
      align="center"
      justify="center"
      mih="40vh"
      bg={COLOR.BG}
      style={{ borderTop: `1px solid ${COLOR.RED}` }}
    >
      <Title order={3} ff={FONTS.RUBIK_WET_PAINT} c={COLOR.IVORY}>
        Let’s Build Something Together
      </Title>

      <Text c="gray" size="sm" ta="center" maw={500}>
        Open to freelance, collabs, or just a tech chat. Drop me a message —
        I’ll respond faster than Vercel deploys.
      </Text>

      <Group mt="md" justify="center" gap="lg">
        <Anchor href="mailto:matoliasujal@gmail.com" target="_blank">
          <ActionIcon size="lg" variant="light" color="red">
            <IconMail />
          </ActionIcon>
        </Anchor>

        <Anchor href="https://github.com/SujalMatolia0" target="_blank">
          <ActionIcon size="lg" variant="light" color="red">
            <IconBrandGithub />
          </ActionIcon>
        </Anchor>

        <Anchor href="https://www.linkedin.com/in/sujal-sharma-0148a523a/" target="_blank">
          <ActionIcon size="lg" variant="light" color="red">
            <IconBrandLinkedin />
          </ActionIcon>
        </Anchor>
      </Group>

      <Text size="xs" c="dimmed" mt="md">
        © {new Date().getFullYear()} TkBoom. All rights reserved.
      </Text>
    </Stack>
  );
};
