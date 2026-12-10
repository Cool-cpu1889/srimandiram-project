// js/supabase.js
const SUPABASE_URL = 'https://lheaxssehxzihaqmvuug.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxoZWF4c3NlaHh6aWhhcW12dXVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODczODAwNTIsImV4cCI6MjEwMjk1NjA1Mn0.UaIO3VpcySBIt2be2FrqLlxP7kAAT7HTdEmYQERHpyk';

// Attach client to global window object
window.sbClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// Safely initialize the client across CDN loading styles
const initSupabase = () => {
  const lib = window.supabase || (typeof supabase !== 'undefined' ? supabase : null);
  if (lib && typeof lib.createClient === 'function') {
    window.sbClient = lib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } else {
    console.warn("Supabase library not ready yet; retrying...");
  }
};

initSupabase();
if (!window.sbClient) {
  document.addEventListener('DOMContentLoaded', initSupabase);
}

// Automatically log an activity (Visits, Bookings, Virtual Reality, etc.)
window.logUserActivity = async function(activityType, title, description, metadata = {}) {
  try {
    if (!window.sbClient) return;
    const { data: { user } } = await window.sbClient.auth.getUser();
    if (!user) return; // Devotee browsing as guest

    await window.sbClient.from('user_activity_logs').insert([{
      user_id: user.id,
      activity_type: activityType,
      title: title,
      description: description,
      metadata: metadata
    }]);
  } catch (err) {
    console.warn("Activity logging skipped:", err);
  }
};

// Save verified booking directly to user's account
window.saveUserBooking = async function(bookingData) {
  try {
    if (!window.sbClient) return;
    const { data: { user } } = await window.sbClient.auth.getUser();
    
    // Save to user_bookings table
    await window.sbClient.from('user_bookings').insert([{
      user_id: user ? user.id : null,
      booking_ref: bookingData.ref,
      temple_name: bookingData.temple,
      seva_title: bookingData.seva,
      booking_date: bookingData.date,
      booking_time: bookingData.time,
      amount_paid: bookingData.price,
      payment_id: bookingData.paymentId,
      status: 'Confirmed'
    }]);

    // Also log this as an account activity
    if (user) {
      await window.logUserActivity(
        'BOOKING',
        `Booked ${bookingData.seva}`,
        `Confirmed booking for ${bookingData.temple} on ${bookingData.date} (${bookingData.time}) with payment reference ${bookingData.paymentId}`
      );
    }
  } catch (err) {
    console.error("Failed to save booking log:", err);
  }
};