import {test,expect,request} from '@playwright/test';

const inputPayload={userEmail: "vishnukannan450@gmail.com", userPassword: "Vishnu@123"}

const ApiContext=request.newContext();