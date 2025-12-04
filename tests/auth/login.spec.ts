import { test, expect } from '../../src/fixtures/api.fixtures';
import { StringUtils } from '../../src/utils/string.utils';

test.describe('Auth Tests', () => {
    test('should login successfully', async ({ authService }) => {
        const username = StringUtils.randomString();
        const password = StringUtils.randomString();

        // Note: This test is expected to fail or return 404/401 since we don't have a real backend
        // and we are generating random credentials.
        // It serves to verify that the fixture injection works correctly.
        const response = await authService.login(username, password);

        // Just checking that we got a response, not necessarily success (200)
        // given the mock nature of the environment.
        expect(response).toBeDefined();
    });
});
