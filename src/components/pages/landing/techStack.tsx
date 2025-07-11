import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import {
  Card,
  Center,
  Grid,
  Group,
  Stack,
  Text,
  Title,
  Tooltip,
  Divider,
} from '@mantine/core';
import {
  IconBrandReact,
  IconBrandNextjs,
  IconBrandNodejs,
  IconBrandGithub,
  IconBrandVercel,
  IconBrandTypescript,
  IconApi,
  IconBrandTailwind,
  IconBrandPrisma,
  IconBrandMantine,
  IconBrandAdonisJs,
  IconDeviceDesktopCode,
  IconBox,
  IconDatabase,
} from '@tabler/icons-react';

const techCategories = [
  {
    label: 'Frontend',
    tech: [
      { name: 'React', icon: IconBrandReact },
      { name: 'Next.js', icon: IconBrandNextjs },
      { name: 'TypeScript', icon: IconBrandTypescript },
      { name: 'Mantine', icon: IconBrandMantine },
      { name: 'Tailwind CSS', icon: IconBrandTailwind },
    ],
  },
  {
    label: 'Backend & APIs',
    tech: [
      { name: 'Node.js', icon: IconBrandNodejs },
      { name: 'AdonisJS', icon: IconBrandAdonisJs },
      { name: 'Lucid ORM', icon: IconBox },
      { name: 'tRPC / REST', icon: IconApi },
      { name: 'Prisma ORM', icon: IconBrandPrisma },
      { name: 'SQL / PostgreSQL', icon: IconDatabase },
    ],
  },
  {
    label: 'Tools & Platforms',
    tech: [
      { name: 'Vercel', icon: IconBrandVercel },
      { name: 'Git & GitHub', icon: IconBrandGithub },
      { name: 'VS Code', icon: IconDeviceDesktopCode },
    ],
  },
];

export const TechStack = () => {
  return (
    <Stack py="xl" mih="60vh" bg={COLOR.BG} align="center" gap="xl">
      <Divider w={60} color={COLOR.RED} />
      <Title order={2} ff={FONTS.RUBIK_WET_PAINT} c={COLOR.IVORY}>
        My Tech Stack
      </Title>

      <Grid w="90%" gutter="xl" justify="center">
        {techCategories.map((category) => (
          <Grid.Col key={category.label} span={{ base: 12, sm: 4 }}>
            <Stack align="center" gap="sm">
              <Text fw={700} size="lg" c={COLOR.IVORY}>
                {category.label}
              </Text>
              <Group justify="center" wrap="wrap" gap="lg">
                {category.tech.map(({ name, icon: Icon }) => (
                  <Tooltip
                    key={name}
                    label={name}
                    transitionProps={{ duration: 150 }}
                    color={COLOR.BG}
                    withArrow
                  >
                    <Card
                      withBorder
                      shadow="md"
                      p="sm"
                      radius="md"
                      style={{
                        backgroundColor: '#111',
                        borderColor: COLOR.RED,
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.boxShadow = `0 0 12px ${COLOR.RED}`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <Center>
                        <Icon size={36} color={COLOR.RED} />
                      </Center>
                    </Card>
                  </Tooltip>
                ))}
              </Group>
            </Stack>
          </Grid.Col>
        ))}
      </Grid>
    </Stack>
  );
};
