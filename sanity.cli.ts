import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  studioHost: 'biofred',
  deployment: {
    appId: 'jwff9cbcujcdgmc4nnnyz805'
  },
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production'
  }
});
