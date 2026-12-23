import { beforeEach, vi } from 'vitest';
import { MOCK_CWD, vol } from './virtual-fs.ts';

vi.spyOn(process, 'cwd').mockReturnValue(MOCK_CWD);

vi.mock('node:fs', async () => {
	const { fs } = await import('./virtual-fs.ts');
	return { default: fs };
});

vi.mock('node:fs/promises', async () => {
	const { fs } = await import('./virtual-fs.ts');
	return { default: fs.promises };
});

beforeEach(() => {
	vol.reset();
	vol.mkdirSync(MOCK_CWD, { recursive: true });
});
