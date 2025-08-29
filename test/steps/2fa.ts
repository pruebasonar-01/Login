import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";

import {chromium, Page, Browser, expect} from "@playwright/test";

export async function get2FACode(_email: string) { return '123456'; }