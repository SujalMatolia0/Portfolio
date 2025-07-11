import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import {
  Stack,
  Title,
  Text,
  Badge,
  Group,
  Divider,
} from '@mantine/core';
import {
  IconBolt,
  IconCode,
  IconTerminal2,
} from '@tabler/icons-react';

export const DevManifesto = () => {
  return (
    <Stack
      justify="center"
      align="center"
      bg={COLOR.BG}
      py="xl"
      px="md"
      gap="md"
      mih="60vh"
    >
      <Divider w={60} color={COLOR.RED} />
      <Title order={2} ff={FONTS.RUBIK_WET_PAINT} c={COLOR.IVORY}>
        My Dev Manifesto
      </Title>

      <Text ta="center" c={COLOR.IVORY} maw={640} size="lg">
        I build products that{' '}
        <Text
          span
          fw={800}
          style={{
            fontStyle: 'italic',
          }}
        >
          solve problems with elegance and speed.
        </Text>{' '}
        I believe clean code is poetry, and user experience is sacred.
      </Text>

      <Text ta="center" maw={600} c="gray" size="md">
        Whether I’m debugging APIs at 2am or crafting intuitive UI flows, I’m
        driven by curiosity, craftsmanship, and clarity.
      </Text>

      <Group mt="sm" gap="xs">
        <Badge color="red" variant="light" leftSection={<IconBolt size={14} />}>
          Fast Feedback
        </Badge>
        <Badge
          color="red"
          variant="light"
          leftSection={<IconCode size={14} />}
        >
          Type Safety
        </Badge>
        <Badge
          color="red"
          variant="light"
          leftSection={<IconTerminal2 size={14} />}
        >
          DX over Everything
        </Badge>
      </Group>
    </Stack>
  );
};
