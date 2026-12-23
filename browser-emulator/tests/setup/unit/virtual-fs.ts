import { memfs } from 'memfs';

export const MOCK_CWD = '/opt/openvidu-loadtest/browser-emulator';

// The default volume of memfs resolves relative paths from /, whatever process.cwd() says
export const { fs, vol } = memfs({}, MOCK_CWD);
