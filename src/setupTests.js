// Bun test setup (preloaded via bunfig.toml, after test/happy-dom.js).
// jest-dom matchers (toBeInTheDocument, ...) on Bun's expect, plus
// Testing Library cleanup between tests.
import { afterEach, expect } from 'bun:test';
import * as matchers from '@testing-library/jest-dom/matchers';
import { cleanup } from '@testing-library/react';

expect.extend(matchers);
afterEach(() => cleanup());
