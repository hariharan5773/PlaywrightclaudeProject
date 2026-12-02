import {Page} from '@playwright/test';
import { API_ENDPOINTS } from '../constants/apiURL.js'
import { LoginPage } from '../pages/loginPage.js'

export default class LoginAPI {

    loginPage: LoginPage;

    constructor(private readonly page: Page) {
        this.loginPage = new LoginPage(this.page);
    }

    async login(username: string, password: string) {
        const [response] = await Promise.all([
            this.page.waitForResponse(
                res => {
                    return res.url().includes(
                        API_ENDPOINTS.LOGIN.ADMIN_LOGIN
                    );
                },
                { timeout: 25000 }
            ),
            await this.loginPage.login(username, password)
        ]);
        if (!response.ok()) {
            throw new Error(
                `Login API failed: ${response.status()} ${response.url()}`
            );
        }
        return await response.json();
    }

}