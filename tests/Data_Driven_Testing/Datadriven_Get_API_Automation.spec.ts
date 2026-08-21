
import { test, expect } from '@playwright/test';
import users from './testdata/users.json';

for (const user of users) {

    test(`Validate User ${user.userId}`,
        async ({ request }) => {

        const response =
            await request.get(
              `https://jsonplaceholder.typicode.com/users/${user.userId}`
            );

        expect(response.status())
            .toBe(200);

        const body =
            await response.json();
        console.log(body)    
        expect(body.id)
            .toBe(user.userId);

        expect(body.name)
            .toBeTruthy();
        console.log(body.name)    
        expect(body.email)
            .toContain('@');
    });
}