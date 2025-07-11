import { createTheme } from '@mantine/core';
import { COLOR } from './colors';

export const MantineTheme = createTheme({
  components: {
    Button: {
      defaultProps: {
        color: COLOR.RED,
        fw: 300,
      },
    },
  },
});
