//npm install ajv -- to install ajv
import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import { userSchema } from './userSchema';
test('Contract Validation Example', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    const ajv = new Ajv();

    const validate = ajv.compile(userSchema);

    const valid = validate(body);

    expect(valid).toBeTruthy();

    if(!valid)
    {
        console.log(validate.errors);
    }
});