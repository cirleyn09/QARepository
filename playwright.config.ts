import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

// ============================================
// 1. NAVEGADORES
// ============================================

const browsers = [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
] as const;

// ============================================
// 2. APLICACIONES
// ============================================

const apps = {
  sauceDemo: {
    name: 'saucedemo',
    testDir: './projects/sauceDemo/tests',
    baseURL:
      process.env.SAUCE_DEMO_BASE_URL ||
      'https://www.saucedemo.com/',
    testIdAttribute: 'data-test',
  },

  academyBugs: {
    name: 'academybugs',
    testDir: './projects/academyBugs/tests',
    baseURL:
      process.env.ACADEMY_BUGS_BASE_URL ||
      'https://academybugs.com/',
  },

  practiceQA: {
    name: 'practiceqa',
    testDir: './projects/practiceQA/tests',
    setupDir: './projects/practiceQA/automation/setup',
    baseURL:
      process.env.PRACTICE_QA_BASE_URL ||
      'https://fullstack.qa-practice.dev',
  },
};

// ============================================
// 3. CONFIGURACIÓN GENERAL
// ============================================

export default defineConfig({

  testDir: './projects',

  testMatch: '**/*.spec.ts',

  outputDir: './artifacts/test-results',

  // Timeouts
  timeout: 60_000,

  expect: {
    timeout: 10_000,
  },

  // Ejecución
  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  // Reportes
  reporter: [
    ['list'],

    ['html', {
      outputFolder: './artifacts/playwright-report',
      open: 'never',
    }],

    ['junit', {
      outputFile: './artifacts/junit/results.xml',
    }],
  ],

  // Configuración compartida
  use: {
    headless: true,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    actionTimeout: 15_000,

    navigationTimeout: 30_000,
  },

  // ==========================================
  // 4. PROYECTOS
  // ==========================================

  projects: [

    // ----------------------------------------
    // SAUCEDEMO
    // ----------------------------------------

    ...browsers.map(browser => ({
      name: `saucedemo-${browser.name}`,

      testDir: apps.sauceDemo.testDir,

      use: {
        ...browser.use,
        baseURL: apps.sauceDemo.baseURL,
        testIdAttribute: apps.sauceDemo.testIdAttribute,
      },
    })),

    // ----------------------------------------
    // ACADEMY BUGS
    // ----------------------------------------

    ...browsers.map(browser => ({
      name: `academybugs-${browser.name}`,

      testDir: apps.academyBugs.testDir,

      use: {
        ...browser.use,
        baseURL: apps.academyBugs.baseURL,
      },
    })),

    // ----------------------------------------
    // PRACTICE QA - SIN AUTENTICACIÓN
    // ----------------------------------------

    ...browsers.map(browser => ({
      name: `practiceqa-${browser.name}`,

      testDir: apps.practiceQA.testDir,

      testIgnore: [
        '**/products/**/*.spec.ts',
        '**/*example*.ts',
      ],

      use: {
        ...browser.use,
        baseURL: apps.practiceQA.baseURL,
      },
    })),

    // ----------------------------------------
    // PRACTICE QA - SETUP
    // ----------------------------------------

    ...browsers.map(browser => ({
      name: `practiceqa-setup-${browser.name}`,

      testDir: apps.practiceQA.setupDir,

      testMatch: '**/*.setup.ts',

      testIgnore: '**/*example*.ts',

      use: {
        ...browser.use,
        baseURL: apps.practiceQA.baseURL,
      },
    })),

    // ----------------------------------------
    // PRACTICE QA - AUTENTICADO
    // ----------------------------------------

    ...browsers.map(browser => ({
      name: `practiceqa-authenticated-${browser.name}`,

      testDir: apps.practiceQA.testDir,

      testMatch: '**/products/**/*.spec.ts',

      testIgnore: '**/*example*.ts',

      dependencies: [
        `practiceqa-setup-${browser.name}`,
      ],

      use: {
        ...browser.use,

        baseURL: apps.practiceQA.baseURL,

        storageState:
          `playwright/.auth/practiceqa-${browser.name}.json`,
      },
    })),

  ],
});
