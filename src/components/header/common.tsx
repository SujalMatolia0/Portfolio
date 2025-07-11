import { COLOR } from '@/config/colors';
import { FONTS } from '@/config/fonts';
import { AspectRatio, Button, Group, Image, Title } from '@mantine/core';
import Link from 'next/link';

export const CommonHeader = () => {
  return (
    <>
      <Group p="lg" justify="space-between">
        <Title c={COLOR.RED} ff={FONTS.EATER}>
          TkBoom
        </Title>
        {/* <Link href="/">
          <AspectRatio ratio={16 / 9}>
            <Image w={100} radius="md" src="/logo.jpg" alt="logo" />
          </AspectRatio>
        </Link> */}

        <Button component={Link} href="#contact" variant="outline">
          Contact
        </Button>
      </Group>
    </>
  );
};
