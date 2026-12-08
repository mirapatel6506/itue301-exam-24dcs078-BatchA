const events = require('../events/parcelEvents');
events.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(`[NOTIFY] start ${new Date().toISOString()} ${trackingId}`);
    await new Promise(r => setTimeout(r, 2000)); // simulated SMS
    console.log(`[NOTIFY] done ${new Date().toISOString()} ${trackingId} to ${email} (${destinationCity})`);
  } catch (e) {
    console.error('[NOTIFY] failed', e.message);
  }
});
