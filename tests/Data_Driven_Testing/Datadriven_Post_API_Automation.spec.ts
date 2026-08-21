import { test, expect } from '@playwright/test';
import postData from './testdata/postData.json';

for (const data of postData) {

    test(`Create Post - ${data.title}`,
        async ({ request }) => {

        const response =
            await request.post(
                'https://jsonplaceholder.typicode.com/posts',
                {
                    data: data
                }
            );

        expect(response.status())
            .toBe(201);

        const body =
            await response.json();

        expect(body.title)
            .toBe(data.title);

        expect(body.userId)
            .toBe(data.userId);
    });
}