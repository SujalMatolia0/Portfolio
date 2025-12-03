import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import {
  ActionIcon,
  Anchor,
  Card,
  Container,
  Divider,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconBrandGithub, IconExternalLink } from '@tabler/icons-react';

const projects = [
  {
    title: 'ArtCraft Marketplace',
    description:
      'Custom art e-commerce platform with artwork catalog, secure checkout, and admin dashboard. (In Progress)',
    image: '/artcraft.png',
    github: 'https://github.com/SujalMatolia0/ArtCraft-marketplace.git',
    live: '',
    stack: ['Next.js', 'TypeScript', 'Razorpay', 'Supabase', 'Mantine'],
  },
  {
    title: 'Locus – Hackathon Platform',
    description:
      'GitHub-based platform for AI/ML hackathons with role-based access, certificate generation, and admin tools.',
    image: '/locus.png',
    github: 'https://github.com/SujalMatolia0/locus-hack.git',
    live: '',
    stack: ['Next.js', 'Prisma', 'PostgreSQL', 'Mantine'],
  },
  {
    title: 'Melody Mix',
    description:
      'Responsive full-stack music streaming app with playlist visibility, seamless UI, and efficient database logic.',
    image: '/MeoldyMix.png',
    github: 'https://github.com/SujalMatolia0/MelodyMix.git',
    live: '',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'Mantine'],
  },
  // {
  //   title: 'Empire of Heroes',
  //   description:
  //     '2D strategy game with Web2/Web3 support, dual token economy, real-time PVP, and layered exploration.',
  //   image: '/projects/empire-of-heroes.png',
  //   github: '',
  //   live: '',
  //   stack: ['Unity', 'C#', 'Web3'],
  // },
];

export const FeaturedProjects = () => {
  return (
    <Stack pt="xl" pb="150" bg={COLOR.BG} align="center" gap="xl">
      <Divider w={60} color={COLOR.RED} />
      <Title order={2} ff={FONTS.RUBIK_WET_PAINT} c={COLOR.IVORY}>
        Featured Projects
      </Title>

      <Container size="lg">
        <Stack align="center" gap="xl">
          {projects.map((project, index) => (
            <Card
              key={index}
              withBorder
              shadow="md"
              p="md"
              radius="md"
              w="100%"
              maw={600}
              style={{
                backgroundColor: '#111',
                borderColor: COLOR.RED,
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                transform: 'translateY(0px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = `0 0 16px ${COLOR.RED}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Stack>
                <Image
                  src={project.image}
                  alt={project.title}
                  radius="sm"
                  h={220}
                  style={{ objectFit: 'cover' }}
                />
                <Title order={4} c={COLOR.IVORY}>
                  {project.title}
                </Title>
                <Text c="gray" size="sm">
                  {project.description}
                </Text>

                <Group wrap="wrap" gap="xs">
                  {project.stack.map((tech, i) => (
                    <Text key={i} size="xs" c={COLOR.RED} fw={700}>
                      #{tech}
                    </Text>
                  ))}
                </Group>

                <Group>
                  {project.github && (
                    <Anchor href={project.github} target="_blank">
                      <ActionIcon color="red" variant="light">
                        <IconBrandGithub size={18} />
                      </ActionIcon>
                    </Anchor>
                  )}
                  {project.live && (
                    <Anchor href={project.live} target="_blank">
                      <ActionIcon color="red" variant="light">
                        <IconExternalLink size={18} />
                      </ActionIcon>
                    </Anchor>
                  )}
                </Group>
              </Stack>
            </Card>
          ))}
        </Stack>
      </Container>
    </Stack>
  );
};
