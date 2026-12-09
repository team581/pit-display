import { defineConfig } from 'cf/config';

export default defineConfig({
	accountId: '8bb70056a503857d02b48fc5db648f61',
	worker: {
		name: 'pit-display',
		compatibilityDate: '2026-09-10',
		domains: ['pit.frc581.com'],
		workersDev: false,
		previewUrls: false,
		assets: { notFoundHandling: 'single-page-application' },
	},
});
