import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import { Badge, Card, Divider, Group, Stack, Text, Title } from '@mantine/core';

const workExperience = [
  {
    company: 'Neocosmicx',
    role: 'Full Stack Developer Intern',
    period: 'Dec 2024 – Mar 2025',
    location: 'Jaipur, India',
    description:
      'Built scalable REST APIs using AdonisJS for a quantum computing research platform. Delivered features like OpenQASM generation, execution, and result visualization. Collaborated with researchers for integration.',
    tech: ['AdonisJS', 'Lucid ORM', 'Next.js', 'PostgreSQL', 'Mantine'],
  },
  {
    company: 'Neocosmicx',
    role: 'Frontend Developer Intern',
    period: 'May 2024 – July 2024',
    location: 'Jaipur, India',
    description:
      'Designed and developed website for startUp Neocosmicx. Implemented several animations, responsive pages, and eye caching UIs with optimized backend logic.',
    tech: ['Next.js','Mantine', 'tRPC', 'Prisma', 'Vercel'],
  },
];

export const WorkExperience = () => {
  return (
    <Stack
      py="xl"
      align="center"
      mih="100vh"
      justify="center"
      bg={COLOR.BG}
      gap="xl"
    >
      <Divider w={60} color={COLOR.RED} />
      <Title order={2} ff={FONTS.RUBIK_WET_PAINT} c={COLOR.IVORY}>
        Work Experience
      </Title>

      <Stack w="90%" align="center" gap="lg">
        {workExperience.map((exp, i) => (
          <Card
            key={i}
            withBorder
            shadow="md"
            p="md"
            radius="md"
            maw={700}
            w="100%"
            style={{
              backgroundColor: '#111',
              borderColor: COLOR.RED,
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = `0 0 16px ${COLOR.RED}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Stack>
              <Group justify="space-between">
                <Text fw={700} size="lg" c={COLOR.IVORY}>
                  {exp.role}
                </Text>
                <Text size="sm" c="gray">
                  {exp.period}
                </Text>
              </Group>
              <Text size="sm" c={COLOR.RED}>
                {exp.company} • {exp.location}
              </Text>
              <Text c="gray" size="sm">
                {exp.description}
              </Text>
              <Group mt="sm" gap="xs">
                {exp.tech.map((t, idx) => (
                  <Badge key={idx} color="red" variant="light">
                    {t}
                  </Badge>
                ))}
              </Group>
            </Stack>
          </Card>
        ))}
      </Stack>
    </Stack>
  );
};
