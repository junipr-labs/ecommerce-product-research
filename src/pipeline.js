const { ApifyClient } = require('apify-client');

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

async function runPipeline() {
    console.log('Starting E-commerce Product Research...');

    // Run etsy-product-scraper
    console.log('Running etsy-product-scraper...');
    const etsy_product_scraper_run = await client.actor('junipr/etsy-product-scraper').call({});
    const etsy_product_scraper_data = await client.dataset(etsy_product_scraper_run.defaultDatasetId).listItems();
    console.log(`etsy-product-scraper returned ${etsy_product_scraper_data.items.length} results`);

    // Run shein-scraper
    console.log('Running shein-scraper...');
    const shein_scraper_run = await client.actor('junipr/shein-scraper').call({});
    const shein_scraper_data = await client.dataset(shein_scraper_run.defaultDatasetId).listItems();
    console.log(`shein-scraper returned ${shein_scraper_data.items.length} results`);

    // Run temu-scraper
    console.log('Running temu-scraper...');
    const temu_scraper_run = await client.actor('junipr/temu-scraper').call({});
    const temu_scraper_data = await client.dataset(temu_scraper_run.defaultDatasetId).listItems();
    console.log(`temu-scraper returned ${temu_scraper_data.items.length} results`);

    console.log('Pipeline complete.');
}

runPipeline().catch(console.error);
