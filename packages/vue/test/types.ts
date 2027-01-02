// Checked by `pnpm typecheck`, never executed: each "@ts-expect-error" fails the
// check if the generated wrappers lose the types of the components.
import { h } from 'vue';

import { AtomButton } from '../generated/index.js';

h(AtomButton, {
  variant: 'secondary',
  onAtomClick: event => event.target.variant,
});

// @ts-expect-error -- not one of the accepted values
h(AtomButton, { variant: 'unknown' });

// @ts-expect-error -- the event carries no value
h(AtomButton, { onAtomClick: (event: CustomEvent<string>) => event.detail });
